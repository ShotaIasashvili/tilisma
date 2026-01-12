ALTER TABLE menu_items 
ADD COLUMN name_en VARCHAR(200) AFTER name,
ADD COLUMN name_ka VARCHAR(200) AFTER name_en,
ADD COLUMN description_en TEXT AFTER description,
ADD COLUMN description_ka TEXT AFTER description_en;

ALTER TABLE categories
ADD COLUMN name_en VARCHAR(100) AFTER name,
ADD COLUMN name_ka VARCHAR(100) AFTER name_en;
