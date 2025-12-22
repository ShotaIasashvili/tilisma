import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { useMemo } from 'react';
import { useTranslation } from 'react-i18next';
import './Hero.css';

// Generate particle data outside of render
const generateParticles = (count: number) => {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    initialY: Math.random() * 100,
    animateY: Math.random() * 100,
    duration: 4 + Math.random() * 2,
    delay: Math.random() * 3,
    left: Math.random() * 100,
    size: 4 + Math.random() * 8,
  }));
};

export function Hero() {
  const particles = useMemo(() => generateParticles(20), []);
  const { t } = useTranslation();

  const scrollToMenu = () => {
    const element = document.getElementById('menu');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="hero">
      <div className="hero-overlay" />
      <div className="hero-particles">
        {particles.map((particle) => (
          <motion.div
            key={particle.id}
            className="particle"
            initial={{
              opacity: 0,
              y: particle.initialY
            }}
            animate={{
              opacity: [0, 0.5, 0],
              y: [particle.animateY, -100]
            }}
            transition={{
              duration: particle.duration,
              repeat: Infinity,
              delay: particle.delay
            }}
            style={{
              left: `${particle.left}%`,
              width: `${particle.size}px`,
              height: `${particle.size}px`
            }}
          />
        ))}
      </div>

      <div className="hero-content">
        <motion.div
          className="hero-logo-container"
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{
            type: 'spring',
            duration: 1.2,
            bounce: 0.4
          }}
        >
          <img
            src="/logonew.jpeg"
            alt="Tilisma Logo"
            className="hero-logo"
          />
          <motion.div
            className="logo-glow"
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.5, 0.8, 0.5]
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut'
            }}
          />
        </motion.div>

        <motion.h1
          className="hero-title"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          <span className="title-georgian">{t('hero.subtitle')}</span>
          <span className="title-name">TILISMA</span>
        </motion.h1>

        <motion.p
          className="hero-subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8 }}
        >
          {t('hero.title')}
        </motion.p>

        <motion.div
          className="hero-cta"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.8 }}
        >
          <motion.button
            className="cta-button primary"
            onClick={scrollToMenu}
            whileHover={{ scale: 1.05, boxShadow: '0 10px 40px rgba(227, 198, 137, 0.4)' }}
            whileTap={{ scale: 0.95 }}
          >
            {t('hero.cta')}
          </motion.button>
          <motion.a
            href="https://wa.me/421952438110"
            target="_blank"
            rel="noopener noreferrer"
            className="cta-button secondary"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Rezervovať stôl
          </motion.a>
        </motion.div>
      </div>

      <motion.div
        className="scroll-indicator"
        onClick={scrollToMenu}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <span>Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        >
          <ChevronDown size={24} />
        </motion.div>
      </motion.div>
    </section>
  );
}
