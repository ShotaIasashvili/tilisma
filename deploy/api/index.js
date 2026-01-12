import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import multer from 'multer';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import pool from './db.js';

dotenv.config();

// Get directory name in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 3001;
const JWT_SECRET = process.env.JWT_SECRET || 'tilisma-secret-key-2024';

// Create uploads directory if it doesn't exist
const uploadsDir = path.join(__dirname, '../../client/public/uploads');
if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir, { recursive: true });
}

// Configure multer for image uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadsDir);
  },
  filename: (req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1E9);
    const ext = path.extname(file.originalname);
    cb(null, `menu-${uniqueSuffix}${ext}`);
  }
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
  if (allowedTypes.includes(file.mimetype)) {
    cb(null, true);
  } else {
    cb(new Error('Invalid file type. Only JPEG, PNG and WebP allowed.'), false);
  }
};

const upload = multer({
  storage,
  fileFilter,
  limits: { fileSize: 5 * 1024 * 1024 } // 5MB max
});

// Admin credentials from environment variables (with fallback for development)
const ADMIN_USER = {
  username: process.env.ADMIN_USERNAME || 'admin',
  password: bcrypt.hashSync(process.env.ADMIN_PASSWORD || 'tilisma2024', 10)
};

// Simple rate limiting for login attempts
const loginAttempts = new Map();
const MAX_LOGIN_ATTEMPTS = 5;
const LOGIN_WINDOW_MS = 15 * 60 * 1000; // 15 minutes

function checkRateLimit(ip) {
  const now = Date.now();
  const attempts = loginAttempts.get(ip) || { count: 0, firstAttempt: now };

  if (now - attempts.firstAttempt > LOGIN_WINDOW_MS) {
    loginAttempts.set(ip, { count: 1, firstAttempt: now });
    return true;
  }

  if (attempts.count >= MAX_LOGIN_ATTEMPTS) {
    return false;
  }

  attempts.count++;
  loginAttempts.set(ip, attempts);
  return true;
}

// Input validation helpers
function validateOrder(data) {
  const errors = [];

  if (!data.items || !Array.isArray(data.items) || data.items.length === 0) {
    errors.push('Items are required and must be a non-empty array');
  }

  if (typeof data.total !== 'number' || data.total <= 0) {
    errors.push('Total must be a positive number');
  }

  if (!data.customer_name || data.customer_name.trim().length < 2) {
    errors.push('Customer name is required (min 2 characters)');
  }

  if (!data.customer_phone || !/^[+]?[0-9\s-]{8,}$/.test(data.customer_phone)) {
    errors.push('Valid phone number is required');
  }

  if (!['whatsapp', 'glovo', 'pickup'].includes(data.order_type)) {
    errors.push('Order type must be whatsapp, glovo, or pickup');
  }

  return errors;
}

function validateMenuItem(data) {
  const errors = [];

  if (!data.name || data.name.trim().length < 2) {
    errors.push('Name is required (min 2 characters)');
  }

  if (typeof data.price !== 'number' || data.price <= 0) {
    errors.push('Price must be a positive number');
  }

  if (!data.category_id) {
    errors.push('Category is required');
  }

  return errors;
}

function validateCategory(data) {
  const errors = [];

  if (!data.name || data.name.trim().length < 2) {
    errors.push('Name is required (min 2 characters)');
  }

  if (!data.slug || !/^[a-z0-9-]+$/.test(data.slug)) {
    errors.push('Slug must contain only lowercase letters, numbers, and hyphens');
  }

  return errors;
}

app.use(cors());
app.use(express.json());

// Redirect .php requests to non-php routes for compatibility with PHP endpoints
app.use((req, res, next) => {
  if (req.url.endsWith('.php')) {
    req.url = req.url.replace('.php', '');
  }
  // Also handle cases like .php?id=1
  if (req.url.includes('.php?')) {
    req.url = req.url.replace('.php?', '?');
  }
  next();
});

