import { motion } from 'framer-motion';
import { MapPin, Phone, Clock, Instagram, Facebook, MessageCircle } from 'lucide-react';
import { useTranslation } from 'react-i18next';
import './Footer.css';

export function Footer() {
  const { t, i18n } = useTranslation();
  return (
    <footer id="contact" className="footer">
      <div className="footer-wave">
        <svg viewBox="0 0 1440 100" preserveAspectRatio="none">
          <path
            d="M0,50 C360,100 720,0 1080,50 C1260,75 1380,50 1440,50 L1440,100 L0,100 Z"
            fill="currentColor"
          />
        </svg>
      </div>

      <div className="footer-container">
        <div className="footer-top">
          <motion.div
            className="footer-brand"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <img src="/logonew.jpeg" alt="Tilisma" className="footer-logo" />
            <h3>TILISMA</h3>
            <p>{t('hero.subtitle')}</p>
          </motion.div>

          <motion.div
            className="footer-info"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <h4>{t('nav.contact')}</h4>
            <div className="info-item">
              <MapPin size={20} />
              <div>
                <span>Štefánikova trieda 3/5</span>
                <span>949 01 Nitra, {i18n.language === 'ka' ? 'სლოვაკეთი' : i18n.language === 'en' ? 'Slovakia' : 'Slovensko'}</span>
              </div>
            </div>
            <a href="tel:+421952438110" className="info-item">
              <Phone size={20} />
              <span>+421 952 438 110</span>
            </a>
          </motion.div>

          <motion.div
            className="footer-hours"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h4>{t('contact.hours')}</h4>
            <div className="hours-item">
              <Clock size={20} />
              <div>
                <span>{i18n.language === 'ka' ? 'ყოველ დღე: 12:00 - 22:00' : i18n.language === 'en' ? 'Every day: 12:00 - 22:00' : 'Každý deň: 12:00 - 22:00'}</span>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="footer-social"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <h4>Sledujte nás</h4>
            <div className="social-links">
              <motion.a
                href="https://wa.me/421952438110"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.15, y: -4 }}
                whileTap={{ scale: 0.95 }}
                className="social-whatsapp"
              >
                <MessageCircle size={22} />
              </motion.a>
              <motion.a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.15, y: -4 }}
                whileTap={{ scale: 0.95 }}
                className="social-instagram"
              >
                <Instagram size={22} />
              </motion.a>
              <motion.a
                href="#"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.15, y: -4 }}
                whileTap={{ scale: 0.95 }}
                className="social-facebook"
              >
                <Facebook size={22} />
              </motion.a>
            </div>
          </motion.div>
        </div>

        <div className="footer-map">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m10!1m8!1m3!1d165.84213930028204!2d18.087914817676285!3d48.312962630191805!3m2!1i1024!2i768!4f13.1!5e0!3m2!1sen!2sge!4v1765794815428!5m2!1sen!2sge"
            width="100%"
            height="300"
            style={{ border: 0, borderRadius: '20px' }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Tilisma Location"
          />
        </div>

        <div className="footer-bottom">
          <p>© 2025 Tilisma. All rights reserved.</p>
          <p>
            Developed by{' '}
            <a href="https://shota.in/" target="_blank" rel="noopener noreferrer">
              Shota Iasashvili
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
