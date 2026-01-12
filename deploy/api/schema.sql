-- Tilisma Restaurant Database Schema

-- Categories table
CREATE TABLE IF NOT EXISTS categories (
  id INT AUTO_INCREMENT PRIMARY KEY,
  name VARCHAR(100) NOT NULL,
  slug VARCHAR(100) NOT NULL UNIQUE,
  sort_order INT DEFAULT 0,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Menu items table
CREATE TABLE IF NOT EXISTS menu_items (
  id INT AUTO_INCREMENT PRIMARY KEY,
  category_id INT,
  name VARCHAR(200) NOT NULL,
  description TEXT,
  weight VARCHAR(50),
  price DECIMAL(10,2) NOT NULL,
  allergens VARCHAR(100),
  image VARCHAR(255),
  is_available BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
  FOREIGN KEY (category_id) REFERENCES categories(id)
);

-- Orders table
CREATE TABLE IF NOT EXISTS orders (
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
);

-- Insert default categories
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

-- Insert menu items
INSERT INTO menu_items (category_id, name, description, weight, price, allergens, image) VALUES
-- Pizza (category_id = 1)
(1, 'Pizza mix', 'Múka, soľ, cukor, drož, olivový olej, tomato sous, vičina, bekon, huba, Bulharčina, paradajkový, syr', '500gr', 13.90, '1, 7, 9', '/images/pizza-mix.jpg'),
(1, 'Chvištar', 'Kukuričná múka, syr, vajce', '200gr', 3.90, '1, 3, 7', '/images/chvistar.jpg'),
(1, 'Mchadi', 'Kukuričná múka, soľ', '180gr', 2.20, '', '/images/mchadi.jpg'),

-- Cesto (category_id = 2)
(2, 'Chačapuri imeruli', 'syr', '500gr', 13.90, '1, 3, 7', '/images/khachapuri-imeruli.jpg'),
(2, 'Chačapuri megruli', 'vajce, syr', '550gr', 14.90, '1, 3, 7', '/images/khachapuri-megruli.jpg'),
(2, 'Chačapuri ačaruli', 'vajce, syr', '500gr', 14.90, '1, 3, 7', '/images/khachapuri-acharuli.jpg'),
(2, 'Lobiani', 'fazuľa', '500gr', 11.00, '1, 3, 6', '/images/lobiani.jpg'),
(2, 'Kubdari', 'Hovädzie mäso, korenie', '400gr', 13.00, '1, 7, 12', '/images/kubdari.jpg'),
(2, 'Lístkové Chačapuri', 'Kyselina citrónová, maslo', '400gr', 12.00, '1, 7', '/images/listkove-khachapuri.jpg'),
(2, 'Čibureki', 'hovädzie mäso, bravčové mäso, cibuľa, paprika, koriander', '300gr', 0.00, '1, 9', '/images/chibureki.jpg'),

-- Šaláty (category_id = 3)
(3, 'Caesar s kuracím mäsom', 'šalát, paradajka, kuracie filé, parmezán', '400gr', 15.00, '1, 3, 7', '/images/caesar-salad.jpg'),
(3, 'Kurací šalát', 'kuracie filé, paprika, uhorka', '250gr', 10.00, '3, 8, 12', '/images/kuraci-salat.jpg'),
(3, 'VIP šalát TILISMA', 'Hovädzie mäso, fazuľa, paprika, cibuľa, granátové jablko', '300gr', 14.00, '1, 3', '/images/vip-salat.jpg'),

-- Teplé jedlá (category_id = 4)
(4, 'Ostri', 'Hovädzie mäso, cibuľa, tomato, koriander', '250gr', 12.10, '', '/images/ostri.jpg'),
(4, 'Megruli khačo', 'Hovädzie mäso, cibuľa, vlašské orechy, korenie', '250gr', 15.30, '8', '/images/megruli-khacho.jpg'),
(4, 'Teľacie rebrá s adjikou', 'Teľacie rebrá, adjika', '500gr', 27.00, '', '/images/telacie-rebra.jpg'),
(4, 'Fazuľa v hrnci', 'Fazuľa, cibuľa, koriander, cesnak', '300gr', 11.90, '12', '/images/fazula-hrnci.jpg'),
(4, 'Soko kecze sulgunit', 'huby, syr, sulguni', '300gr', 8.90, '7, 9', '/images/soko-kecze.jpg'),
(4, 'Tabaka', 'kurcie mäso', '400gr', 15.80, '', '/images/tabaka.jpg'),
(4, 'Škmeruli', 'Pečené kuracie mäso, maslo, mlieko, smotana', '400gr', 12.90, '7, 9', '/images/shkmeruli.jpg'),
(4, 'Huby', 'Huby, cesnak, cibuľa, koriander, kôpor', '300gr', 9.00, '14', '/images/huby.jpg'),

-- Hlavné jedlá (category_id = 5)
(5, 'Ajapsandál', 'Baklažán, paprika, cibuľa, paradajka, koriander', '200gr', 8.90, '1', '/images/ajapsandal.jpg'),
(5, 'Baklažán s vlašskými orechmi', 'Baklažán, vlašské orechy, zelenina, zahraničné koreniny, sušený koriander', '200gr', 11.80, '8, 12', '/images/baklazan.jpg'),
(5, 'Pxalis asorti', 'ispanaxi, červená repa, baklažán, paprika, vlašské orechy, zelenina', '400gr', 14.90, '1, 8, 11, 12, 13', '/images/pkhali.jpg'),

-- Prílohy (category_id = 6)
(6, 'Hranolky', 'Hranolky', '200gr', 6.00, '9', '/images/hranolky.jpg'),

-- Polievky (category_id = 7)
(7, 'Polievka-xarčo', 'cibuľa, tomato, Ryža, hovädzie mäso', '250gr', 8.20, '9, 12', '/images/kharcho.jpg'),
(7, 'Čixirtma', 'kuracie mäso, cibuľa, maslo, vajce, korlander', '350gr', 7.90, '1, 3, 9, 12', '/images/chikhirtma.jpg'),
(7, 'Sibirsky pilmen v hrniec', 'hovädzie mäso, bravčové mäso, cibuľa, korlander, čierne korenie, cesnak, kurací vývar', '', 15.90, '', '/images/pelmeni.jpg'),
(7, 'Pilmen pikantna omacka VIP', 'hovädzie mäso, bravčové mäso, cibuľa, koriander, čierne korenie, cesnak, hovädzí vývar, huby, vlašské orechy', '', 15.90, '', '/images/pelmeni-vip.jpg'),

-- Grill (category_id = 8)
(8, 'Grilované bravčové mäso', 'bravčové mäso', '350gr', 15.00, '3', '/images/gril-bravcove.jpg'),
(8, 'Grilované kuracie mäso', 'Kuracie filé, majonéza, tomato', '300gr', 13.00, '3', '/images/gril-kuracie.jpg'),
(8, 'Grilované Bravčové rebrá', 'Bravčové rebrá', '400gr', 16.00, '', '/images/gril-rebra.jpg'),
(8, 'Miešaný kebab', 'hovädzie mäso, bravčové mäso, cibuľa, koriander', '300gr', 12.00, '1, 9', '/images/kebab.jpg'),

-- Khinkaly (category_id = 9)
(9, 'Zmiešané khinkali', 'hovädzie mäso, bravčové mäso, cibuľa, paprika, koriander', '1ks', 2.00, '1, 9', '/images/khinkali-mixed.jpg'),
(9, 'Khinkali hovädzie mäso', 'Hovädzie mäso, cibuľa, paprika, koriander', '1ks', 2.00, '1, 9', '/images/khinkali-beef.jpg'),
(9, 'Khinkali mtiuluri', 'hovädzie mäso, bravčové mäso, cibuľa, paprika', '1ks', 2.00, '1, 9', '/images/khinkali-mtiuluri.jpg'),
(9, 'Syrové chinkali', 'syr', '1ks', 2.00, '1, 3, 9', '/images/khinkali-cheese.jpg'),

-- Víno (category_id = 10)
(10, 'Solari furmint biele, polosuché', 'Biele víno, polosuché', '0.75l', 8.80, '', '/images/wine-white.jpg'),
(10, 'Solaris biele, suché', 'Biele víno, suché', '0.75l', 18.80, '', '/images/wine-white-dry.jpg'),
(10, 'Solaris červené, suché', 'Červené víno, suché', '0.75l', 18.80, '', '/images/wine-red.jpg'),
(10, 'Doppio passo červená Taliansko', 'Talianske červené víno', '0.75l', 18.80, '', '/images/doppio-passo.jpg'),
(10, 'Corner prosecco vino mix', 'Prosecco mix', '0.75l', 19.50, '', '/images/prosecco-mix.jpg'),
(10, 'Corner prosecco', 'Prosecco', '0.75l', 17.80, '', '/images/prosecco.jpg'),

-- Pivo (category_id = 11)
(11, 'Heineken 10° fľaša', 'Heineken fľaškové pivo', '0.5l', 3.40, '', '/images/heineken.jpg'),
(11, 'Heineken 10° čapované', 'Heineken čapované pivo', '0.3l', 3.00, '', '/images/heineken-draft.jpg'),
(11, 'Heineken 10° čapované', 'Heineken čapované pivo', '0.5l', 3.60, '', '/images/heineken-draft.jpg'),
(11, 'Zlatý bažant 73 čapované', 'Zlatý bažant čapované', '0.5l', 2.90, '', '/images/zlaty-bazant.jpg'),
(11, 'Zlatý bažant 73 čapované', 'Zlatý bažant čapované', '0.3l', 2.40, '', '/images/zlaty-bazant.jpg'),
(11, 'Zlatý bažant 73 fľaša', 'Zlatý bažant fľaškové', '0.5l', 2.70, '', '/images/zlaty-bazant-bottle.jpg'),

-- Nealko (category_id = 12)
(12, 'Coca-cola zero', 'Coca-cola zero', '0.2l RGB', 2.80, '', '/images/coca-cola-zero.jpg'),
(12, 'Coca-cola zero', 'Coca-cola zero', '0.33l CAN', 2.80, '', '/images/coca-cola-zero.jpg'),
(12, 'Coca-cola zero', 'Coca-cola zero', '0.33l RGB', 2.80, '', '/images/coca-cola-zero.jpg'),
(12, 'Coca-cola', 'Coca-cola', '0.33l CAN', 2.80, '', '/images/coca-cola.jpg'),
(12, 'Coca-cola', 'Coca-cola', '0.33l RGB', 2.80, '', '/images/coca-cola.jpg'),
(12, 'Coca-cola', 'Coca-cola', '0.5l PET', 2.80, '', '/images/coca-cola.jpg'),
(12, 'Coca-cola zero', 'Coca-cola zero', '0.5l PET', 2.80, '', '/images/coca-cola-zero.jpg'),
(12, 'Voda natura sport', 'Minerálna voda', '0.75l', 2.80, '', '/images/water.jpg'),
(12, 'Fanta pomaranč', 'Fanta pomaranč', '0.2l RGB', 2.80, '', '/images/fanta.jpg'),
(12, 'Fanta pomaranč', 'Fanta pomaranč', '0.33l CAN', 2.80, '', '/images/fanta.jpg'),
(12, 'Fanta pomaranč', 'Fanta pomaranč', '0.33l RGB', 2.00, '', '/images/fanta.jpg'),
(12, 'Fanta orange zero', 'Fanta orange zero', '0.5l PET', 3.00, '', '/images/fanta-zero.jpg'),
(12, 'Fanta pomaranč', 'Fanta pomaranč', '0.5l PET', 3.90, '', '/images/fanta.jpg'),
(12, 'Monster monarch', 'Energy drink', '0.5l', 3.90, '', '/images/monster.jpg'),
(12, 'Sprite', 'Sprite', '0.33l RGB', 2.80, '', '/images/sprite.jpg');
