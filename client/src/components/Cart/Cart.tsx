import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, Trash2, ShoppingBag } from 'lucide-react';
import { useCartStore } from '../../store/cartStore';
import { useTranslation } from 'react-i18next';
import './Cart.css';

export function Cart() {
  const {
    items,
    isOpen,
    toggleCart,
    removeItem,
    updateQuantity,
    getTotal,
    openCheckout
  } = useCartStore();
  const { t } = useTranslation();

  const total = getTotal();

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="cart-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={toggleCart}
          />
          <motion.div
            className="cart-drawer"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
          >
            <div className="cart-header">
              <h2>
                <ShoppingBag size={24} />
                {t('cart.title')}
              </h2>
              <motion.button
                className="cart-close"
                onClick={toggleCart}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <X size={24} />
              </motion.button>
            </div>

            <div className="cart-content">
              {items.length === 0 ? (
                <motion.div
                  className="cart-empty"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  <ShoppingBag size={64} />
                  <p>{t('cart.empty')}</p>
                  <span>Pridajte položky z menu</span>
                </motion.div>
              ) : (
                <div className="cart-items">
                  <AnimatePresence>
                    {items.map((item) => (
                      <motion.div
                        key={item.id}
                        className="cart-item"
                        layout
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -50 }}
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="cart-item-image"
                        />
                        <div className="cart-item-info">
                          <h4>{item.name}</h4>
                          <span className="cart-item-weight">{item.weight}</span>
                          <span className="cart-item-price">
                            {(item.price * item.quantity).toFixed(2)}€
                          </span>
                        </div>
                        <div className="cart-item-actions">
                          <div className="quantity-controls">
                            <motion.button
                              whileTap={{ scale: 0.9 }}
                              onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            >
                              <Minus size={16} />
                            </motion.button>
                            <span>{item.quantity}</span>
                            <motion.button
                              whileTap={{ scale: 0.9 }}
                              onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            >
                              <Plus size={16} />
                            </motion.button>
                          </div>
                          <motion.button
                            className="remove-btn"
                            whileTap={{ scale: 0.9 }}
                            onClick={() => removeItem(item.id)}
                          >
                            <Trash2 size={18} />
                          </motion.button>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>
              )}
            </div>

            {items.length > 0 && (
              <div className="cart-footer">
                <div className="cart-total">
                  <span>{t('cart.total')}</span>
                  <span className="total-price">{total.toFixed(2)}€</span>
                </div>
                <motion.button
                  className="checkout-btn"
                  onClick={openCheckout}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  {t('cart.checkout')}
                </motion.button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
