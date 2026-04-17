'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import Background from '@/components/Background';
import { Section } from '@/components/Section';
import PedestalButton from '@/components/Button';

export default function BookPage() {
  const containerRef = useRef<HTMLDivElement>(null);
  const bookRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Cinematic entrance
      gsap.from('.book-display', {
        opacity: 0,
        y: 100,
        rotationX: -20,
        duration: 2,
        ease: 'power3.out'
      });

      // Ambient pulse for the gold seal
      gsap.to('.gold-seal', {
        scale: 1.1,
        opacity: 0.8,
        duration: 2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut'
      });

      // Hover interaction for the book
      if (bookRef.current) {
        bookRef.current.addEventListener('mousemove', (e) => {
          const rect = bookRef.current!.getBoundingClientRect();
          const x = (e.clientX - rect.left) / rect.width - 0.5;
          const y = (e.clientY - rect.top) / rect.height - 0.5;

          gsap.to(bookRef.current, {
            rotationY: x * 30,
            rotationX: -y * 30,
            duration: 0.5,
            ease: 'power2.out'
          });
        });

        bookRef.current.addEventListener('mouseleave', () => {
          gsap.to(bookRef.current, {
            rotationY: 0,
            rotationX: 0,
            duration: 1,
            ease: 'elastic.out(1, 0.3)'
          });
        });
      }

      // Unfolding text reveal
      gsap.from('.reveal-text p', {
        scrollTrigger: {
          trigger: '.reveal-text',
          start: 'top 80%',
        },
        opacity: 0,
        y: 20,
        stagger: 0.3,
        duration: 1,
        ease: 'power2.out'
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} style={{ minHeight: '100vh', padding: '120px 0' }}>
      <Background />
      
      <Section.Frame className="book-display" style={{ perspective: '1200px' }}>
        <div 
          ref={bookRef}
          style={{
            width: '350px',
            height: '500px',
            background: 'linear-gradient(135deg, #1a1a1a 0%, #0d0d0d 100%)',
            border: '2px solid var(--accent-gold)',
            boxShadow: '0 50px 100px rgba(0,0,0,0.8)',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            padding: '3rem',
            textAlign: 'center',
            position: 'relative',
            cursor: 'pointer',
            transformStyle: 'preserve-3d',
            marginBottom: '4rem'
          }}
        >
          {/* Decorative Inner Border */}
          <div style={{
            position: 'absolute',
            inset: '20px',
            border: '1px solid rgba(212, 175, 55, 0.1)',
            pointerEvents: 'none'
          }} />
          
          <h3 style={{ 
            fontSize: '2rem', 
            marginBottom: '2rem', 
            color: 'var(--accent-gold)',
            transform: 'translateZ(50px)' 
          }}>
            WRITTEN IN PARABLES
          </h3>
          
          <div className="gold-seal" style={{ 
            width: '80px', 
            height: '80px', 
            border: '1px solid var(--accent-gold)',
            transform: 'rotate(45deg) translateZ(30px)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            marginBottom: '3rem'
          }}>
            <div style={{ width: '50px', height: '50px', border: '1px solid var(--accent-gold)', opacity: 0.5 }} />
          </div>
          
          <p style={{ 
            fontFamily: 'var(--font-heading)', 
            letterSpacing: '0.3em', 
            fontSize: '0.8rem', 
            opacity: 0.7,
            transform: 'translateZ(40px)'
          }}>
            VOLUME I: THE SILENT RITUAL
          </p>
        </div>

        <Section.Content className="reveal-text">
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>THE CHRONICLES OF AETHERA</h2>
          <p style={{ fontSize: '1.1rem', lineHeight: '2', opacity: 0.8 }}>
            A masterpiece of narrative art, exploring the forgotten realms and the eternal battle between light and arcane darkness. 
          </p>
          <p style={{ fontSize: '1.1rem', lineHeight: '2', opacity: 0.8 }}>
            This volume contains 360 pages of exquisite ritualistic artwork and profound storytelling that challenges the boundaries of perception.
          </p>
        </Section.Content>

        <Section.Footer>
          <PedestalButton>
            ACQUIRE THE SAGA — $45
          </PedestalButton>
        </Section.Footer>
      </Section.Frame>
    </div>
  );
}
