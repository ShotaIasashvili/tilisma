-- =====================================================
-- TRANSLATION UPDATE SCRIPT
-- Run this on your Hostinger database to add translations
-- This will NOT delete any data, only UPDATE existing records
-- =====================================================

-- First, make sure the translation columns exist
ALTER TABLE categories ADD COLUMN IF NOT EXISTS name_en VARCHAR(100);
ALTER TABLE categories ADD COLUMN IF NOT EXISTS name_ka VARCHAR(100);

ALTER TABLE menu_items ADD COLUMN IF NOT EXISTS name_en VARCHAR(200);
ALTER TABLE menu_items ADD COLUMN IF NOT EXISTS name_ka VARCHAR(200);
ALTER TABLE menu_items ADD COLUMN IF NOT EXISTS description_en TEXT;
ALTER TABLE menu_items ADD COLUMN IF NOT EXISTS description_ka TEXT;

-- =====================================================
-- UPDATE CATEGORIES
-- =====================================================

UPDATE categories SET name_en = 'Pizza', name_ka = 'პიცა' WHERE slug = 'pizza';
UPDATE categories SET name_en = 'Dough Dishes', name_ka = 'ცომეული' WHERE slug = 'cesto';
UPDATE categories SET name_en = 'Salads', name_ka = 'სალათები' WHERE slug = 'salaty';
UPDATE categories SET name_en = 'Hot Dishes', name_ka = 'ცხელი კერძები' WHERE slug = 'teple-jedla';
UPDATE categories SET name_en = 'Main Dishes', name_ka = 'მთავარი კერძები' WHERE slug = 'hlavne-jedla';
UPDATE categories SET name_en = 'Side Dishes', name_ka = 'დამატებები' WHERE slug = 'prilohy';
UPDATE categories SET name_en = 'Soups', name_ka = 'სუპები' WHERE slug = 'polievky';
UPDATE categories SET name_en = 'Grill', name_ka = 'გრილზე' WHERE slug = 'grill';
UPDATE categories SET name_en = 'Khinkali', name_ka = 'ხინკალი' WHERE slug = 'khinkaly';
UPDATE categories SET name_en = 'Wine', name_ka = 'ღვინო' WHERE slug = 'vino';
UPDATE categories SET name_en = 'Beer', name_ka = 'ლუდი' WHERE slug = 'pivo';
UPDATE categories SET name_en = 'Soft Drinks', name_ka = 'უალკოჰოლო' WHERE slug = 'nealko';

-- =====================================================
-- UPDATE MENU ITEMS - PIZZA
-- =====================================================

UPDATE menu_items SET 
  name_en = 'Pizza Mix', 
  name_ka = 'პიცა მიქსი',
  description_en = 'Flour, salt, sugar, yeast, olive oil, tomato sauce, ham, bacon, mushrooms, peppers, tomatoes, cheese',
  description_ka = 'ფქვილი, მარილი, შაქარი, საფუარი, ზეითუნის ზეთი, პომიდვრის სოუსი, ლორი, ბეკონი, სოკო, წიწაკა, პომიდორი, ყველი'
WHERE name = 'Pizza mix';

UPDATE menu_items SET 
  name_en = 'Chvishtari', 
  name_ka = 'ჭვიშტარი',
  description_en = 'Corn flour, cheese, egg',
  description_ka = 'სიმინდის ფქვილი, ყველი, კვერცხი'
WHERE name = 'Chvištar';

UPDATE menu_items SET 
  name_en = 'Mchadi', 
  name_ka = 'მჭადი',
  description_en = 'Corn flour, salt',
  description_ka = 'სიმინდის ფქვილი, მარილი'
WHERE name = 'Mchadi';

-- =====================================================
-- UPDATE MENU ITEMS - CESTO (Dough)
-- =====================================================

UPDATE menu_items SET 
  name_en = 'Imeretian Khachapuri', 
  name_ka = 'იმერული ხაჭაპური',
  description_en = 'Cheese',
  description_ka = 'ყველი'
WHERE name = 'Chačapuri imeruli';

UPDATE menu_items SET 
  name_en = 'Megrelian Khachapuri', 
  name_ka = 'მეგრული ხაჭაპური',
  description_en = 'Cheese, extra cheese on top',
  description_ka = 'ყველი, დამატებითი ყველი ზემოდან'
