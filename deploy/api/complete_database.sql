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

INSERT INTO categories (name, name_en, name_ka, slug, sort_order) VALUES
('Pizza', 'Pizza', 'პიცა', 'pizza', 1),
('Cesto', 'Dough Dishes', 'ცომეული', 'cesto', 2),
('Šaláty', 'Salads', 'სალათები', 'salaty', 3),
('Teplé jedlá', 'Hot Dishes', 'ცხელი კერძები', 'teple-jedla', 4),
('Hlavné jedlá', 'Main Dishes', 'მთავარი კერძები', 'hlavne-jedla', 5),
('Prílohy', 'Side Dishes', 'დამატებები', 'prilohy', 6),
('Polievky', 'Soups', 'სუპები', 'polievky', 7),
('Grill', 'Grill', 'გრილზე', 'grill', 8),
('Khinkaly', 'Khinkali', 'ხინკალი', 'khinkaly', 9),
('Víno', 'Wine', 'ღვინო', 'vino', 10),
('Pivo', 'Beer', 'ლუდი', 'pivo', 11),
('Nealko', 'Soft Drinks', 'უალკოჰოლო', 'nealko', 12);

-- =====================================================
-- INSERT MENU ITEMS
-- =====================================================

-- PIZZA (category_id = 1)
INSERT INTO menu_items (category_id, name, name_en, name_ka, description, description_en, description_ka, weight, price, allergens, image) VALUES
(1, 'Pizza mix', 'Pizza Mix', 'პიცა მიქსი', 'Múka, soľ, cukor, drož, olivový olej, tomato sous, vičina, bekon, huba, Bulharčina, paradajkový, syr', 'Flour, salt, sugar, yeast, olive oil, tomato sauce, ham, bacon, mushrooms, peppers, tomatoes, cheese', 'ფქვილი, მარილი, შაქარი, საფუარი, ზეითუნის ზეთი, პომიდვრის სოუსი, ლორი, ბეკონი, სოკო, წიწაკა, პომიდორი, ყველი', '500gr', 13.90, '1, 7, 9', '/images/pizza-mix.jpg'),
(1, 'Chvištar', 'Chvishtari', 'ჭვიშტარი', 'Kukuričná múka, syr, vajce', 'Corn flour, cheese, egg', 'სიმინდის ფქვილი, ყველი, კვერცხი', '200gr', 3.90, '1, 3, 7', '/images/chvistar.jpg'),
(1, 'Mchadi', 'Mchadi', 'მჭადი', 'Kukuričná múka, soľ', 'Corn flour, salt', 'სიმინდის ფქვილი, მარილი', '180gr', 2.20, '', '/images/mchadi.jpg');

-- CESTO (category_id = 2)
INSERT INTO menu_items (category_id, name, name_en, name_ka, description, description_en, description_ka, weight, price, allergens, image) VALUES
(2, 'Chačapuri imeruli', 'Imeretian Khachapuri', 'იმერული ხაჭაპური', 'syr', 'Cheese', 'ყველი', '500gr', 13.90, '1, 3, 7', '/images/khachapuri-imeruli.jpg'),
(2, 'Chačapuri megruli', 'Megrelian Khachapuri', 'მეგრული ხაჭაპური', 'vajce, syr', 'Cheese, extra cheese on top', 'ყველი, დამატებითი ყველი ზემოდან', '550gr', 14.90, '1, 3, 7', '/images/khachapuri-megruli.jpg'),
(2, 'Chačapuri ačaruli', 'Adjarian Khachapuri', 'აჭარული ხაჭაპური', 'vajce, syr', 'Cheese, egg, butter', 'ყველი, კვერცხი, კარაქი', '500gr', 14.90, '1, 3, 7', '/images/khachapuri-acharuli.jpg'),
(2, 'Lobiani', 'Lobiani', 'ლობიანი', 'fazuľa', 'Bean filled bread', 'ლობიოთი სავსე პური', '500gr', 11.00, '1, 3, 6', '/images/lobiani.jpg'),
(2, 'Kubdari', 'Kubdari', 'კუბდარი', 'Hovädzie mäso, korenie', 'Beef, pork, spices', 'საქონლის ხორცი, ღორის ხორცი, სუნელები', '400gr', 13.00, '1, 7, 12', '/images/kubdari.jpg'),
(2, 'Lístkové Chačapuri', 'Penovani Khachapuri', 'ფენოვანი ხაჭაპური', 'Kyselina citrónová, maslo', 'Puff pastry, cheese', 'ფენოვანი ცომი, ყველი', '400gr', 12.00, '1, 7', '/images/listkove-khachapuri.jpg'),
(2, 'Čibureki', 'Chebureki', 'ჩებურეკი', 'hovädzie mäso, bravčové mäso, cibuľa, paprika, koriander', 'Beef, pork, onion, pepper, cilantro', 'საქონლის ხორცი, ღორის ხორცი, ხახვი, წიწაკა, ქინძი', '300gr', 3.50, '1, 9', '/images/chibureki.jpg');

