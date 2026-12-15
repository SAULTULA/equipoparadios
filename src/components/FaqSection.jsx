import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { EVENT_CONFIG } from '../data/eventConfig';
import styles from './FaqSection.module.css';

export function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0);

  const toggle = (idx) => {
    setOpenIndex((prev) => (prev === idx ? -1 : idx));
  };

  return (
    <>
      <section id="preguntas" className={styles.faq}>
        <div className={styles.faq__container}>
          <div className={styles.faq__header}>
            <span className={styles.faq__eyebrow}>Información Útil</span>
            <h2 className={styles.faq__title}>Preguntas Frecuentes</h2>
          </div>

          <div className={styles.faq__list}>
            {EVENT_CONFIG.faqs.map((item, idx) => {
              const isOpen = openIndex === idx;
              return (
                <div key={idx} className={styles.faq__item}>
                  <button
                    type="button"
                    className={styles.faq__questionBtn}
                    onClick={() => toggle(idx)}
                    aria-expanded={isOpen}
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      size={20}
                      className={`${styles.faq__chevron} ${
                        isOpen ? styles['faq__chevron--open'] : ''
                      }`}
                    />
                  </button>
                  {isOpen && <div className={styles.faq__answer}>{item.answer}</div>}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <footer className={styles.footer}>
        <div className={styles.footer__container}>
          <span className={styles.footer__brand}>{EVENT_CONFIG.brandName}</span>
          <p className={styles.footer__note}>
            Norberto Aquino · Emanuel Aquino · Nicolás Cáceres · Marcelo Verón · Emilio Enriquez ·
            Luis Peres · Saúl Tula
          </p>
        </div>
      </footer>
    </>
  );
}