WHERE name = 'Chačapuri megruli';

UPDATE menu_items SET 
  name_en = 'Adjarian Khachapuri', 
  name_ka = 'აჭარული ხაჭაპური',
  description_en = 'Cheese, egg, butter',
  description_ka = 'ყველი, კვერცხი, კარაქი'
WHERE name = 'Chačapuri ačaruli';

UPDATE menu_items SET 
  name_en = 'Lobiani', 
  name_ka = 'ლობიანი',
  description_en = 'Bean filled bread',
  description_ka = 'ლობიოთი სავსე პური'
WHERE name = 'Lobiani';

UPDATE menu_items SET 
  name_en = 'Kubdari', 
  name_ka = 'კუბდარი',
  description_en = 'Beef, pork, spices',
  description_ka = 'საქონლის ხორცი, ღორის ხორცი, სუნელები'
WHERE name = 'Kubdari';

UPDATE menu_items SET 
  name_en = 'Penovani Khachapuri', 
  name_ka = 'ფენოვანი ხაჭაპური',
  description_en = 'Puff pastry, cheese',
  description_ka = 'ფენოვანი ცომი, ყველი'
WHERE name = 'Lístkové Chačapuri';

UPDATE menu_items SET 
  name_en = 'Chebureki', 
  name_ka = 'ჩებურეკი',
  description_en = 'Beef, pork, onion, pepper, cilantro',
  description_ka = 'საქონლის ხორცი, ღორის ხორცი, ხახვი, წიწაკა, ქინძი'
WHERE name = 'Čibureki';

-- =====================================================
-- UPDATE MENU ITEMS - SALADS
-- =====================================================

UPDATE menu_items SET 
  name_en = 'Chicken Caesar Salad', 
  name_ka = 'ცეზარი ქათმით',
  description_en = 'Lettuce, tomato, chicken fillet, parmesan',
  description_ka = 'სალათის ფოთლები, პომიდორი, ქათმის ფილე, პარმეზანი'
WHERE name = 'Caesar s kuracím mäsom';

UPDATE menu_items SET 
  name_en = 'Chicken Salad', 
  name_ka = 'ქათმის სალათი',
  description_en = 'Chicken fillet, pepper, cucumber',
  description_ka = 'ქათმის ფილე, წიწაკა, კიტრი'
WHERE name = 'Kurací šalát';

UPDATE menu_items SET 
  name_en = 'VIP Salad Tilisma', 
  name_ka = 'VIP სალათი თილისმა',
  description_en = 'Beef, beans, pepper, onion, pomegranate',
  description_ka = 'საქონლის ხორცი, ლობიო, წიწაკა, ხახვი, ბროწეული'
WHERE name = 'VIP šalát TILISMA';

-- =====================================================
-- UPDATE MENU ITEMS - HOT DISHES
-- =====================================================

UPDATE menu_items SET 
  name_en = 'Ostri', 
  name_ka = 'ოსტრი',
  description_en = 'Beef, onion, tomato, cilantro',
  description_ka = 'საქონლის ხორცი, ხახვი, პომიდორი, ქინძი'
WHERE name = 'Ostri';

UPDATE menu_items SET 
  name_en = 'Megrelian Kharcho', 
  name_ka = 'მეგრული ხარჩო',
  description_en = 'Beef, onion, walnuts, spices',
  description_ka = 'საქონლის ხორცი, ხახვი, ნიგოზი, სუნელები'
WHERE name = 'Megruli khačo';

UPDATE menu_items SET 
  name_en = 'Veal Ribs with Adjika', 
  name_ka = 'ხბოს ნეკნები აჯიკით',
  description_en = 'Veal ribs, adjika',
  description_ka = 'ხბოს ნეკნები, აჯიკა'
WHERE name = 'Teľacie rebrá s adjikou';

UPDATE menu_items SET 
  name_en = 'Beans in Pot (Lobio)', 
  name_ka = 'ლობიო ქოთანში',
  description_en = 'Beans, onion, cilantro, garlic',
  description_ka = 'ლობიო, ხახვი, ქინძი, ნიორი'
WHERE name = 'Fazuľa v hrnci';

UPDATE menu_items SET 
  name_en = 'Mushrooms on Ketsi with Cheese', 
  name_ka = 'სოკო კეციზე სულგუნით',
  description_en = 'Mushrooms, cheese, sulguni',
  description_ka = 'სოკო, ყველი, სულგუნი'