// Auth middleware
const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ error: 'Access denied' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ error: 'Invalid token' });
    }
    req.user = user;
    next();
  });
};

// Admin login with rate limiting
app.post('/api/admin/login', async (req, res) => {
  const clientIP = req.ip || req.connection.remoteAddress;

  if (!checkRateLimit(clientIP)) {
    return res.status(429).json({ error: 'Too many login attempts. Please try again later.' });
  }

  const { username, password } = req.body;

  if (!username || !password) {
    return res.status(400).json({ error: 'Username and password are required' });
  }

  if (username !== ADMIN_USER.username) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  const validPassword = await bcrypt.compare(password, ADMIN_USER.password);
  if (!validPassword) {
    return res.status(401).json({ error: 'Invalid credentials' });
  }

  // Reset rate limit on successful login
  loginAttempts.delete(clientIP);

  const token = jwt.sign({ username }, JWT_SECRET, { expiresIn: '24h' });
  res.json({ token, username });
});

// Verify token
app.get('/api/admin/verify', authenticateToken, (req, res) => {
  res.json({ valid: true, user: req.user });
});

// Get all categories
app.get('/api/categories', async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM categories ORDER BY sort_order');
    res.json(rows);
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.json(getDefaultCategories());
  }
});

// Get all menu items
app.get('/api/menu', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT mi.*, c.name as category_name, c.slug as category_slug 
      FROM menu_items mi 
      LEFT JOIN categories c ON mi.category_id = c.id 
      ORDER BY c.sort_order, mi.name
    `);
    res.json(rows);
  } catch (error) {
    console.error('Error fetching menu:', error);
    res.json(getDefaultMenuItems());
  }
});

// Get menu items by category
app.get('/api/menu/category/:slug', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT mi.* FROM menu_items mi 
      LEFT JOIN categories c ON mi.category_id = c.id 
      WHERE c.slug = ?
      ORDER BY mi.name
    `, [req.params.slug]);
    res.json(rows);
  } catch (error) {
    console.error('Error fetching menu by category:', error);
    res.json([]);
  }
});

// Create order with validation
app.post('/api/orders', async (req, res) => {
  try {
    const { items, total, customer_name, customer_phone, order_type } = req.body;

    // Validate input
    const errors = validateOrder(req.body);
    if (errors.length > 0) {
      return res.status(400).json({ success: false, errors });
    }

    const [result] = await pool.query(
      'INSERT INTO orders (items, total, customer_name, customer_phone, order_type, status) VALUES (?, ?, ?, ?, ?, ?)',
      [JSON.stringify(items), total, customer_name.trim(), customer_phone.trim(), order_type, 'pending']
    );

    res.json({ success: true, orderId: result.insertId });
  } catch (error) {
    console.error('Error creating order:', error);
    res.status(500).json({ success: false, error: 'Failed to create order' });
  }
});

// Get orders (admin only - protected)
app.get('/api/orders', authenticateToken, async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM orders ORDER BY created_at DESC');
    res.json(rows);
  } catch (error) {
    console.error('Error fetching orders:', error);
    res.json([]);
  }
});

// ============ ADMIN ROUTES ============

// Update order status (admin)
app.patch('/api/admin/orders/:id', authenticateToken, async (req, res) => {
  try {
    const { status } = req.body;
    const { id } = req.params;

    await pool.query('UPDATE orders SET status = ? WHERE id = ?', [status, id]);
    res.json({ success: true });
  } catch (error) {
    console.error('Error updating order:', error);
    res.status(500).json({ error: 'Failed to update order' });
  }
});

