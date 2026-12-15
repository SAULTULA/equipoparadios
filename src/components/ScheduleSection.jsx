import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { EVENT_CONFIG } from '../data/eventConfig';
import styles from './ScheduleSection.module.css';

export function ScheduleSection() {
  const pages = EVENT_CONFIG.schedule;
  const [flippedCount, setFlippedCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setFlippedCount((c) => (c >= pages.length ? 0 : c + 1));
    }, 2000);
    return () => clearInterval(timer);
  }, [pages.length]);

  const prevPage = () => setFlippedCount((c) => Math.max(0, c - 1));
  const nextPage = () => setFlippedCount((c) => Math.min(pages.length, c + 1));

  return (
    <section id="cronograma" className={styles.schedule}>
      <div className={styles.schedule__container}>
        <div className={styles.schedule__header}>
          <span className={styles.schedule__eyebrow}>Programación del Evento · Revista</span>
          <h2 className={styles.schedule__title}>¿Qué vamos a estar haciendo?</h2>
          <p className={styles.schedule__subtitle}>
            Hacé clic sobre la hoja o usá los botones para pasar las páginas de la revista.
          </p>
        </div>

        <div className={styles.bookStage}>
          <div className={styles.book}>
            <div className={styles.book__leftBase}>
              <span className={styles.book__pageNum}>EQUIPO PARA DIOS · BARRIO PICO DE ORO</span>
              <div>
                <div className={styles.book__time}>CRONOGRAMA</div>
                <h3 className={styles.book__itemTitle}>Una noche abierta para toda la familia</h3>
              </div>
              <span className={styles.book__status}>Entrada Libre</span>
            </div>

            {pages.map((item, idx) => {
              const isFlipped = idx < flippedCount;
              const zIndex = isFlipped ? idx + 1 : pages.length - idx;

              return (
                <div
                  key={idx}
                  className={`${styles.book__page} ${isFlipped ? styles['book__page--flipped'] : ''}`}
                  style={{ zIndex }}
                  onClick={() => (isFlipped ? prevPage() : nextPage())}
                >
                  <div className={`${styles.book__face} ${styles['book__face--front']}`}>
                    <span className={styles.book__pageNum}>
                      Página {idx + 1} de {pages.length}
                    </span>
                    <div>
                      <div className={styles.book__time}>{item.time}</div>
                      <h3 className={styles.book__itemTitle}>{item.title}</h3>
                    </div>
                    <span className={styles.book__status}>{item.status}</span>
                  </div>

                  <div className={`${styles.book__face} ${styles['book__face--back']}`}>
                    <span className={styles.book__pageNum}>Detalle · {item.time}</span>
                    <p className={styles.book__desc}>{item.description}</p>
                    <span className={styles.book__pageNum}>Equipo para Dios</span>
                  </div>
                </div>
              );
            })}
          </div>

          <div className={styles.book__controls}>
            <button
              type="button"
              className={styles.book__navBtn}
              onClick={prevPage}
              disabled={flippedCount === 0}
            >
              <ChevronLeft size={18} />
              <span>Hoja anterior</span>
            </button>
            <button
              type="button"
              className={styles.book__navBtn}
              onClick={nextPage}
              disabled={flippedCount === pages.length}
            >
              <span>Siguiente hoja</span>
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
