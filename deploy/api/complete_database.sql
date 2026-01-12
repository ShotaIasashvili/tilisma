-- =====================================================
-- TILISMA RESTAURANT - COMPLETE DATABASE SETUP
-- Ready to paste in phpMyAdmin
-- =====================================================

-- Create database (skip if using Hostinger - database already exists)
-- CREATE DATABASE IF NOT EXISTS REDACTED_DB_USER CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
-- USE REDACTED_DB_USER;

-- Drop existing tables (to start fresh)
DROP TABLE IF EXISTS orders;
DROP TABLE IF EXISTS menu_items;
DROP TABLE IF EXISTS categories;
DROP TABLE IF EXISTS admin_users;

-- =====================================================
-- TABLES
-- =====================================================

-- Categories table
CREATE TABLE categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  name_en VARCHAR(100),
  name_ka VARCHAR(100),
  slug VARCHAR(100) NOT NULL UNIQUE,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Menu items table
CREATE TABLE menu_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  category_id INT,
  name VARCHAR(200) NOT NULL,
  name_en VARCHAR(200),
  name_ka VARCHAR(200),
  description TEXT,
  description_en TEXT,
  description_ka TEXT,
  weight VARCHAR(50),
  price DECIMAL(10,2) NOT NULL,
  allergens VARCHAR(100),
  image VARCHAR(255),
  is_available BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE SET NULL
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Orders table
CREATE TABLE orders (
  id INT AUTO_INCREMENT PRIMARY KEY,
  items JSON NOT NULL,
  total DECIMAL(10,2) NOT NULL,
  customer_name VARCHAR(200),
  customer_phone VARCHAR(50),
  order_type ENUM('whatsapp', 'glovo', 'inhouse') DEFAULT 'whatsapp',
  status ENUM('pending', 'confirmed', 'preparing', 'ready', 'completed', 'cancelled') DEFAULT 'pending',
  notes TEXT,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- Admin users table
CREATE TABLE admin_users (
  id INT AUTO_INCREMENT PRIMARY KEY,
  username VARCHAR(50) NOT NULL UNIQUE,
  password VARCHAR(255) NOT NULL,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci;

-- =====================================================
-- INSERT CATEGORIES
-- =====================================================

INSERT INTO categories (name, slug, sort_order) VALUES
('Pizza', 'pizza', 1),
('Cesto', 'cesto', 2),
('Šaláty', 'salaty', 3),
('Teplé jedlá', 'teple-jedla', 4),
('Hlavné jedlá', 'hlavne-jedla', 5),
('Prílohy', 'prilohy', 6),
('Polievky', 'polievky', 7),
('Grill', 'grill', 8),
('Khinkaly', 'khinkaly', 9),
('Víno', 'vino', 10),
('Pivo', 'pivo', 11),
('Nealko', 'nealko', 12);

-- =====================================================
-- INSERT MENU ITEMS
-- =====================================================

-- PIZZA (category_id = 1)
INSERT INTO menu_items (category_id, name, description, weight, price, allergens, image) VALUES
(1, 'Pizza mix', 'Múka, soľ, cukor, drož, olivový olej, tomato sous, vičina, bekon, huba, Bulharčina, paradajkový, syr', '500gr', 13.90, '1, 7, 9', '/images/pizza-mix.jpg'),
(1, 'Chvištar', 'Kukuričná múka, syr, vajce', '200gr', 3.90, '1, 3, 7', '/images/chvistar.jpg'),
(1, 'Mchadi', 'Kukuričná múka, soľ', '180gr', 2.20, '', '/images/mchadi.jpg');

-- CESTO (category_id = 2)
INSERT INTO menu_items (category_id, name, description, weight, price, allergens, image) VALUES
(2, 'Chačapuri imeruli', 'syr', '500gr', 13.90, '1, 3, 7', '/images/khachapuri-imeruli.jpg'),
(2, 'Chačapuri megruli', 'vajce, syr', '550gr', 14.90, '1, 3, 7', '/images/khachapuri-megruli.jpg'),
(2, 'Chačapuri ačaruli', 'vajce, syr', '500gr', 14.90, '1, 3, 7', '/images/khachapuri-acharuli.jpg'),
(2, 'Lobiani', 'fazuľa', '500gr', 11.00, '1, 3, 6', '/images/lobiani.jpg'),
(2, 'Kubdari', 'Hovädzie mäso, korenie', '400gr', 13.00, '1, 7, 12', '/images/kubdari.jpg'),
(2, 'Lístkové Chačapuri', 'Kyselina citrónová, maslo', '400gr', 12.00, '1, 7', '/images/listkove-khachapuri.jpg'),
(2, 'Čibureki', 'hovädzie mäso, bravčové mäso, cibuľa, paprika, koriander', '300gr', 0.00, '1, 9', '/images/chibureki.jpg');

-- ŠALÁTY (category_id = 3)
INSERT INTO menu_items (category_id, name, description, weight, price, allergens, image) VALUES
(3, 'Caesar s kuracím mäsom', 'šalát, paradajka, kuracie filé, parmezán', '400gr', 15.00, '1, 3, 7', '/images/caesar-salad.jpg'),
(3, 'Kurací šalát', 'kuracie filé, paprika, uhorka', '250gr', 10.00, '3, 8, 12', '/images/kuraci-salat.jpg'),
(3, 'VIP šalát TILISMA', 'Hovädzie mäso, fazuľa, paprika, cibuľa, granátové jablko', '300gr', 14.00, '1, 3', '/images/vip-salat.jpg');

-- TEPLÉ JEDLÁ (category_id = 4)
INSERT INTO menu_items (category_id, name, description, weight, price, allergens, image) VALUES
(4, 'Ostri', 'Hovädzie mäso, cibuľa, tomato, koriander', '250gr', 12.10, '', '/images/ostri.jpg'),
(4, 'Megruli khačo', 'Hovädzie mäso, cibuľa, vlašské orechy, korenie', '250gr', 15.30, '8', '/images/megruli-khacho.jpg'),
(4, 'Teľacie rebrá s adjikou', 'Teľacie rebrá, adjika', '500gr', 27.00, '', '/images/telacie-rebra.jpg'),
(4, 'Fazuľa v hrnci', 'Fazuľa, cibuľa, koriander, cesnak', '300gr', 11.90, '12', '/images/fazula-hrnci.jpg'),
(4, 'Soko kecze sulgunit', 'huby, syr, sulguni', '300gr', 8.90, '7, 9', '/images/soko-kecze.jpg'),
(4, 'Tabaka', 'kurcie mäso', '400gr', 15.80, '', '/images/tabaka.jpg'),
(4, 'Škmeruli', 'Pečené kuracie mäso, maslo, mlieko, smotana', '400gr', 12.90, '7, 9', '/images/shkmeruli.jpg'),
(4, 'Huby', 'Huby, cesnak, cibuľa, koriander, kôpor', '300gr', 9.00, '14', '/images/huby.jpg');

-- HLAVNÉ JEDLÁ (category_id = 5)
INSERT INTO menu_items (category_id, name, description, weight, price, allergens, image) VALUES
(5, 'Ajapsandál', 'Baklažán, paprika, cibuľa, paradajka, koriander', '200gr', 8.90, '1', '/images/ajapsandal.jpg'),
(5, 'Baklažán s vlašskými orechmi', 'Baklažán, vlašské orechy, zelenina, zahraničné koreniny, sušený koriander', '200gr', 11.80, '8, 12', '/images/baklazan.jpg'),
(5, 'Pxalis asorti', 'ispanaxi, červená repa, baklažán, paprika, vlašské orechy, zelenina', '400gr', 14.90, '1, 8, 11, 12, 13', '/images/pkhali.jpg');

-- PRÍLOHY (category_id = 6)
INSERT INTO menu_items (category_id, name, description, weight, price, allergens, image) VALUES
(6, 'Hranolky', 'Hranolky', '200gr', 6.00, '9', '/images/hranolky.jpg');

-- POLIEVKY (category_id = 7)
INSERT INTO menu_items (category_id, name, description, weight, price, allergens, image) VALUES
(7, 'Polievka-xarčo', 'cibuľa, tomato, Ryža, hovädzie mäso', '250gr', 8.20, '9, 12', '/images/kharcho.jpg'),
(7, 'Čixirtma', 'kuracie mäso, cibuľa, maslo, vajce, koriander', '350gr', 7.90, '1, 3, 9, 12', '/images/chikhirtma.jpg'),
(7, 'Sibirsky pilmen v hrniec', 'hovädzie mäso, bravčové mäso, cibuľa, koriander, čierne korenie, cesnak, kurací vývar', '', 15.90, '', '/images/pelmeni.jpg'),
(7, 'Pilmen pikantna omacka VIP', 'hovädzie mäso, bravčové mäso, cibuľa, koriander, čierne korenie, cesnak, hovädzí vývar, huby, vlašské orechy', '', 15.90, '', '/images/pelmeni-vip.jpg');

-- GRILL (category_id = 8)
INSERT INTO menu_items (category_id, name, description, weight, price, allergens, image) VALUES
(8, 'Grilované bravčové mäso', 'bravčové mäso', '350gr', 15.00, '3', '/images/grilovane-bravcove.jpg'),
(8, 'Grilované kuracie mäso', 'Kuracie filé, majonéza, tomato', '300gr', 13.00, '3', '/images/grilovane-kuracie.jpg'),
(8, 'Grilované Bravčové rebrá', 'Bravčové rebrá', '400gr', 16.00, '', '/images/bravcove-rebra.jpg'),
(8, 'Miešaný kebab', 'hovädzie mäso, bravčové mäso, cibuľa, koriander', '300gr', 12.00, '1, 9', '/images/miesany-kebab.jpg');

-- KHINKALY (category_id = 9)
INSERT INTO menu_items (category_id, name, description, weight, price, allergens, image) VALUES
(9, 'Zmiešané khinkali', 'hovädzie mäso, bravčové mäso, cibuľa, paprika, koriander', '1ks', 2.00, '1, 9', '/images/khinkali-mix.jpg'),
(9, 'Khinkali hovädzie mäso', 'Hovädzie mäso, cibuľa, paprika, koriander', '1ks', 2.00, '1, 9', '/images/khinkali-hovadzie.jpg'),
(9, 'Khinkali mtiuluri', 'hovädzie mäso, bravčové mäso, cibuľa, paprika', '1ks', 2.00, '1, 9', '/images/khinkali-mtiuluri.jpg'),
(9, 'Syrové khinkali', 'syr', '1ks', 2.00, '1, 3, 9', '/images/khinkali-syr.jpg');

-- VÍNO (category_id = 10)
INSERT INTO menu_items (category_id, name, description, weight, price, allergens, image) VALUES
(10, 'Solari furmint biele, polosuché', '', '0.75l', 8.80, '', '/images/vino-solari.jpg'),
(10, 'Solaris biele, suché', '', '0.75l', 18.80, '', '/images/vino-solaris-biele.jpg'),
(10, 'Solaris červené, suché', '', '0.75l', 18.80, '', '/images/vino-solaris-cervene.jpg'),
(10, 'Doppio passo červené Taliansko', '', '0.75l', 18.80, '', '/images/vino-doppio.jpg'),
(10, 'Corner prosecco vino mix', '', '0.75l', 19.50, '', '/images/prosecco-mix.jpg'),
(10, 'Corner prosecco', '', '0.75l', 17.80, '', '/images/prosecco.jpg');

-- PIVO (category_id = 11)
INSERT INTO menu_items (category_id, name, description, weight, price, allergens, image) VALUES
(11, 'Heineken 10° fľaša', '', '0.5l', 3.40, '', '/images/heineken-fl.jpg'),
(11, 'Heineken 10° čapované', '', '0.3l', 3.00, '', '/images/heineken-cap-03.jpg'),
(11, 'Heineken 10° čapované', '', '0.5l', 3.60, '', '/images/heineken-cap-05.jpg'),
(11, 'Zlatý bažant 73 čapované', '', '0.5l', 2.90, '', '/images/bazant-cap-05.jpg'),
(11, 'Zlatý bažant 73 čapované', '', '0.3l', 2.40, '', '/images/bazant-cap-03.jpg'),
(11, 'Zlatý bažant 73 fľaša', '', '0.5l', 2.70, '', '/images/bazant-fl.jpg');

-- NEALKO (category_id = 12)
INSERT INTO menu_items (category_id, name, description, weight, price, allergens, image) VALUES
(12, 'Coca-cola zero RGB', '', '0.2l', 2.80, '', '/images/cola-zero-02.jpg'),
(12, 'Coca-cola zero CAN', '', '0.33l', 2.80, '', '/images/cola-zero-can.jpg'),
(12, 'Coca-cola CAN', '', '0.33l', 2.80, '', '/images/cola-can.jpg'),
(12, 'Coca-cola RGB', '', '0.33l', 2.80, '', '/images/cola-rgb.jpg'),
(12, 'Coca-cola zero RGB', '', '0.33l', 2.80, '', '/images/cola-zero-rgb.jpg'),
(12, 'Coca-cola PET', '', '0.5l', 2.80, '', '/images/cola-pet.jpg'),
(12, 'Coca-cola zero PET', '', '0.5l', 2.80, '', '/images/cola-zero-pet.jpg'),
(12, 'Voda natura sport', '', '0.75l', 2.80, '', '/images/voda-natura.jpg'),
(12, 'Fanta pomaranč RGB', '', '0.2l', 2.80, '', '/images/fanta-02.jpg'),
(12, 'Fanta orange CAN', '', '0.33l', 2.80, '', '/images/fanta-can.jpg'),
(12, 'Fanta pomaranč RGB', '', '0.33l', 2.00, '', '/images/fanta-rgb.jpg'),
(12, 'Fanta orange zero PET', '', '0.5l', 3.00, '', '/images/fanta-zero-pet.jpg'),
(12, 'Fanta pomaranč PET', '', '0.5l', 3.90, '', '/images/fanta-pet.jpg'),
(12, 'Monster monarch', '', '0.5l', 3.90, '', '/images/monster.jpg'),
(12, 'Sprite RGB', '', '0.33l', 2.80, '', '/images/sprite.jpg');

-- =====================================================
-- INSERT DEFAULT ADMIN USER
-- Password: tilisma2024 (bcrypt hashed)
-- Run setup-admin.php after importing to set correct password
-- =====================================================

INSERT INTO admin_users (username, password) VALUES
('admin', '$2y$10$92IXUNpkjO0rOQ5byMi.Ye4oKoEa3Ro9llC/.og/at2.uheWG/igi');

-- =====================================================
-- VERIFICATION QUERIES (Optional - run to check)
-- =====================================================

-- SELECT 'Categories:' as '', COUNT(*) as count FROM categories;
-- SELECT 'Menu Items:' as '', COUNT(*) as count FROM menu_items;
-- SELECT c.name as category, COUNT(m.id) as items FROM categories c LEFT JOIN menu_items m ON c.id = m.category_id GROUP BY c.id ORDER BY c.sort_order;

-- =====================================================
-- ALLERGEN REFERENCE (for display purposes)
-- =====================================================
-- 1 - obilniny obsahujúce lepok (pšenica, raž, jačmeň, ovos atď.)
-- 2 - kôrovce (kraby, krevety a pod.)
-- 3 - vajcia
-- 4 - ryby
-- 5 - arašidy
-- 6 - sója
-- 7 - mlieko (vrátane laktózy)
-- 8 - orechy (mandle, lieskové, vlašské, kešu, para, pistácie, makadamové a iné)
-- 9 - zeler
-- 10 - horčica
-- 11 - sezamové semienka
-- 12 - oxid siričitý a siričitany
-- 13 - vlčí bôb (lupina)
-- 14 - mäkkýše (morské plody, mušle, ustrice a pod.)
