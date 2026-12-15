import { useEffect, useRef, useState } from 'react';
import { Pause, Play, Radio, SkipBack, SkipForward } from 'lucide-react';
import styles from './FloatingPlayer.module.css';

const PLAYLIST = [
  { title: 'Siete Amigos', src: '/Siete Amigos.mp3', isRadio: false },
  { title: 'Siete Amigos (Latin)', src: '/Siete amigos latin.mp3', isRadio: false },
  { title: 'Siete Amigos (Rock)', src: '/Siete amigos rock.mp3', isRadio: false },
  { title: 'Radio en Vivo', src: 'https://stream.zeno.fm/mfer4shs398uv', isRadio: true },
];

export function FloatingPlayer() {
  const audioRef = useRef(null);
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  const current = PLAYLIST[index];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.src = current.src;
    audio
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  }, [index, current.src]);

  useEffect(() => {
    const unlock = () => {
      const audio = audioRef.current;
      if (audio && audio.paused) {
        audio
          .play()
          .then(() => {
            setIsPlaying(true);
            window.removeEventListener('pointerdown', unlock);
            window.removeEventListener('keydown', unlock);
            window.removeEventListener('touchstart', unlock);
          })
          .catch(() => {});
      }
    };
    window.addEventListener('pointerdown', unlock);
    window.addEventListener('keydown', unlock);
    window.addEventListener('touchstart', unlock);
    return () => {
      window.removeEventListener('pointerdown', unlock);
      window.removeEventListener('keydown', unlock);
      window.removeEventListener('touchstart', unlock);
    };
  }, []);

  const togglePlay = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (audio.paused) {
      audio.play().then(() => setIsPlaying(true)).catch(() => {});
    } else {
      audio.pause();
      setIsPlaying(false);
    }
  };

  const handlePrev = () => {
    setIndex((prev) => (prev - 1 + PLAYLIST.length) % PLAYLIST.length);
  };

  const handleNext = () => {
    setIndex((prev) => (prev + 1) % PLAYLIST.length);
  };

  const goToRadio = () => {
    setIndex(PLAYLIST.length - 1);
  };

  return (
    <div className={styles.player}>
      <audio ref={audioRef} autoPlay onEnded={handleNext} preload="auto" />
      <div className={styles.player__top}>
        <div className={styles.player__info}>
          <span className={styles.player__label}>
            {current.isRadio ? '● En Vivo' : isPlaying ? `Tema ${index + 1} de 3` : '▶ Tocá Play para escuchar'}
          </span>
          <span className={styles.player__title}>{current.title}</span>
        </div>

        <div className={styles.player__controls}>
          <button
            type="button"
            className={styles.player__btn}
            onClick={handlePrev}
            aria-label="Anterior"
          >
            <SkipBack size={15} />
          </button>

          <button
            type="button"
            className={`${styles.player__btn} ${styles['player__btn--primary']}`}
            onClick={togglePlay}
            aria-label={isPlaying ? 'Pausar' : 'Reproducir'}
          >
            {isPlaying ? <Pause size={15} /> : <Play size={15} />}
          </button>

          <button
            type="button"
            className={styles.player__btn}
            onClick={handleNext}
            aria-label="Siguiente"
          >
            <SkipForward size={15} />
          </button>

          <button
            type="button"
            className={`${styles.player__radioBtn} ${
              current.isRadio ? styles['player__radioBtn--active'] : ''
            }`}
            onClick={goToRadio}
          >
            <Radio size={13} />
            <span>Radio</span>
          </button>
        </div>
      </div>
    </div>
  );
}