-- ŠALÁTY (category_id = 3)
INSERT INTO menu_items (category_id, name, name_en, name_ka, description, description_en, description_ka, weight, price, allergens, image) VALUES
(3, 'Caesar s kuracím mäsom', 'Chicken Caesar Salad', 'ცეზარი ქათმით', 'šalát, paradajka, kuracie filé, parmezán', 'Lettuce, tomato, chicken fillet, parmesan', 'სალათის ფოთლები, პომიდორი, ქათმის ფილე, პარმეზანი', '400gr', 15.00, '1, 3, 7', '/images/caesar-salad.jpg'),
(3, 'Kurací šalát', 'Chicken Salad', 'ქათმის სალათი', 'kuracie filé, paprika, uhorka', 'Chicken fillet, pepper, cucumber', 'ქათმის ფილე, წიწაკა, კიტრი', '250gr', 10.00, '3, 8, 12', '/images/kuraci-salat.jpg'),
(3, 'VIP šalát TILISMA', 'VIP Salad Tilisma', 'VIP სალათი თილისმა', 'Hovädzie mäso, fazuľa, paprika, cibuľa, granátové jablko', 'Beef, beans, pepper, onion, pomegranate', 'საქონლის ხორცი, ლობიო, წიწაკა, ხახვი, ბროწეული', '300gr', 14.00, '1, 3', '/images/vip-salat.jpg');

-- TEPLÉ JEDLÁ (category_id = 4)
INSERT INTO menu_items (category_id, name, name_en, name_ka, description, description_en, description_ka, weight, price, allergens, image) VALUES
(4, 'Ostri', 'Ostri', 'ოსტრი', 'Hovädzie mäso, cibuľa, tomato, koriander', 'Beef, onion, tomato, cilantro', 'საქონლის ხორცი, ხახვი, პომიდორი, ქინძი', '250gr', 12.10, '', '/images/ostri.jpg'),
(4, 'Megruli khačo', 'Megrelian Kharcho', 'მეგრული ხარჩო', 'Hovädzie mäso, cibuľa, vlašské orechy, korenie', 'Beef, onion, walnuts, spices', 'საქონლის ხორცი, ხახვი, ნიგოზი, სუნელები', '250gr', 15.30, '8', '/images/megruli-khacho.jpg'),
(4, 'Teľacie rebrá s adjikou', 'Veal Ribs with Adjika', 'ხბოს ნეკნები აჯიკით', 'Teľacie rebrá, adjika', 'Veal ribs, adjika', 'ხბოს ნეკნები, აჯიკა', '500gr', 27.00, '', '/images/telacie-rebra.jpg'),
(4, 'Fazuľa v hrnci', 'Beans in Pot (Lobio)', 'ლობიო ქოთანში', 'Fazuľa, cibuľa, koriander, cesnak', 'Beans, onion, cilantro, garlic', 'ლობიო, ხახვი, ქინძი, ნიორი', '300gr', 11.90, '12', '/images/fazula-hrnci.jpg'),
(4, 'Soko kecze sulgunit', 'Mushrooms on Ketsi with Cheese', 'სოკო კეციზე სულგუნით', 'huby, syr, sulguni', 'Mushrooms, cheese, sulguni', 'სოკო, ყველი, სულგუნი', '300gr', 8.90, '7, 9', '/images/soko-kecze.jpg'),
(4, 'Tabaka', 'Chicken Tabaka', 'წიწილა ტაბაკა', 'kurcie mäso', 'Chicken', 'ქათმის ხორცი', '400gr', 15.80, '', '/images/tabaka.jpg'),
(4, 'Škmeruli', 'Shkmeruli', 'შქმერული', 'Pečené kuracie mäso, maslo, mlieko, smotana', 'Roasted chicken, butter, milk, cream', 'შემწვარი ქათამი, კარაქი, რძე, ნაღები', '400gr', 12.90, '7, 9', '/images/shkmeruli.jpg'),
(4, 'Huby', 'Mushrooms', 'სოკო', 'Huby, cesnak, cibuľa, koriander, kôpor', 'Mushrooms, garlic, onion, cilantro, dill', 'სოკო, ნიორი, ხახვი, ქინძი, კამა', '300gr', 9.00, '14', '/images/huby.jpg');

