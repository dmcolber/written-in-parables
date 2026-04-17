'use client';

import { useState, useRef } from 'react';
import gsap from 'gsap';
import Background from '@/components/Background';

export default function PortalPage() {
  const [password, setPassword] = useState('');
  const portalRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (password === 'ritual') {
      // Success - transition
      gsap.to(portalRef.current, {
        scale: 2,
        opacity: 0,
        filter: 'blur(20px)',
        duration: 1.5,
        onComplete: () => {
          alert('Gate unlocked. Redirecting...');
          // In a real app, redirect here
        }
      });
    } else {
      // Failure - shake and flash
      const tl = gsap.timeline();
      tl.to(portalRef.current, { x: 10, duration: 0.1, repeat: 5, yoyo: true })
        .to(portalRef.current, { x: 0, duration: 0.1 })
        .to('.glyph-flash', { opacity: 1, duration: 0.1, stagger: 0.05, repeat: 1, yoyo: true }, 0);
      
      setPassword('');
    }
  };

  return (
    <div style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <Background />
      
      <div ref={portalRef} style={{ textAlign: 'center', position: 'relative' }}>
        {/* Abstract Seal SVG */}
        <div style={{ position: 'relative', width: '400px', height: '400px', margin: '0 auto 4rem' }}>
          <svg viewBox="0 0 200 200" style={{ width: '100%', height: '100%', fill: 'none', stroke: 'var(--accent-gold)', strokeWidth: '0.5', opacity: 0.5 }}>
            <circle cx="100" cy="100" r="90" />
            <circle cx="100" cy="100" r="70" />
            <path d="M100 10 L190 100 L100 190 L10 100 Z" />
            <rect x="50" y="50" width="100" height="100" transform="rotate(45 100 100)" />
          </svg>
          
          {/* Glyph Flashes (hidden by default) */}
          <div className="glyph-flash" style={{ position: 'absolute', top: '10%', left: '50%', color: 'white', opacity: 0, fontSize: '2rem' }}>ᛗ</div>
          <div className="glyph-flash" style={{ position: 'absolute', top: '50%', left: '10%', color: 'white', opacity: 0, fontSize: '2rem' }}>ᚦ</div>
          <div className="glyph-flash" style={{ position: 'absolute', top: '50%', left: '80%', color: 'white', opacity: 0, fontSize: '2rem' }}>ᚨ</div>
          <div className="glyph-flash" style={{ position: 'absolute', top: '80%', left: '50%', color: 'white', opacity: 0, fontSize: '2rem' }}>ᚱ</div>
        </div>

        <h2 style={{ fontSize: '1.5rem', marginBottom: '2rem', letterSpacing: '0.3em' }}>ACCESS PROTOCOL</h2>
        
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2rem' }}>
          <input 
            ref={inputRef}
            type="password" 
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="ENTER CIPHER"
            style={{
              background: 'transparent',
              border: 'none',
              borderBottom: '1px solid rgba(212, 175, 55, 0.3)',
              color: 'var(--accent-gold)',
              padding: '1rem',
              width: '300px',
              textAlign: 'center',
              fontFamily: 'var(--font-heading)',
              letterSpacing: '0.2em',
              outline: 'none',
              fontSize: '1rem'
            }}
          />
          <button type="submit" className="stone-pedestal" style={{
            padding: '1rem 3rem',
            background: 'transparent',
            border: '1px solid var(--accent-gold)',
            color: 'var(--accent-gold)',
            fontFamily: 'var(--font-heading)',
            letterSpacing: '0.2em',
            cursor: 'pointer'
          }}>
            UNLOCK GATE
          </button>
        </form>
      </div>
    </div>
  );
}
