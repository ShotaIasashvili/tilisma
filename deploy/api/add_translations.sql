-- =====================================================
-- TILISMA - ADD MULTI-LANGUAGE SUPPORT FOR MENU ITEMS
-- Run this SQL in phpMyAdmin to add translation columns
-- =====================================================

-- Add translation columns to menu_items table
ALTER TABLE menu_items 
ADD COLUMN name_en VARCHAR(200) DEFAULT NULL AFTER name,
ADD COLUMN name_ka VARCHAR(200) DEFAULT NULL AFTER name_en,
ADD COLUMN description_en TEXT DEFAULT NULL AFTER description,
ADD COLUMN description_ka TEXT DEFAULT NULL AFTER description_en;

-- Verify the changes
DESCRIBE menu_items;
