import { useState } from 'react';
import { Film, Play, X } from 'lucide-react';
import { EVENT_CONFIG } from '../data/eventConfig';
import styles from './VideoShowcase.module.css';

export function VideoShowcase() {
  const [activeVideo, setActiveVideo] = useState(null);

  return (
    <section id="videos" className={styles.videos}>
      <div className={styles.videos__container}>
        <div className={styles.videos__header}>
          <span className={styles.videos__eyebrow}>Multimedia &amp; Adelantos</span>
          <h2 className={styles.videos__title}>Videos del Equipo</h2>
          <p className={styles.videos__subtitle}>
            Ensayos, invitaciones y testimonios en video para que vayas palpitando lo que vamos a
            vivir juntos.
          </p>
        </div>

        <div className={styles.videos__grid}>
          {EVENT_CONFIG.videos.map((video) => (
            <button
              key={video.id}
              type="button"
              className={styles.videos__card}
              onClick={() => setActiveVideo(video)}
            >
              <div className={styles.videos__thumbWrap}>
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className={styles.videos__thumb}
                />
                <span className={styles.videos__playBtn}>
                  <Play size={24} fill="currentColor" />
                </span>
                <span className={styles.videos__duration}>{video.duration}</span>
              </div>

              <div className={styles.videos__body}>
                <span className={styles.videos__category}>{video.category}</span>
                <h3 className={styles.videos__cardTitle}>{video.title}</h3>
                <p className={styles.videos__cardDesc}>{video.description}</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeVideo && (
        <div
          className={styles.videos__modalBackdrop}
          role="dialog"
          aria-modal="true"
          onClick={() => setActiveVideo(null)}
        >
          <div className={styles.videos__modalBox} onClick={(e) => e.stopPropagation()}>
            <div className={styles.videos__modalTop}>
              <span className={styles.videos__modalTitle}>{activeVideo.title}</span>
              <button
                type="button"
                className={styles.videos__modalClose}
                onClick={() => setActiveVideo(null)}
                aria-label="Cerrar video"
              >
                <X size={18} />
              </button>
            </div>
            <div className={styles.videos__modalContent}>
              {activeVideo.videoUrl ? (
                <iframe
                  src={activeVideo.videoUrl}
                  title={activeVideo.title}
                  className={styles.videos__iframe}
                  allowFullScreen
                />
              ) : (
                <>
                  <Film size={40} color="#f59e0b" />
                  <p>
                    <strong>Video en preparación</strong>
                  </p>
                  <p style={{ color: '#94a3b8', fontSize: '0.9rem', maxWidth: '42ch' }}>
                    Cuando graben este video, solo pegá el link en{' '}
                    <code>src/data/eventConfig.js</code> y se reproducirá acá mismo.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