-- HLAVNÉ JEDLÁ (category_id = 5)
INSERT INTO menu_items (category_id, name, name_en, name_ka, description, description_en, description_ka, weight, price, allergens, image) VALUES
(5, 'Ajapsandál', 'Ajapsandali', 'აჯაფსანდალი', 'Baklažán, paprika, cibuľa, paradajka, koriander', 'Eggplant, pepper, onion, tomato, cilantro', 'ბადრიჯანი, წიწაკა, ხახვი, პომიდორი, ქინძი', '200gr', 8.90, '1', '/images/ajapsandal.jpg'),
(5, 'Baklažán s vlašskými orechmi', 'Eggplant with Walnuts', 'ბადრიჯანი ნიგვზით', 'Baklažán, vlašské orechy, zelenina, zahraničné koreniny, sušený koriander', 'Eggplant, walnuts, vegetables, spices, dried cilantro', 'ბადრიჯანი, ნიგოზი, ბოსტნეული, სუნელები, ხმელი ქინძი', '200gr', 11.80, '8, 12', '/images/baklazan.jpg'),
(5, 'Pxalis asorti', 'Pkhali Assorted', 'ფხალის ასორტი', 'ispanaxi, červená repa, baklažán, paprika, vlašské orechy, zelenina', 'Spinach, beetroot, eggplant, pepper, walnuts, vegetables', 'ისპანახი, ჭარხალი, ბადრიჯანი, წიწაკა, ნიგოზი, ბოსტნეული', '400gr', 14.90, '1, 8, 11, 12, 13', '/images/pkhali.jpg');

-- PRÍLOHY (category_id = 6)
INSERT INTO menu_items (category_id, name, name_en, name_ka, description, description_en, description_ka, weight, price, allergens, image) VALUES
(6, 'Hranolky', 'French Fries', 'კარტოფილი ფრი', 'Hranolky', 'French Fries', 'კარტოფილი ფრი', '200gr', 6.00, '9', '/images/hranolky.jpg');

-- POLIEVKY (category_id = 7)
INSERT INTO menu_items (category_id, name, name_en, name_ka, description, description_en, description_ka, weight, price, allergens, image) VALUES
(7, 'Polievka-xarčo', 'Kharcho Soup', 'ხარჩო', 'cibuľa, tomato, Ryža, hovädzie mäso', 'Onion, tomato, rice, beef', 'ხახვი, პომიდორი, ბრინჯი, საქონლის ხორცი', '250gr', 8.20, '9, 12', '/images/kharcho.jpg'),
(7, 'Čixirtma', 'Chikhirtma', 'ჩიხირთმა', 'kuracie mäso, cibuľa, maslo, vajce, koriander', 'Chicken, onion, butter, egg, cilantro', 'ქათმის ხორცი, ხახვი, კარაქი, კვერცხი, ქინძი', '350gr', 7.90, '1, 3, 9, 12', '/images/chikhirtma.jpg'),
(7, 'Sibirsky pilmen v hrniec', 'Siberian Pelmeni', 'ციმბირული პელმენი', 'hovädzie mäso, bravčové mäso, cibuľa, koriander, čierne korenie, cesnak, kurací vývar', 'Beef, pork, onion, cilantro, black pepper, garlic, chicken broth', 'საქონლის ხორცი, ღორის ხორცი, ხახვი, ქინძი, შავი პილპილი, ნიორი, ქათმის ბულიონი', '', 15.90, '', '/images/pelmeni.jpg'),
(7, 'Pilmen pikantna omacka VIP', 'Pelmeni VIP', 'პელმენი VIP', 'hovädzie mäso, bravčové mäso, cibuľa, koriander, čierne korenie, cesnak, hovädzí vývar, huby, vlašské orechy', 'Beef, pork, onion, cilantro, black pepper, garlic, beef broth, mushrooms, walnuts', 'საქონლის ხორცი, ღორის ხორცი, ხახვი, ქინძი, შავი პილპილი, ნიორი, საქონლის ბულიონი, სოკო, ნიგოზი', '', 15.90, '', '/images/pelmeni-vip.jpg');

