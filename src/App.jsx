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
        </div>
      </footer>
    </>
  );
}
