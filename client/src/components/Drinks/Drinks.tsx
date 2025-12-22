import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wine, Beer, Coffee } from 'lucide-react';
import { MenuCard } from '../MenuCard/MenuCard';
import { menuData } from '../../data/menu';
import { useTranslation } from 'react-i18next';
import './Drinks.css';

export function Drinks() {
  const [activeCategory, setActiveCategory] = useState('vino');
  const { t } = useTranslation();

  const drinkCategories = [
    { slug: 'vino', name: t('drinks.categories.vino'), icon: Wine },
    { slug: 'pivo', name: t('drinks.categories.pivo'), icon: Beer },
    { slug: 'nealko', name: t('drinks.categories.nealko'), icon: Coffee }
  ];

  const filteredItems = menuData.filter(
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
            const Icon = category.icon;
            return (
              <motion.button
                key={category.slug}
                className={`drinks-category-btn ${activeCategory === category.slug ? 'active' : ''}`}
                onClick={() => setActiveCategory(category.slug)}
                whileHover={{ scale: 1.05, y: -4 }}
                whileTap={{ scale: 0.95 }}
              >
                <Icon size={24} />
                <span>{category.name}</span>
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