-- GRILL (category_id = 8)
INSERT INTO menu_items (category_id, name, name_en, name_ka, description, description_en, description_ka, weight, price, allergens, image) VALUES
(8, 'Grilované bravčové mäso', 'Grilled Pork', 'შემწვარი ღორის ხორცი', 'bravčové mäso', 'Pork meat', 'ღორის ხორცი', '350gr', 15.00, '3', '/images/gril-bravcove.jpg'),
(8, 'Grilované kuracie mäso', 'Grilled Chicken', 'შემწვარი ქათამი', 'Kuracie filé, majonéza, tomato', 'Chicken fillet, mayonnaise, tomato', 'ქათმის ფილე, მაიონეზი, პომიდორი', '300gr', 13.00, '3', '/images/gril-kuracie.jpg'),
(8, 'Grilované Bravčové rebrá', 'Grilled Pork Ribs', 'შემწვარი ღორის ნეკნები', 'Bravčové rebrá', 'Pork ribs', 'ღორის ნეკნები', '400gr', 16.00, '', '/images/gril-rebra.jpg'),
(8, 'Miešaný kebab', 'Mixed Kebab', 'ქაბაბი ასორტი', 'hovädzie mäso, bravčové mäso, cibuľa, koriander', 'Beef, pork, onion, cilantro', 'საქონლის ხორცი, ღორის ხორცი, ხახვი, ქინძი', '300gr', 12.00, '1, 9', '/images/kebab.jpg');

-- KHINKALY (category_id = 9)
INSERT INTO menu_items (category_id, name, name_en, name_ka, description, description_en, description_ka, weight, price, allergens, image) VALUES
(9, 'Zmiešané khinkali', 'Mixed Khinkali', 'ხინკალი შერეული', 'hovädzie mäso, bravčové mäso, cibuľa, paprika, koriander', 'Beef, pork, onion, pepper, cilantro', 'საქონლის ხორცი, ღორის ხორცი, ხახვი, წიწაკა, ქინძი', '1ks', 2.00, '1, 9', '/images/khinkali-mixed.jpg'),
(9, 'Khinkali hovädzie mäso', 'Beef Khinkali', 'ხინკალი საქონლის', 'Hovädzie mäso, cibuľa, paprika, koriander', 'Beef, onion, pepper, cilantro', 'საქონლის ხორცი, ხახვი, წიწაკა, ქინძი', '1ks', 2.00, '1, 9', '/images/khinkali-hovadzie-maso.png'),
(9, 'Khinkali mtiuluri', 'Mtiuluri Khinkali', 'ხინკალი მთიულური', 'hovädzie mäso, bravčové mäso, cibuľa, paprika', 'Beef, pork, onion, pepper', 'საქონლის ხორცი, ღორის ხორცი, ხახვი, წიწაკა', '1ks', 2.00, '1, 9', '/images/khinkali-mtiuluri.jpg'),
(9, 'Syrové khinkali', 'Cheese Khinkali', 'ხინკალი ყველით', 'syr', 'Cheese', 'ყველი', '1ks', 2.00, '1, 3, 9', '/images/syrove-chinkali.png');

-- VÍNO (category_id = 10)
INSERT INTO menu_items (category_id, name, name_en, name_ka, description, description_en, description_ka, weight, price, allergens, image) VALUES
(10, 'Solari furmint biele, polosuché', 'Solaris Furmint White Semi-Dry', 'სოლარისი თეთრი ნახევრად მშრალი', '', '', '', '0.75l', 8.80, '', '/images/vino-solari.jpg'),
(10, 'Solaris biele, suché', 'Solaris White Dry', 'სოლარისი თეთრი მშრალი', '', '', '', '0.75l', 18.80, '', '/images/vino-solaris-biele.jpg'),
(10, 'Solaris červené, suché', 'Solaris Red Dry', 'სოლარისი წითელი მშრალი', '', '', '', '0.75l', 18.80, '', '/images/vino-solaris-cervene.jpg'),
(10, 'Doppio passo červené Taliansko', 'Doppio Passo Red Italian', 'დოპიო პასო წითელი იტალიური', '', '', '', '0.75l', 18.80, '', '/images/vino-doppio.jpg'),
(10, 'Corner prosecco vino mix', 'Corner Prosecco Mix', 'კორნერ პროსეკო მიქსი', '', '', '', '0.75l', 19.50, '', '/images/prosecco-mix.jpg'),
(10, 'Corner prosecco', 'Corner Prosecco', 'კორნერ პროსეკო', '', '', '', '0.75l', 17.80, '', '/images/prosecco.jpg');

