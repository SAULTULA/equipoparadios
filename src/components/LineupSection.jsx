import { useEffect, useState } from 'react';
import { EVENT_CONFIG } from '../data/eventConfig';
import styles from './LineupSection.module.css';

const STORY_IMAGES = [
  '/images/CAMBIO.webp',
  '/images/equipo.jpg',
  '/images/norber.jpeg',
  '/images/ema.jpeg',
  '/images/nico.jpeg',
  '/images/marce.jpeg',
  '/images/emi.jpeg',
  '/images/luis.jpeg',
  '/images/saul.jpeg',
];

function getInitials(name) {
  return name
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase();
}

export function LineupSection() {
  const pasarela = [...STORY_IMAGES, ...STORY_IMAGES];

  return (
    <section id="integrantes" className={styles.lineup}>
      <div className={styles.lineup__container}>
        <div className={styles.lineup__header}>
          <span className={styles.lineup__eyebrow}>Line-up · Los 7 Integrantes</span>
          <h2 className={styles.lineup__title}>De amigos del barrio a equipo para Dios</h2>
          <p className={styles.lineup__subtitle}>
            Cada uno con su familia, su historia y sus vivencias, pero unidos por un mismo propósito:
            compartir lo que Dios hizo en nuestras vidas.
          </p>
        </div>

        <div className={styles.lineup__split}>
          <div className={styles.lineup__story}>
            <div className={styles.lineup__storyMedia}>
              <div className={styles.lineup__pasarelaTrack}>
                {pasarela.map((src, idx) => (
                  <img
                    key={idx}
                    src={src}
                    alt={`Equipo para Dios ${idx + 1}`}
                    className={styles.lineup__pasarelaImg}
                  />
                ))}
              </div>
            </div>
            <div className={styles.lineup__storyBody}>
              <span className={styles.lineup__eyebrow}>Nuestra Historia</span>
              <h3 className={styles.lineup__storyTitle}>
                Nace del sentir general de este grupo de amigos
              </h3>
              <p className={styles.lineup__storyText}>
                Todo arrancó recordando nuestra niñez y juventud. Aunque algunos hoy vivimos lejos del
                barrio, Dios volvió a unir los hilos para que nos juntemos a adorar en la calle,
                compartir Su palabra y abrazar a nuestra gente.
              </p>
              <p className={styles.lineup__storyText}>
                <strong>Los 7:</strong> Norberto Aquino · Emanuel Aquino · Nicolás Cáceres · Marcelo
                Verón · Emilio Enriquez · Luis Peres · Saúl Tula.
              </p>
            </div>
          </div>

          <div className={styles.lineup__marqueeCol}>
            <div className={styles.lineup__marqueeTrack}>
              {[...EVENT_CONFIG.members, ...EVENT_CONFIG.members].map((member, idx) => (
                <article key={`${member.id}-${idx}`} className={styles.lineup__card}>
                  <div className={styles.lineup__cardTop}>
                    <img
                      src={member.photo}
                      alt={member.name}
                      className={styles.lineup__avatarImg}
                    />
                    <span className={styles.lineup__roleBadge}>{member.role}</span>
                  </div>
                  <h3 className={styles.lineup__name}>{member.name}</h3>
                  <p className={styles.lineup__bio}>{member.bio}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
