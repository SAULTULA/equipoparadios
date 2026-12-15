import styles from './MarqueeBanner.module.css';

const HERO_PHRASE = 'UNA NOCHE PARA VOLVER AL BARRIO Y CONTAR LO QUE DIOS HIZO';

const ITEMS = [
  'ABIERTA PARA TODO EL BARRIO',
  'BARRIO PICO DE ORO',
  'ALABANZA EN VIVO',
  'TESTIMONIOS REALES',
  'EQUIPO PARA DIOS',
  'PARA TODA LA FAMILIA',
];

function AnimatedPhrase({ text }) {
  return (
    <span>
      {text.split('').map((char, i) => (
        <span
          key={i}
          className={styles.marqueeHero__char}
          style={{ animationDelay: `${(i % 24) * 0.08}s` }}
        >
          {char === ' ' ? '\u00A0' : char}
        </span>
      ))}
    </span>
  );
}

export function TopHeroMarquee() {
  const repeatedHero = [HERO_PHRASE, HERO_PHRASE, HERO_PHRASE, HERO_PHRASE];

  return (
    <div className={styles.marqueeWrap} aria-hidden="true">
      <div className={styles.marqueeHero}>
        <div className={styles.marqueeHero__track}>
          {repeatedHero.map((text, idx) => (
            <span key={idx} className={styles.marqueeHero__item}>
              <AnimatedPhrase text={text} />
              <span className={styles.marqueeHero__star}>✦</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}

export function MarqueeBanner() {
  const repeated = [...ITEMS, ...ITEMS];

  return (
    <div className={styles.marqueeWrap} aria-hidden="true">
      <div className={styles.marquee}>
        <div className={styles.marquee__track}>
          {repeated.map((text, idx) => (
            <span key={idx} className={styles.marquee__item}>
              <span>{text}</span>
              <span>★</span>
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