-- PIVO (category_id = 11)
INSERT INTO menu_items (category_id, name, name_en, name_ka, description, description_en, description_ka, weight, price, allergens, image) VALUES
(11, 'Heineken 10° fľaša', 'Heineken 10° Bottle', 'ჰაინეკენი 0.5ლ ბოთლი', '', '', '', '0.5l', 3.40, '', '/images/heineken-10-flasa-05.png'),
(11, 'Heineken 10° čapované', 'Heineken 10° Draft', 'ჰაინეკენი 0.3ლ ჩამოსასხმელი', '', '', '', '0.3l', 3.00, '', '/images/heineken-cap-03.jpg'),
(11, 'Heineken 10° čapované', 'Heineken 10° Draft', 'ჰაინეკენი 0.5ლ ჩამოსასხმელი', '', '', '', '0.5l', 3.60, '', '/images/heineken-cap-05.jpg'),
(11, 'Zlatý bažant 73 čapované', 'Zlaty Bazant 73 Draft', 'ზლატი ბაზანტი 0.5ლ ჩამოსასხმელი', '', '', '', '0.5l', 2.90, '', '/images/zlaty-bazant-73-capovane-05.jpg'),
(11, 'Zlatý bažant 73 čapované', 'Zlaty Bazant 73 Draft', 'ზლატი ბაზანტი 0.3ლ ჩამოსასხმელი', '', '', '', '0.3l', 2.40, '', '/images/bazant-cap-03.jpg'),
(11, 'Zlatý bažant 73 fľaša', 'Zlaty Bazant 73 Bottle', 'ზლატი ბაზანტი 0.5ლ ბოთლი', '', '', '', '0.5l', 2.70, '', '/images/zlaty-bazant-73-flasa-05.jpg');

-- NEALKO (category_id = 12)
INSERT INTO menu_items (category_id, name, name_en, name_ka, description, description_en, description_ka, weight, price, allergens, image) VALUES
(12, 'Coca-cola zero RGB', 'Coca-cola Zero Glass', 'კოკა-კოლა ზერო (მინა)', '', '', '', '0.2l', 2.80, '', '/images/cola-zero-02.jpg'),
(12, 'Coca-cola zero CAN', 'Coca-cola Zero Can', 'კოკა-კოლა ზერო (ქილა)', '', '', '', '0.33l', 2.80, '', '/images/cola-zero-can.jpg'),
(12, 'Coca-cola CAN', 'Coca-cola Can', 'კოკა-კოლა (ქილა)', '', '', '', '0.33l', 2.80, '', '/images/cola-can.jpg'),
(12, 'Coca-cola RGB', 'Coca-cola Glass', 'კოკა-კოლა (მინა)', '', '', '', '0.33l', 2.80, '', '/images/cola-rgb.jpg'),
(12, 'Coca-cola zero RGB', 'Coca-cola Zero Glass', 'კოკა-კოლა ზერო (მინა)', '', '', '', '0.33l', 2.80, '', '/images/cola-zero-rgb.jpg'),
(12, 'Coca-cola PET', 'Coca-cola PET', 'კოკა-კოლა (პლასტმასი)', '', '', '', '0.5l', 2.80, '', '/images/cola-pet.jpg'),
(12, 'Coca-cola zero PET', 'Coca-cola Zero PET', 'კოკა-კოლა ზერო (პლასტმასი)', '', '', '', '0.5l', 2.80, '', '/images/cola-zero-pet.jpg'),
(12, 'Voda natura sport', 'Water Natura Sport', 'წყალი ნატურა', '', '', '', '0.75l', 2.80, '', '/images/voda-natura.jpg'),
(12, 'Fanta pomaranč RGB', 'Fanta Orange Glass', 'ფანტა (მინა)', '', '', '', '0.2l', 2.80, '', '/images/fanta-02.jpg'),
(12, 'Fanta orange CAN', 'Fanta Orange Can', 'ფანტა (ქილა)', '', '', '', '0.33l', 2.80, '', '/images/fanta-can.jpg'),
(12, 'Fanta pomaranč RGB', 'Fanta Orange Glass', 'ფანტა (მინა)', '', '', '', '0.33l', 2.00, '', '/images/fanta-rgb.jpg'),
(12, 'Fanta orange zero PET', 'Fanta Zero PET', 'ფანტა ზერო (პლასტმასი)', '', '', '', '0.5l', 3.00, '', '/images/fanta-zero-pet.jpg'),
(12, 'Fanta pomaranč PET', 'Fanta Orange PET', 'ფანტა (პლასტმასი)', '', '', '', '0.5l', 3.90, '', '/images/fanta-pet.jpg'),
(12, 'Monster monarch', 'Monster Monarch', 'მონსტრი', '', '', '', '0.5l', 3.90, '', '/images/monster.jpg'),
(12, 'Sprite RGB', 'Sprite Glass', 'სპრაიტი (მინა)', '', '', '', '0.33l', 2.80, '', '/images/sprite.jpg');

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
