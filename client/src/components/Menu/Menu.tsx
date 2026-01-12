import { useState, useRef, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Search, X } from 'lucide-react';
import { MenuCard } from '../MenuCard/MenuCard';
import { menuData as staticMenuData, categories as staticCategories, fetchMenu, fetchCategories } from '../../data/menu';
import type { MenuItem, Category } from '../../types';
import { useTranslation } from 'react-i18next';
import './Menu.css';

export function Menu() {
  const [activeCategory, setActiveCategory] = useState('pizza');
  const [searchQuery, setSearchQuery] = useState('');
  const { t } = useTranslation();
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const [menuItems, setMenuItems] = useState<MenuItem[]>(staticMenuData);
  const [categories, setCategories] = useState<Category[]>(staticCategories);
  const { i18n } = useTranslation();
  const currentLang = i18n.language;
  const categoryRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [showLeftArrow, setShowLeftArrow] = useState(false);
  const [showRightArrow, setShowRightArrow] = useState(true);

  const foodCategories = categories.filter(c =>
    !['vino', 'pivo', 'nealko'].includes(c.slug)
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
        console.error('Error loading menu data:', error);
      }
    };
    loadData();
  }, []);

  // Live search filtering with debounce effect built into useMemo
  const searchResults = useMemo(() => {
    if (!searchQuery.trim()) return [];

    const query = searchQuery.toLowerCase().trim();
    return menuItems.filter(item => {
      const nameMatch = item.name.toLowerCase().includes(query) ||
        item.name_en?.toLowerCase().includes(query) ||
        item.name_ka?.toLowerCase().includes(query);
      const descMatch = item.description?.toLowerCase().includes(query) ||
        item.description_en?.toLowerCase().includes(query) ||
        item.description_ka?.toLowerCase().includes(query);
      const categoryMatch = categories
        .find(c => c.slug === item.category_slug)
        ?.name.toLowerCase().includes(query);
      return nameMatch || descMatch || categoryMatch;
    });
  }, [searchQuery, menuItems]);

  const isSearching = searchQuery.trim().length > 0;

  const filteredItems = isSearching
    ? searchResults
    : menuItems.filter(item => item.category_slug === activeCategory);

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

  const clearSearch = () => {
    setSearchQuery('');
    searchInputRef.current?.focus();
  };

  // Keyboard shortcut: Ctrl+K or / to focus search
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey && e.key === 'k') || (e.key === '/' && !isSearchFocused)) {
        e.preventDefault();
        searchInputRef.current?.focus();
      }
      if (e.key === 'Escape' && isSearchFocused) {
        setSearchQuery('');
        searchInputRef.current?.blur();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isSearchFocused]);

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
          <span className="section-subtitle">{t('menu.subtitle')}</span>
          <h2 className="section-title">{t('menu.title')}</h2>
          <div className="section-divider">
            <span></span>
            <img src="/logonew.jpeg" alt="" className="divider-icon" />
            <span></span>
          </div>
        </motion.div>

        {/* Live Search */}
        <motion.div
          className={`menu-search ${isSearchFocused ? 'focused' : ''}`}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <div className="search-input-wrapper">
            <Search className="search-icon" size={20} />
            <input
              ref={searchInputRef}
              type="text"
              className="search-input"
              placeholder={`${t('menu.search')} (Ctrl+K)`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsSearchFocused(true)}
              onBlur={() => setIsSearchFocused(false)}
            />
            <AnimatePresence>
              {searchQuery && (
                <motion.button
                  className="search-clear"
                  onClick={clearSearch}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.15 }}
                >
                  <X size={18} />
                </motion.button>
              )}
            </AnimatePresence>
          </div>
          {isSearching && (
            <motion.div
              className="search-results-info"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {searchResults.length === 0 ? (
                <span>{t('menu.noResults')} "{searchQuery}"</span>
              ) : (
                <span>{t('menu.found')} {searchResults.length} {
                  searchResults.length === 1 ? t('menu.item1') :
                    searchResults.length < 5 ? t('menu.item2') :
                      t('menu.item5')
                }</span>
              )}
            </motion.div>
          )}
        </motion.div>

        {/* Category Navigation - Hidden when searching */}
        <AnimatePresence>
          {!isSearching && (
            <motion.div
              className="category-nav-wrapper"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
            >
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
                {foodCategories.map((category) => {
                  const displayName = currentLang === 'en' && category.name_en ? category.name_en :
                    currentLang === 'ka' && category.name_ka ? category.name_ka :
                      category.name;
                  return (
                    <motion.button
                      key={category.slug}
                      className={`category-btn ${activeCategory === category.slug ? 'active' : ''}`}
                      onClick={() => setActiveCategory(category.slug)}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {displayName}
                    </motion.button>
                  );
                })}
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
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.div
            key={isSearching ? `search-${searchQuery}` : activeCategory}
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
