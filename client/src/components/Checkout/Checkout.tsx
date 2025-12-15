import { motion, AnimatePresence } from 'framer-motion';
import { X, MessageCircle, Truck, ShoppingBag, Check } from 'lucide-react';
import { useCartStore } from '../../store/cartStore';
import './Checkout.css';

export function Checkout() {
  const { 
    items, 
    isCheckoutOpen, 
    closeCheckout, 
    getTotal,
    clearCart
  } = useCartStore();

  const total = getTotal();

  const generateWhatsAppMessage = () => {
    let message = 'Dobrý deň Tilisma, chcel by som objednať:\n\n';
    items.forEach(item => {
      message += `${item.quantity}x ${item.name}`;
      if (item.weight) message += ` (${item.weight})`;
      message += ` - ${(item.price * item.quantity).toFixed(2)}€\n`;
    });
    message += `\n*Celkom: ${total.toFixed(2)}€*`;
    return encodeURIComponent(message);
  };

  const handleWhatsAppOrder = () => {
    const message = generateWhatsAppMessage();
    window.open(`https://wa.me/421952438110?text=${message}`, '_blank');
    clearCart();
    closeCheckout();
  };

  const handleGlovoOrder = () => {
    window.open('https://glovoapp.com/sk/en/nitra/tilisma-ntr/', '_blank');
    closeCheckout();
  };

  return (
    <AnimatePresence>
      {isCheckoutOpen && (
        <>
          <motion.div
            className="checkout-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeCheckout}
          />
          <motion.div
            className="checkout-modal"
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          >
            <div className="checkout-header">
              <h2>
                <ShoppingBag size={24} />
                Prehľad objednávky
              </h2>
              <motion.button
                className="checkout-close"
                onClick={closeCheckout}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
              >
                <X size={24} />
              </motion.button>
            </div>

            <div className="checkout-content">
              <div className="checkout-items">
                {items.map((item) => (
                  <div key={item.id} className="checkout-item">
                    <div className="checkout-item-info">
                      <span className="item-quantity">{item.quantity}x</span>
                      <div className="item-details">
                        <span className="item-name">{item.name}</span>
                        {item.weight && <span className="item-weight">{item.weight}</span>}
                      </div>
                    </div>
                    <span className="item-price">{(item.price * item.quantity).toFixed(2)}€</span>
                  </div>
                ))}
              </div>

              <div className="checkout-divider" />

              <div className="checkout-total">
                <span>Celková suma</span>
                <span className="total-amount">{total.toFixed(2)}€</span>
              </div>
            </div>

            <div className="checkout-actions">
              <motion.button
                className="checkout-option glovo"
                onClick={handleGlovoOrder}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="option-icon">
                  <Truck size={28} />
                </div>
                <div className="option-content">
                  <span className="option-title">Objednať cez Glovo</span>
                  <span className="option-subtitle">Rýchle doručenie až k vám</span>
                </div>
                <Check className="option-check" size={20} />
              </motion.button>

              <motion.button
                className="checkout-option whatsapp"
                onClick={handleWhatsAppOrder}
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
              >
                <div className="option-icon">
                  <MessageCircle size={28} />
                </div>
                <div className="option-content">
                  <span className="option-title">Poslať na WhatsApp</span>
                  <span className="option-subtitle">Priama komunikácia s reštauráciou</span>
                </div>
                <Check className="option-check" size={20} />
              </motion.button>
            </div>

            <p className="checkout-note">
              Vaša objednávka bude spracovaná okamžite po odoslaní.
            </p>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
