import { HeroTicket } from './components/HeroTicket';
import { MarqueeBanner, TopHeroMarquee } from './components/MarqueeBanner';
import { LineupSection } from './components/LineupSection';
import { VideoShowcase } from './components/VideoShowcase';
import { ScheduleSection } from './components/ScheduleSection';
import { EVENT_CONFIG } from './data/eventConfig';

export default function App() {
  return (
    <>
      <main>
        <MarqueeBanner />
        <HeroTicket />
        <TopHeroMarquee />
        <LineupSection />
        <VideoShowcase />
        <ScheduleSection />
      </main>
      <footer
        style={{
          padding: '2.5rem 1.25rem',
          borderTop: '1px solid rgba(255,255,255,0.08)',
          textAlign: 'center',
        }}
      >
        <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
          <strong style={{ fontFamily: 'var(--font-display)', letterSpacing: '0.04em' }}>
            {EVENT_CONFIG.brandName}
          </strong>
          <p style={{ fontSize: '0.8rem', color: 'var(--color-text-muted)', marginTop: '0.5rem' }}>
            Norberto Aquino · Emanuel Aquino · Nicolás Cáceres · Marcelo Verón · Emilio Enriquez ·
            Luis Peres · Saúl Tula
          </p>
          <div
            style={{
              marginTop: '1.25rem',
              paddingTop: '1rem',
              borderTop: '1px solid rgba(255,255,255,0.06)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.6rem',
              flexWrap: 'wrap',
              fontSize: '0.78rem',
              color: 'var(--color-text-secondary)',
            }}
          >
            <a
              href="https://ksmservicios.com.ar"
              target="_blank"
              rel="noopener noreferrer"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.45rem',
                fontWeight: 700,
                color: 'var(--color-accent-gold)',
              }}
            >
              <img
                src="/images/ksm.png"
                alt="KSM Servicios"
                style={{ height: '26px', width: 'auto', objectFit: 'contain' }}
              />
              <span>ksmservicios.com.ar</span>
            </a>
            <span>· © {new Date().getFullYear()} Todos los derechos reservados.</span>
          </div>
        </div>
      </footer>
    </>
  );
}
