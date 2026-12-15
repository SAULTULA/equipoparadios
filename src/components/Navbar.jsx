import { MessageCircle } from 'lucide-react';
import { EVENT_CONFIG } from '../data/eventConfig';
import styles from './Navbar.module.css';

export function Navbar() {
  const whatsappUrl = `https://wa.me/${EVENT_CONFIG.whatsapp.phoneNumber}?text=${encodeURIComponent(
    EVENT_CONFIG.whatsapp.defaultMessage
  )}`;

  return (
    <header className={styles.navbar}>
      <div className={styles.navbar__container}>
        <a href="#inicio" className={styles.navbar__brand}>
          <span className={styles.navbar__logo}>ED</span>
          <div className={styles.navbar__brandText}>
            <span className={styles.navbar__title}>{EVENT_CONFIG.brandName}</span>
            <span className={styles.navbar__subtitle}>{EVENT_CONFIG.tagline}</span>
          </div>
        </a>

        <nav className={styles.navbar__links} aria-label="Navegación principal">
          <a href="#integrantes" className={styles.navbar__link}>
            Los 7 Amigos
          </a>
          <a href="#videos" className={styles.navbar__link}>
            Videos
          </a>
          <a href="#cronograma" className={styles.navbar__link}>
            Cronograma
          </a>
        </nav>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.navbar__cta}
        >
          <MessageCircle size={16} />
          <span>Escribinos</span>
        </a>
      </div>
    </header>
  );
}
