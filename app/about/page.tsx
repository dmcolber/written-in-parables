import Background from '@/components/Background';

export default function AboutPage() {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '100px 2rem' }}>
      <Background />
      
      <div style={{
        maxWidth: '900px',
        width: '100%',
        display: 'grid',
        gridTemplateColumns: '1fr 1.5fr',
        gap: '4rem',
        alignItems: 'start'
      }}>
        <div style={{ position: 'relative' }}>
          {/* Portrait Placeholder */}
          <div className="stone-pedestal" style={{
            width: '100%',
            aspectRatio: '3/4',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            border: '1px solid rgba(212, 175, 55, 0.2)'
          }}>
             <svg viewBox="0 0 100 100" style={{ width: '50%', opacity: 0.2, fill: 'var(--accent-gold)' }}>
               <path d="M50 20 C35 20 25 30 25 45 C25 60 35 70 50 70 C65 70 75 60 75 45 C75 30 65 20 50 20 Z M50 75 C30 75 10 85 10 95 L90 95 C90 85 70 75 50 75 Z" />
             </svg>
          </div>
          <div style={{
            position: 'absolute',
            top: '-10px',
            right: '-10px',
            width: '40px',
            height: '40px',
            borderTop: '2px solid var(--accent-gold)',
            borderRight: '2px solid var(--accent-gold)'
          }} />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <h2 style={{ fontSize: '3rem', color: 'var(--accent-gold)' }}>D.C. BURTON</h2>
          <div style={{ width: '50px', height: '1px', background: 'var(--accent-gold)' }} />
          
          <p style={{ fontSize: '1.2rem', lineHeight: '1.8', opacity: 0.9 }}>
            D.C. Burton is a weaver of modern parables and an explorer of unwritten pantheons. 
            Drawing inspiration from the intersections of ancient ceremony and contemporary shadow, 
            their work seeks to reveal the sacred geometry hidden within the mundane.
          </p>
          
          <p style={{ fontSize: '1.1rem', lineHeight: '1.8', opacity: 0.7 }}>
            Based in the silence between stories, Burton crafts graphic narratives that act as 
            rituals for the digital age, inviting readers to step through the gate and discover 
            what lies behind the seal.
          </p>

          <div style={{ marginTop: '2rem' }}>
            <h4 style={{ fontSize: '0.8rem', letterSpacing: '0.3em', marginBottom: '1.5rem', opacity: 0.5 }}>COORDINATES</h4>
            <div style={{ display: 'flex', gap: '2rem' }}>
              <a href="#" style={{ fontSize: '0.9rem', letterSpacing: '0.1em' }}>JOURNAL</a>
              <a href="#" style={{ fontSize: '0.9rem', letterSpacing: '0.1em' }}>ARCHIVE</a>
              <a href="#" style={{ fontSize: '0.9rem', letterSpacing: '0.1em' }}>ECHOES</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