WHERE name = 'Soko kecze sulgunit';

UPDATE menu_items SET 
  name_en = 'Chicken Tabaka', 
  name_ka = 'წიწილა ტაბაკა',
  description_en = 'Chicken',
  description_ka = 'ქათმის ხორცი'
WHERE name = 'Tabaka';

UPDATE menu_items SET 
  name_en = 'Shkmeruli', 
  name_ka = 'შქმერული',
  description_en = 'Roasted chicken, butter, milk, cream',
  description_ka = 'შემწვარი ქათამი, კარაქი, რძე, ნაღები'
WHERE name = 'Škmeruli';

UPDATE menu_items SET 
  name_en = 'Mushrooms', 
  name_ka = 'სოკო',
  description_en = 'Mushrooms, garlic, onion, cilantro, dill',
  description_ka = 'სოკო, ნიორი, ხახვი, ქინძი, კამა'
WHERE name = 'Huby';

-- =====================================================
-- UPDATE MENU ITEMS - MAIN DISHES
-- =====================================================

UPDATE menu_items SET 
  name_en = 'Ajapsandali', 
  name_ka = 'აჯაფსანდალი',
  description_en = 'Eggplant, pepper, onion, tomato, cilantro',
  description_ka = 'ბადრიჯანი, წიწაკა, ხახვი, პომიდორი, ქინძი'
WHERE name = 'Ajapsandál';

UPDATE menu_items SET 
  name_en = 'Eggplant with Walnuts', 
  name_ka = 'ბადრიჯანი ნიგვზით',
  description_en = 'Eggplant, walnuts, vegetables, spices, dried cilantro',
  description_ka = 'ბადრიჯანი, ნიგოზი, ბოსტნეული, სუნელები, ხმელი ქინძი'
WHERE name = 'Baklažán s vlašskými orechmi';

UPDATE menu_items SET 
  name_en = 'Pkhali Assorted', 
  name_ka = 'ფხალის ასორტი',
  description_en = 'Spinach, beetroot, eggplant, pepper, walnuts, vegetables',
  description_ka = 'ისპანახი, ჭარხალი, ბადრიჯანი, წიწაკა, ნიგოზი, ბოსტნეული'
WHERE name = 'Pxalis asorti';

-- =====================================================
-- UPDATE MENU ITEMS - SIDES
-- =====================================================

UPDATE menu_items SET 
  name_en = 'French Fries', 
  name_ka = 'კარტოფილი ფრი',
  description_en = 'French Fries',
  description_ka = 'კარტოფილი ფრი'
WHERE name = 'Hranolky';

-- =====================================================
-- UPDATE MENU ITEMS - SOUPS
-- =====================================================

UPDATE menu_items SET 
  name_en = 'Kharcho Soup', 
  name_ka = 'ხარჩო',
  description_en = 'Onion, tomato, rice, beef',
  description_ka = 'ხახვი, პომიდორი, ბრინჯი, საქონლის ხორცი'
WHERE name = 'Polievka-xarčo';

UPDATE menu_items SET 
  name_en = 'Chikhirtma', 
  name_ka = 'ჩიხირთმა',
  description_en = 'Chicken, onion, butter, egg, cilantro',
  description_ka = 'ქათმის ხორცი, ხახვი, კარაქი, კვერცხი, ქინძი'
WHERE name = 'Čixirtma';

UPDATE menu_items SET 
  name_en = 'Siberian Pelmeni', 
  name_ka = 'ციმბირული პელმენი',
  description_en = 'Beef, pork, onion, cilantro, black pepper, garlic, chicken broth',
  description_ka = 'საქონლის ხორცი, ღორის ხორცი, ხახვი, ქინძი, შავი პილპილი, ნიორი, ქათმის ბულიონი'
WHERE name = 'Sibirsky pilmen v hrniec';

UPDATE menu_items SET 
  name_en = 'Pelmeni VIP', 
  name_ka = 'პელმენი VIP',
  description_en = 'Beef, pork, onion, cilantro, black pepper, garlic, beef broth, mushrooms, walnuts',
  description_ka = 'საქონლის ხორცი, ღორის ხორცი, ხახვი, ქინძი, შავი პილპილი, ნიორი, საქონლის ბულიონი, სოკო, ნიგოზი'
