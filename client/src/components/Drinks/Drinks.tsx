import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wine, Beer, Coffee } from 'lucide-react';
import { MenuCard } from '../MenuCard/MenuCard';
import { menuData as staticMenuData, categories as staticCategories, fetchMenu, fetchCategories } from '../../data/menu';
import type { MenuItem, Category } from '../../types';
import { useTranslation } from 'react-i18next';
import './Drinks.css';

export function Drinks() {
  const [activeCategory, setActiveCategory] = useState('vino');
  const [menuItems, setMenuItems] = useState<MenuItem[]>(staticMenuData);
  const [categories, setCategories] = useState<Category[]>(staticCategories);
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;

  const drinkCategories = categories.filter(c =>
    ['vino', 'pivo', 'nealko'].includes(c.slug)
  );

  useEffect(() => {
    const loadData = async () => {
      try {
        const [menuData, catData] = await Promise.all([
          fetchMenu(),
          fetchCategories()
        ]);

        if (menuData && menuData.length > 0) {
          setMenuItems(menuData);
        }
        if (catData && catData.length > 0) {
          setCategories(catData);
        }
      } catch (error) {
        console.error('Error loading drinks data:', error);
      }
    };
    loadData();
  }, []);

  const filteredItems = menuItems.filter(
    item => item.category_slug === activeCategory
  );

  return (
    <section id="wines" className="drinks-section">
      <div className="drinks-overlay" />
      <div className="drinks-container">
        <motion.div
          className="section-header drinks-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <img src="/winelogo.png" alt="Wine" className="wine-logo" />
          <span className="section-subtitle">{t('drinks.subtitle')}</span>
          <h2 className="section-title drinks-title">{t('drinks.title')}</h2>
          <div className="section-divider">
            <span></span>
            <Wine className="divider-wine-icon" />
            <span></span>
          </div>
        </motion.div>

        <div className="drinks-category-nav">
          {drinkCategories.map((category) => {
            const displayName = currentLang === 'en' && category.name_en ? category.name_en :
              currentLang === 'ka' && category.name_ka ? category.name_ka :
                category.name;

            // Map slug to icon
            const Icon = category.slug === 'vino' ? Wine :
              category.slug === 'pivo' ? Beer :
                category.slug === 'nealko' ? Coffee : Wine;

            return (
              <motion.button
                key={category.slug}
                className={`drinks-category-btn ${activeCategory === category.slug ? 'active' : ''}`}
                onClick={() => setActiveCategory(category.slug)}
                whileHover={{ scale: 1.05, y: -4 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon size={24} />
                <span>{displayName}</span>
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            className="drinks-grid"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
          >
            {filteredItems.map((item, index) => (
              <MenuCard key={item.id} item={item} index={index} />
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