// Delete order (admin)
app.delete('/api/admin/orders/:id', authenticateToken, async (req, res) => {
  try {
    await pool.query('DELETE FROM orders WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  } catch (error) {
    console.error('Error deleting order:', error);
    res.status(500).json({ error: 'Failed to delete order' });
  }
});

// Get all menu items (admin)
app.get('/api/admin/menu', authenticateToken, async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT mi.*, c.name as category_name, c.slug as category_slug 
      FROM menu_items mi 
      LEFT JOIN categories c ON mi.category_id = c.id 
      ORDER BY c.sort_order, mi.name
    `);
    res.json(rows);
  } catch (error) {
    console.error('Error fetching menu:', error);
    res.json(getDefaultMenuItems());
  }
});

// Upload image (admin)
app.post('/api/admin/upload', authenticateToken, upload.single('image'), (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    const imageUrl = `/uploads/${req.file.filename}`;
    res.json({ success: true, url: imageUrl });
  } catch (error) {
    console.error('Error uploading file:', error);
    res.status(500).json({ error: 'Failed to upload file' });
  }
});

// Delete uploaded image (admin)
app.delete('/api/admin/upload', authenticateToken, async (req, res) => {
  try {
    const { url } = req.body;
    if (!url || !url.startsWith('/uploads/')) {
      return res.status(400).json({ error: 'Invalid image URL' });
    }

    const filename = url.replace('/uploads/', '');
    const filepath = path.join(uploadsDir, filename);

    if (fs.existsSync(filepath)) {
      fs.unlinkSync(filepath);
    }

    res.json({ success: true });
  } catch (error) {
    console.error('Error deleting file:', error);
    res.status(500).json({ error: 'Failed to delete file' });
  }
});

// Create menu item (admin) with validation
app.post('/api/admin/menu', authenticateToken, async (req, res) => {
  try {
    const { name, name_en, name_ka, weight, price, description, description_en, description_ka, allergens, category_id, image } = req.body;

    // Validate input
    const errors = validateMenuItem(req.body);
    if (errors.length > 0) {
      return res.status(400).json({ success: false, errors });
    }

    const [result] = await pool.query(
      'INSERT INTO menu_items (name, name_en, name_ka, weight, price, description, description_en, description_ka, allergens, category_id, image) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)',
      [name.trim(), name_en || '', name_ka || '', weight || '', price, description || '', description_en || '', description_ka || '', allergens || '', category_id, image || '']
    );

    res.json({ success: true, id: result.insertId });
  } catch (error) {
    console.error('Error creating menu item:', error);
    res.status(500).json({ error: 'Failed to create menu item' });
  }
});

// Update menu item (admin)
app.put('/api/admin/menu/:id', authenticateToken, async (req, res) => {
  try {
    const { name, name_en, name_ka, weight, price, description, description_en, description_ka, allergens, category_id, image } = req.body;
    const { id } = req.params;

    await pool.query(
      'UPDATE menu_items SET name = ?, name_en = ?, name_ka = ?, weight = ?, price = ?, description = ?, description_en = ?, description_ka = ?, allergens = ?, category_id = ?, image = ? WHERE id = ?',
      [name, name_en || '', name_ka || '', weight, price, description, description_en || '', description_ka || '', allergens, category_id, image || '', id]
    );

    res.json({ success: true });
  } catch (error) {
    console.error('Error updating menu item:', error);
    res.status(500).json({ error: 'Failed to update menu item' });
  }
});

// Delete menu item (admin)
app.delete('/api/admin/menu/:id', authenticateToken, async (req, res) => {
  try {
    await pool.query('DELETE FROM menu_items WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  } catch (error) {
    console.error('Error deleting menu item:', error);
    res.status(500).json({ error: 'Failed to delete menu item' });
  }
});

// Get categories (admin)
app.get('/api/admin/categories', authenticateToken, async (req, res) => {
  try {
    const [rows] = await pool.query('SELECT * FROM categories ORDER BY sort_order');
    res.json(rows);
  } catch (error) {
    console.error('Error fetching categories:', error);
    res.json(getDefaultCategories());
  }
});

// Create category (admin) with validation
app.post('/api/admin/categories', authenticateToken, async (req, res) => {
  try {
    const { name, name_en, name_ka, slug, sort_order } = req.body;

    // Validate input
    const errors = validateCategory(req.body);
    if (errors.length > 0) {
      return res.status(400).json({ success: false, errors });
    }

    // Check for duplicate slug
    const [existing] = await pool.query('SELECT id FROM categories WHERE slug = ?', [slug]);
    if (existing.length > 0) {
      return res.status(400).json({ success: false, errors: ['Category with this slug already exists'] });
    }

    const [result] = await pool.query(
      'INSERT INTO categories (name, name_en, name_ka, slug, sort_order) VALUES (?, ?, ?, ?, ?)',
      [name.trim(), name_en || '', name_ka || '', slug.toLowerCase(), sort_order || 99]
    );

    res.json({ success: true, id: result.insertId });
  } catch (error) {
    console.error('Error creating category:', error);
    res.status(500).json({ error: 'Failed to create category' });
  }
});

// Update category (admin)
app.put('/api/admin/categories/:id', authenticateToken, async (req, res) => {
  try {
    const { name, name_en, name_ka, slug, sort_order } = req.body;
    const { id } = req.params;

    await pool.query(
      'UPDATE categories SET name = ?, name_en = ?, name_ka = ?, slug = ?, sort_order = ? WHERE id = ?',
      [name, name_en || '', name_ka || '', slug, sort_order, id]
    );

    res.json({ success: true });
  } catch (error) {
    console.error('Error updating category:', error);
    res.status(500).json({ error: 'Failed to update category' });
  }
});

// Delete category (admin)
app.delete('/api/admin/categories/:id', authenticateToken, async (req, res) => {
  try {
    await pool.query('DELETE FROM categories WHERE id = ?', [req.params.id]);
    res.json({ success: true });
  } catch (error) {
    console.error('Error deleting category:', error);
    res.status(500).json({ error: 'Failed to delete category' });
  }
});

// Dashboard stats (admin)
app.get('/api/admin/stats', authenticateToken, async (req, res) => {
  try {
    const [ordersCount] = await pool.query('SELECT COUNT(*) as count FROM orders');
    const [pendingCount] = await pool.query("SELECT COUNT(*) as count FROM orders WHERE status = 'pending'");
    const [todayOrders] = await pool.query("SELECT COUNT(*) as count FROM orders WHERE DATE(created_at) = CURDATE()");
    const [totalRevenue] = await pool.query('SELECT SUM(total) as total FROM orders');
    const [menuCount] = await pool.query('SELECT COUNT(*) as count FROM menu_items');

    res.json({
      totalOrders: ordersCount[0]?.count || 0,
      pendingOrders: pendingCount[0]?.count || 0,
      todayOrders: todayOrders[0]?.count || 0,
      totalRevenue: totalRevenue[0]?.total || 0,
      menuItems: menuCount[0]?.count || 0
    });
  } catch (error) {
    console.error('Error fetching stats:', error);
    res.json({
      totalOrders: 0,
      pendingOrders: 0,
      todayOrders: 0,
      totalRevenue: 0,
      menuItems: getDefaultMenuItems().length
    });
  }
});

// Default data fallback functions
function getDefaultCategories() {
  return [
    { id: 1, name: 'Pizza', slug: 'pizza', sort_order: 1 },
    { id: 2, name: 'Cesto', slug: 'cesto', sort_order: 2 },
    { id: 3, name: 'Šaláty', slug: 'salaty', sort_order: 3 },
    { id: 4, name: 'Teplé jedlá', slug: 'teple-jedla', sort_order: 4 },
    { id: 5, name: 'Hlavné jedlá', slug: 'hlavne-jedla', sort_order: 5 },
    { id: 6, name: 'Prílohy', slug: 'prilohy', sort_order: 6 },
    { id: 7, name: 'Polievky', slug: 'polievky', sort_order: 7 },
    { id: 8, name: 'Grill', slug: 'grill', sort_order: 8 },
    { id: 9, name: 'Khinkaly', slug: 'khinkaly', sort_order: 9 },
    { id: 10, name: 'Víno', slug: 'vino', sort_order: 10 },
    { id: 11, name: 'Pivo', slug: 'pivo', sort_order: 11 },
    { id: 12, name: 'Nealko', slug: 'nealko', sort_order: 12 }
  ];
}

function getDefaultMenuItems() {
  return [
    // Pizza
    { id: 1, name: 'Pizza mix', weight: '500gr', price: 13.90, description: 'Múka, soľ, cukor, drož, olivový olej, tomato sous, vičina, bekon, huba, Bulharčina, paradajkový, syr', allergens: '1, 7, 9', category_slug: 'pizza', image: '/images/pizza-mix.jpg' },
    { id: 2, name: 'Chvištar', weight: '200gr', price: 3.90, description: 'Kukuričná múka, syr, vajce', allergens: '1, 3, 7', category_slug: 'pizza', image: '/images/chvistar.jpg' },
    { id: 3, name: 'Mchadi', weight: '180gr', price: 2.20, description: 'Kukuričná múka, soľ', allergens: '', category_slug: 'pizza', image: '/images/mchadi.jpg' },

    // Cesto
    { id: 4, name: 'Chačapuri imeruli', weight: '500gr', price: 13.90, description: 'syr', allergens: '1, 3, 7', category_slug: 'cesto', image: '/images/khachapuri-imeruli.jpg' },
    { id: 5, name: 'Chačapuri megruli', weight: '550gr', price: 14.90, description: 'vajce, syr', allergens: '1, 3, 7', category_slug: 'cesto', image: '/images/khachapuri-megruli.jpg' },
    { id: 6, name: 'Chačapuri ačaruli', weight: '500gr', price: 14.90, description: 'vajce, syr', allergens: '1, 3, 7', category_slug: 'cesto', image: '/images/khachapuri-acharuli.jpg' },
    { id: 7, name: 'Lobiani', weight: '500gr', price: 11.00, description: 'fazuľa', allergens: '1, 3, 6', category_slug: 'cesto', image: '/images/lobiani.jpg' },
    { id: 8, name: 'Kubdari', weight: '400gr', price: 13.00, description: 'Hovädzie mäso, korenie', allergens: '1, 7, 12', category_slug: 'cesto', image: '/images/kubdari.jpg' },
    { id: 9, name: 'Lístkové Chačapuri', weight: '400gr', price: 12.00, description: 'Kyselina citrónová, maslo', allergens: '1, 7', category_slug: 'cesto', image: '/images/listkove-khachapuri.jpg' },
    { id: 10, name: 'Čibureki', weight: '300gr', price: 0.00, description: 'hovädzie mäso, bravčové mäso, cibuľa, paprika, koriander', allergens: '1, 9', category_slug: 'cesto', image: '/images/chibureki.jpg' },

    // Šaláty
    { id: 11, name: 'Caesar s kuracím mäsom', weight: '400gr', price: 15.00, description: 'šalát, paradajka, kuracie filé, parmezán', allergens: '1, 3, 7', category_slug: 'salaty', image: '/images/caesar-salad.jpg' },
    { id: 12, name: 'Kurací šalát', weight: '250gr', price: 10.00, description: 'kuracie filé, paprika, uhorka', allergens: '3, 8, 12', category_slug: 'salaty', image: '/images/kuraci-salat.jpg' },
    { id: 13, name: 'VIP šalát TILISMA', weight: '300gr', price: 14.00, description: 'Hovädzie mäso, fazuľa, paprika, cibuľa, granátové jablko', allergens: '1, 3', category_slug: 'salaty', image: '/images/vip-salat.jpg' },

    // Teplé jedlá
    { id: 14, name: 'Ostri', weight: '250gr', price: 12.10, description: 'Hovädzie mäso, cibuľa, tomato, koriander', allergens: '', category_slug: 'teple-jedla', image: '/images/ostri.jpg' },
    { id: 15, name: 'Megruli khačo', weight: '250gr', price: 15.30, description: 'Hovädzie mäso, cibuľa, vlašské orechy, korenie', allergens: '8', category_slug: 'teple-jedla', image: '/images/megruli-khacho.jpg' },
    { id: 16, name: 'Teľacie rebrá s adjikou', weight: '500gr', price: 27.00, description: 'Teľacie rebrá, adjika', allergens: '', category_slug: 'teple-jedla', image: '/images/telacie-rebra.jpg' },
    { id: 17, name: 'Fazuľa v hrnci', weight: '300gr', price: 11.90, description: 'Fazuľa, cibuľa, koriander, cesnak', allergens: '12', category_slug: 'teple-jedla', image: '/images/fazula-hrnci.jpg' },
    { id: 18, name: 'Soko kecze sulgunit', weight: '300gr', price: 8.90, description: 'huby, syr, sulguni', allergens: '7, 9', category_slug: 'teple-jedla', image: '/images/soko-kecze.jpg' },
    { id: 19, name: 'Tabaka', weight: '400gr', price: 15.80, description: 'kurcie mäso', allergens: '', category_slug: 'teple-jedla', image: '/images/tabaka.jpg' },
    { id: 20, name: 'Škmeruli', weight: '400gr', price: 12.90, description: 'Pečené kuracie mäso, maslo, mlieko, smotana', allergens: '7, 9', category_slug: 'teple-jedla', image: '/images/shkmeruli.jpg' },
    { id: 21, name: 'Huby', weight: '300gr', price: 9.00, description: 'Huby, cesnak, cibuľa, koriander, kôpor', allergens: '14', category_slug: 'teple-jedla', image: '/images/huby.jpg' },

    // Hlavné jedlá
    { id: 22, name: 'Ajapsandál', weight: '200gr', price: 8.90, description: 'Baklažán, paprika, cibuľa, paradajka, koriander', allergens: '1', category_slug: 'hlavne-jedla', image: '/images/ajapsandal.jpg' },
    { id: 23, name: 'Baklažán s vlašskými orechmi', weight: '200gr', price: 11.80, description: 'Baklažán, vlašské orechy, zelenina, zahraničné koreniny, sušený koriander', allergens: '8, 12', category_slug: 'hlavne-jedla', image: '/images/baklazan.jpg' },
    { id: 24, name: 'Pxalis asorti', weight: '400gr', price: 14.90, description: 'ispanaxi, červená repa, baklažán, paprika, vlašské orechy, zelenina', allergens: '1, 8, 11, 12, 13', category_slug: 'hlavne-jedla', image: '/images/pkhali.jpg' },

    // Prílohy
    { id: 25, name: 'Hranolky', weight: '200gr', price: 6.00, description: 'Hranolky', allergens: '9', category_slug: 'prilohy', image: '/images/hranolky.jpg' },

    // Polievky
    { id: 26, name: 'Polievka-xarčo', weight: '250gr', price: 8.20, description: 'cibuľa, tomato, Ryža, hovädzie mäso', allergens: '9, 12', category_slug: 'polievky', image: '/images/kharcho.jpg' },
    { id: 27, name: 'Čixirtma', weight: '350gr', price: 7.90, description: 'kuracie mäso, cibuľa, maslo, vajce, korlander', allergens: '1, 3, 9, 12', category_slug: 'polievky', image: '/images/chikhirtma.jpg' },
    { id: 28, name: 'Sibirsky pilmen v hrniec', weight: '', price: 15.90, description: 'hovädzie mäso, bravčové mäso, cibuľa, korlander, čierne korenie, cesnak, kurací vývar', allergens: '', category_slug: 'polievky', image: '/images/pelmeni.jpg' },
    { id: 29, name: 'Pilmen pikantna omacka VIP', weight: '', price: 15.90, description: 'hovädzie mäso, bravčové mäso, cibuľa, koriander, čierne korenie, cesnak, hovädzí vývar, huby, vlašské orechy', allergens: '', category_slug: 'polievky', image: '/images/pelmeni-vip.jpg' },

    // Grill
    { id: 30, name: 'Grilované bravčové mäso', weight: '350gr', price: 15.00, description: 'bravčové mäso', allergens: '3', category_slug: 'grill', image: '/images/gril-bravcove.jpg' },
    { id: 31, name: 'Grilované kuracie mäso', weight: '300gr', price: 13.00, description: 'Kuracie filé, majonéza, tomato', allergens: '3', category_slug: 'grill', image: '/images/gril-kuracie.jpg' },
    { id: 32, name: 'Grilované Bravčové rebrá', weight: '400gr', price: 16.00, description: 'Bravčové rebrá', allergens: '', category_slug: 'grill', image: '/images/gril-rebra.jpg' },
    { id: 33, name: 'Miešaný kebab', weight: '300gr', price: 12.00, description: 'hovädzie mäso, bravčové mäso, cibuľa, koriander', allergens: '1, 9', category_slug: 'grill', image: '/images/kebab.jpg' },

    // Khinkaly
    { id: 34, name: 'Zmiešané khinkali', weight: '1ks', price: 2.00, description: 'hovädzie mäso, bravčové mäso, cibuľa, paprika, koriander', allergens: '1, 9', category_slug: 'khinkaly', image: '/images/khinkali-mixed.jpg' },
    { id: 35, name: 'Khinkali hovädzie mäso', weight: '1ks', price: 2.00, description: 'Hovädzie mäso, cibuľa, paprika, koriander', allergens: '1, 9', category_slug: 'khinkaly', image: '/images/khinkali-beef.jpg' },
    { id: 36, name: 'Khinkali mtiuluri', weight: '1ks', price: 2.00, description: 'hovädzie mäso, bravčové mäso, cibuľa, paprika', allergens: '1, 9', category_slug: 'khinkaly', image: '/images/khinkali-mtiuluri.jpg' },
    { id: 37, name: 'Syrové chinkali', weight: '1ks', price: 2.00, description: 'syr', allergens: '1, 3, 9', category_slug: 'khinkaly', image: '/images/khinkali-cheese.jpg' },

    // Víno
    { id: 38, name: 'Solari furmint biele, polosuché', weight: '0.75l', price: 8.80, description: 'Biele víno, polosuché', allergens: '', category_slug: 'vino', image: '/images/wine-white.jpg' },
    { id: 39, name: 'Solaris biele, suché', weight: '0.75l', price: 18.80, description: 'Biele víno, suché', allergens: '', category_slug: 'vino', image: '/images/wine-white-dry.jpg' },
    { id: 40, name: 'Solaris červené, suché', weight: '0.75l', price: 18.80, description: 'Červené víno, suché', allergens: '', category_slug: 'vino', image: '/images/wine-red.jpg' },
    { id: 41, name: 'Doppio passo červená Taliansko', weight: '0.75l', price: 18.80, description: 'Talianske červené víno', allergens: '', category_slug: 'vino', image: '/images/doppio-passo.jpg' },
    { id: 42, name: 'Corner prosecco vino mix', weight: '0.75l', price: 19.50, description: 'Prosecco mix', allergens: '', category_slug: 'vino', image: '/images/prosecco-mix.jpg' },
    { id: 43, name: 'Corner prosecco', weight: '0.75l', price: 17.80, description: 'Prosecco', allergens: '', category_slug: 'vino', image: '/images/prosecco.jpg' },

    // Pivo
    { id: 44, name: 'Heineken 10° fľaša', weight: '0.5l', price: 3.40, description: 'Heineken fľaškové pivo', allergens: '', category_slug: 'pivo', image: '/images/heineken.jpg' },
    { id: 45, name: 'Heineken 10° čapované', weight: '0.3l', price: 3.00, description: 'Heineken čapované pivo', allergens: '', category_slug: 'pivo', image: '/images/heineken-draft.jpg' },
    { id: 46, name: 'Heineken 10° čapované', weight: '0.5l', price: 3.60, description: 'Heineken čapované pivo', allergens: '', category_slug: 'pivo', image: '/images/heineken-draft.jpg' },
    { id: 47, name: 'Zlatý bažant 73 čapované', weight: '0.5l', price: 2.90, description: 'Zlatý bažant čapované', allergens: '', category_slug: 'pivo', image: '/images/zlaty-bazant.jpg' },
    { id: 48, name: 'Zlatý bažant 73 čapované', weight: '0.3l', price: 2.40, description: 'Zlatý bažant čapované', allergens: '', category_slug: 'pivo', image: '/images/zlaty-bazant.jpg' },
    { id: 49, name: 'Zlatý bažant 73 fľaša', weight: '0.5l', price: 2.70, description: 'Zlatý bažant fľaškové', allergens: '', category_slug: 'pivo', image: '/images/zlaty-bazant-bottle.jpg' },

    // Nealko
    { id: 50, name: 'Coca-cola zero', weight: '0.2l RGB', price: 2.80, description: 'Coca-cola zero', allergens: '', category_slug: 'nealko', image: '/images/coca-cola-zero.jpg' },
    { id: 51, name: 'Coca-cola zero', weight: '0.33l CAN', price: 2.80, description: 'Coca-cola zero', allergens: '', category_slug: 'nealko', image: '/images/coca-cola-zero.jpg' },
    { id: 52, name: 'Coca-cola', weight: '0.33l CAN', price: 2.80, description: 'Coca-cola', allergens: '', category_slug: 'nealko', image: '/images/coca-cola.jpg' },
    { id: 53, name: 'Coca-cola', weight: '0.33l RGB', price: 2.80, description: 'Coca-cola', allergens: '', category_slug: 'nealko', image: '/images/coca-cola.jpg' },
    { id: 54, name: 'Coca-cola', weight: '0.5l PET', price: 2.80, description: 'Coca-cola', allergens: '', category_slug: 'nealko', image: '/images/coca-cola.jpg' },
    { id: 55, name: 'Voda natura sport', weight: '0.75l', price: 2.80, description: 'Minerálna voda', allergens: '', category_slug: 'nealko', image: '/images/water.jpg' },
    { id: 56, name: 'Fanta pomaranč', weight: '0.2l RGB', price: 2.80, description: 'Fanta pomaranč', allergens: '', category_slug: 'nealko', image: '/images/fanta.jpg' },
    { id: 57, name: 'Fanta pomaranč', weight: '0.33l CAN', price: 2.80, description: 'Fanta pomaranč', allergens: '', category_slug: 'nealko', image: '/images/fanta.jpg' },
    { id: 58, name: 'Fanta pomaranč', weight: '0.33l RGB', price: 2.00, description: 'Fanta pomaranč', allergens: '', category_slug: 'nealko', image: '/images/fanta.jpg' },
    { id: 59, name: 'Fanta orange zero', weight: '0.5l PET', price: 3.00, description: 'Fanta orange zero', allergens: '', category_slug: 'nealko', image: '/images/fanta-zero.jpg' },
    { id: 60, name: 'Monster monarch', weight: '0.5l', price: 3.90, description: 'Energy drink', allergens: '', category_slug: 'nealko', image: '/images/monster.jpg' },
    { id: 61, name: 'Sprite', weight: '0.33l RGB', price: 2.80, description: 'Sprite', allergens: '', category_slug: 'nealko', image: '/images/sprite.jpg' }
  ];
}

app.listen(PORT, () => {
  console.log(`🍷 Tilisma server running on port ${PORT}`);
});
