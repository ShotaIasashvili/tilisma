import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { MenuCard } from '../MenuCard/MenuCard';
import { menuData, categories } from '../../data/menu';
import './Menu.css';

export function Menu() {
  const [activeCategory, setActiveCategory] = useState('pizza');
  const categoryRef = useRef<HTMLDivElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const foodCategories = categories.filter(c => 
    !['vino', 'pivo', 'nealko'].includes(c.slug)
  );

  const filteredItems = menuData.filter(
    item => item.category_slug === activeCategory
  );

  const handleScroll = () => {
    if (categoryRef.current) {
      const { scrollLeft, scrollWidth, clientWidth } = categoryRef.current;
      setShowLeftArrow(scrollLeft > 0);
      setShowRightArrow(scrollLeft < scrollWidth - clientWidth - 10);
    }
  };

  const scroll = (direction: 'left' | 'right') => {
    if (categoryRef.current) {
      const scrollAmount = 200;
      categoryRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  useEffect(() => {
    handleScroll();
  }, []);

  return (
    <section id="menu" className="menu-section">
      <div className="menu-container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-subtitle">Ochutnajte Gruzínsko</span>
          <h2 className="section-title">Naše Menu</h2>
          <div className="section-divider">
            <span></span>
            <img src="/logonew.jpeg" alt="" className="divider-icon" />
            <span></span>
          </div>
        </motion.div>

        <div className="category-nav-wrapper">
          <AnimatePresence>
            {showLeftArrow && (
              <motion.button
                className="category-arrow left"
                onClick={() => scroll('left')}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <ChevronLeft size={24} />
              </motion.button>
            )}
          </AnimatePresence>

          <div 
            className="category-nav" 
            ref={categoryRef}
            onScroll={handleScroll}
          >
            {foodCategories.map((category) => (
              <motion.button
                key={category.slug}
                className={`category-btn ${activeCategory === category.slug ? 'active' : ''}`}
                onClick={() => setActiveCategory(category.slug)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {category.name}
              </motion.button>
            ))}
          </div>

          <AnimatePresence>
            {showRightArrow && (
              <motion.button
                className="category-arrow right"
                onClick={() => scroll('right')}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <ChevronRight size={24} />
              </motion.button>
            )}
          </AnimatePresence>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            className="menu-grid"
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