WHERE name = 'Pilmen pikantna omacka VIP';

-- =====================================================
-- UPDATE MENU ITEMS - GRILL
-- =====================================================

UPDATE menu_items SET 
  name_en = 'Grilled Pork', 
  name_ka = 'შემწვარი ღორის ხორცი',
  description_en = 'Pork meat',
  description_ka = 'ღორის ხორცი'
WHERE name = 'Grilované bravčové mäso';

UPDATE menu_items SET 
  name_en = 'Grilled Chicken', 
  name_ka = 'შემწვარი ქათამი',
  description_en = 'Chicken fillet, mayonnaise, tomato',
  description_ka = 'ქათმის ფილე, მაიონეზი, პომიდორი'
WHERE name = 'Grilované kuracie mäso';

UPDATE menu_items SET 
  name_en = 'Grilled Pork Ribs', 
  name_ka = 'შემწვარი ღორის ნეკნები',
  description_en = 'Pork ribs',
  description_ka = 'ღორის ნეკნები'
WHERE name = 'Grilované Bravčové rebrá';

UPDATE menu_items SET 
  name_en = 'Mixed Kebab', 
  name_ka = 'ქაბაბი ასორტი',
  description_en = 'Beef, pork, onion, cilantro',
  description_ka = 'საქონლის ხორცი, ღორის ხორცი, ხახვი, ქინძი'
WHERE name = 'Miešaný kebab';

-- =====================================================
-- UPDATE MENU ITEMS - KHINKALI
-- =====================================================

UPDATE menu_items SET 
  name_en = 'Mixed Khinkali', 
  name_ka = 'ხინკალი შერეული',
  description_en = 'Beef, pork, onion, pepper, cilantro',
  description_ka = 'საქონლის ხორცი, ღორის ხორცი, ხახვი, წიწაკა, ქინძი'
WHERE name = 'Zmiešané khinkali';

UPDATE menu_items SET 
  name_en = 'Beef Khinkali', 
  name_ka = 'ხინკალი საქონლის',
  description_en = 'Beef, onion, pepper, cilantro',
  description_ka = 'საქონლის ხორცი, ხახვი, წიწაკა, ქინძი',
  image = '/images/khinkali-hovadzie-maso.png'
WHERE name = 'Khinkali hovädzie mäso';

UPDATE menu_items SET 
  name_en = 'Mtiuluri Khinkali', 
  name_ka = 'ხინკალი მთიულური',
  description_en = 'Beef, pork, onion, pepper',
  description_ka = 'საქონლის ხორცი, ღორის ხორცი, ხახვი, წიწაკა'
WHERE name = 'Khinkali mtiuluri';

UPDATE menu_items SET 
  name_en = 'Cheese Khinkali', 
  name_ka = 'ხინკალი ყველით',
  description_en = 'Cheese',
  description_ka = 'ყველი',
  image = '/images/syrove-chinkali.png'
WHERE name = 'Syrové khinkali';

-- =====================================================
-- UPDATE MENU ITEMS - WINE
-- =====================================================

UPDATE menu_items SET 
  name_en = 'Solaris Furmint White Semi-Dry', 
  name_ka = 'სოლარისი თეთრი ნახევრად მშრალი'
WHERE name = 'Solari furmint biele, polosuché';

UPDATE menu_items SET 
  name_en = 'Solaris White Dry', 
  name_ka = 'სოლარისი თეთრი მშრალი'
WHERE name = 'Solaris biele, suché';

UPDATE menu_items SET 
  name_en = 'Solaris Red Dry', 
  name_ka = 'სოლარისი წითელი მშრალი'
WHERE name = 'Solaris červené, suché';

UPDATE menu_items SET 
  name_en = 'Doppio Passo Red Italian', 
  name_ka = 'დოპიო პასო წითელი იტალიური'
WHERE name = 'Doppio passo červené Taliansko';

UPDATE menu_items SET 
  name_en = 'Corner Prosecco Mix', 
  name_ka = 'კორნერ პროსეკო მიქსი'
WHERE name = 'Corner prosecco vino mix';

UPDATE menu_items SET 
  name_en = 'Corner Prosecco', 
  name_ka = 'კორნერ პროსეკო'
WHERE name = 'Corner prosecco';

