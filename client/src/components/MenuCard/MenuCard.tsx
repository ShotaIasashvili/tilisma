import { motion } from 'framer-motion';
import { Plus, AlertCircle } from 'lucide-react';
import type { MenuItem } from '../../types';
import { ALLERGENS } from '../../types';
import { useCartStore } from '../../store/cartStore';
import { useTranslation } from 'react-i18next';
import './MenuCard.css';

interface MenuCardProps {
  item: MenuItem;
  index: number;
}

export function MenuCard({ item, index }: MenuCardProps) {
  const addItem = useCartStore((state) => state.addItem);
  const { t, i18n } = useTranslation();
  const currentLang = i18n.language;

  const displayName = currentLang === 'en' && item.name_en ? item.name_en :
    currentLang === 'ka' && item.name_ka ? item.name_ka :
      item.name;

  const displayDescription = currentLang === 'en' && item.description_en ? item.description_en :
    currentLang === 'ka' && item.description_ka ? item.description_ka :
      item.description;

  const getAllergenNames = (allergens: string) => {
    if (!allergens) return [];
    return allergens.split(',').map(a => {
      const num = a.trim();
      return ALLERGENS[num] || num;
    }).filter(Boolean);
  };

  const allergenList = getAllergenNames(item.allergens);

  return (
    <motion.div
      className="menu-card"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{
        duration: 0.5,
        delay: index * 0.05,
        ease: 'easeOut'
      }}
      whileHover={{ y: -8 }}
    >
      <div className="card-image-container">
        <img
          src={item.image}
          alt={displayName}
          className="card-image"
          loading="lazy"
        />
        <div className="card-image-overlay" />
        <motion.button
          className="add-to-cart-btn"
          onClick={() => addItem(item)}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          <Plus size={20} />
        </motion.button>
      </div>

      <div className="card-content">
        <div className="card-header">
          <h3 className="card-title">{displayName}</h3>
          {item.weight && <span className="card-weight">{item.weight}</span>}
        </div>

        <p className="card-description">{displayDescription}</p>

        {allergenList.length > 0 && (
          <div className="card-allergens">
            <AlertCircle size={14} />
            <span>{allergenList.join(', ')}</span>
          </div>
        )}

        <div className="card-footer">
          <span className="card-price">
            {item.price > 0 ? `${item.price.toFixed(2)}€` : t('cart.ask')}
          </span>
          <motion.button
            className="card-add-btn"
            onClick={() => addItem(item)}
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            {t('cart.add')}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}
