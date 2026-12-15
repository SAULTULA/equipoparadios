import { Calendar, Clock, MapPin, MessageCircle, Sparkles, Users } from 'lucide-react';
import { EVENT_CONFIG } from '../data/eventConfig';
import { FloatingPlayer } from './FloatingPlayer';
import styles from './HeroTicket.module.css';

export function HeroTicket() {
  const { logistics } = EVENT_CONFIG;
  const whatsappUrl = `https://wa.me/${EVENT_CONFIG.whatsapp.phoneNumber}?text=${encodeURIComponent(
    EVENT_CONFIG.whatsapp.defaultMessage
  )}`;

  return (
    <section id="inicio" className={styles.hero}>
      <div className={styles.hero__container}>
        <div className={styles.hero__content}>
          <span className={styles.hero__badge}>
            <Sparkles size={14} />
            {EVENT_CONFIG.badge}
          </span>

          <div className={styles.hero__metaGrid}>
            <div className={styles.hero__metaCard}>
              <Calendar size={18} className={styles.hero__metaIcon} />
              <div>
                <span className={styles.hero__metaLabel}>Fecha</span>
                <span className={styles.hero__metaValue}>{logistics.dateLabel}</span>
              </div>
            </div>

            <div className={styles.hero__metaCard}>
              <Clock size={18} className={styles.hero__metaIcon} />
              <div>
                <span className={styles.hero__metaLabel}>Horario</span>
                <span className={styles.hero__metaValue}>{logistics.timeLabel}</span>
              </div>
            </div>

            <div className={styles.hero__metaCard}>
              <MapPin size={18} className={styles.hero__metaIcon} />
              <div>
                <span className={styles.hero__metaLabel}>Lugar</span>
                <span className={styles.hero__metaValue}>{logistics.venueName}</span>
              </div>
            </div>
          </div>

          <div className={styles.hero__ticketStub}>
            <div className={styles.hero__stubInfo}>
              <span className={styles.hero__stubTitle}>ENCUENTRO ABIERTO · BARRIO PICO DE ORO</span>
              <span className={styles.hero__stubNote}>{logistics.priceNote}</span>
            </div>
            <span className={styles.hero__stubPrice}>LIBRE</span>
          </div>

          <div className={styles.hero__actions}>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={styles.hero__primaryBtn}
            >
              <MessageCircle size={20} />
              <span>Avisanos que venís</span>
            </a>

            <a href="#integrantes" className={styles.hero__secondaryBtn}>
              <Users size={18} />
              <span>Conocer a los 7 amigos</span>
            </a>
          </div>
        </div>

        <div className={styles.hero__visual}>
          <div className={styles.hero__imageFrame}>
            <img
              src={EVENT_CONFIG.heroImage}
              alt="Los 7 integrantes de Equipo para Dios"
              className={styles.hero__image}
            />
          </div>
          <FloatingPlayer />
        </div>
      </div>
    </section>
  );
}