-- =====================================================
-- UPDATE MENU ITEMS - BEER (with your uploaded images)
-- =====================================================

UPDATE menu_items SET 
  name_en = 'Heineken 10° Bottle', 
  name_ka = 'ჰაინეკენი 0.5ლ ბოთლი',
  image = '/images/heineken-10-flasa-05.png'
WHERE name = 'Heineken 10° fľaša' AND weight = '0.5l';

UPDATE menu_items SET 
  name_en = 'Heineken 10° Draft', 
  name_ka = 'ჰაინეკენი 0.3ლ ჩამოსასხმელი'
WHERE name = 'Heineken 10° čapované' AND weight = '0.3l';

UPDATE menu_items SET 
  name_en = 'Heineken 10° Draft', 
  name_ka = 'ჰაინეკენი 0.5ლ ჩამოსასხმელი'
WHERE name = 'Heineken 10° čapované' AND weight = '0.5l';

UPDATE menu_items SET 
  name_en = 'Zlaty Bazant 73 Draft', 
  name_ka = 'ზლატი ბაზანტი 0.5ლ ჩამოსასხმელი',
  image = '/images/zlaty-bazant-73-capovane-05.jpg'
WHERE name = 'Zlatý bažant 73 čapované' AND weight = '0.5l';

UPDATE menu_items SET 
  name_en = 'Zlaty Bazant 73 Draft', 
  name_ka = 'ზლატი ბაზანტი 0.3ლ ჩამოსასხმელი'
WHERE name = 'Zlatý bažant 73 čapované' AND weight = '0.3l';

UPDATE menu_items SET 
  name_en = 'Zlaty Bazant 73 Bottle', 
  name_ka = 'ზლატი ბაზანტი 0.5ლ ბოთლი',
  image = '/images/zlaty-bazant-73-flasa-05.jpg'
WHERE name = 'Zlatý bažant 73 fľaša';

-- =====================================================
-- UPDATE MENU ITEMS - SOFT DRINKS
-- =====================================================

UPDATE menu_items SET name_en = 'Coca-cola Zero Glass', name_ka = 'კოკა-კოლა ზერო (მინა)' WHERE name = 'Coca-cola zero RGB';
UPDATE menu_items SET name_en = 'Coca-cola Zero Can', name_ka = 'კოკა-კოლა ზერო (ქილა)' WHERE name = 'Coca-cola zero CAN';
UPDATE menu_items SET name_en = 'Coca-cola Can', name_ka = 'კოკა-კოლა (ქილა)' WHERE name = 'Coca-cola CAN';
UPDATE menu_items SET name_en = 'Coca-cola Glass', name_ka = 'კოკა-კოლა (მინა)' WHERE name = 'Coca-cola RGB';
UPDATE menu_items SET name_en = 'Coca-cola PET', name_ka = 'კოკა-კოლა (პლასტმასი)' WHERE name = 'Coca-cola PET';
UPDATE menu_items SET name_en = 'Coca-cola Zero PET', name_ka = 'კოკა-კოლა ზერო (პლასტმასი)' WHERE name = 'Coca-cola zero PET';
UPDATE menu_items SET name_en = 'Water Natura Sport', name_ka = 'წყალი ნატურა' WHERE name = 'Voda natura sport';
UPDATE menu_items SET name_en = 'Fanta Orange Glass', name_ka = 'ფანტა (მინა)' WHERE name = 'Fanta pomaranč RGB';
UPDATE menu_items SET name_en = 'Fanta Orange Can', name_ka = 'ფანტა (ქილა)' WHERE name = 'Fanta orange CAN';
UPDATE menu_items SET name_en = 'Fanta Zero PET', name_ka = 'ფანტა ზერო (პლასტმასი)' WHERE name = 'Fanta orange zero PET';
UPDATE menu_items SET name_en = 'Fanta Orange PET', name_ka = 'ფანტა (პლასტმასი)' WHERE name = 'Fanta pomaranč PET';
UPDATE menu_items SET name_en = 'Monster Monarch', name_ka = 'მონსტრი' WHERE name = 'Monster monarch';
UPDATE menu_items SET name_en = 'Sprite Glass', name_ka = 'სპრაიტი (მინა)' WHERE name = 'Sprite RGB';

-- Done! All translations added.
SELECT 'Translations updated successfully!' as result;
