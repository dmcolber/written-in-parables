'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Background from '@/components/Background';
import { Section } from '@/components/Section';
import PedestalButton from '@/components/Button';

gsap.registerPlugin(ScrollTrigger);

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero reveal with weighted animation
      gsap.from('.hero-title', {
        opacity: 0,
        y: 100,
        scale: 0.9,
        duration: 2.5,
        ease: 'power4.out',
      });

      gsap.from('.hero-subtitle', {
        opacity: 0,
        y: 30,
        duration: 2,
        delay: 0.8,
        ease: 'power3.out',
      });

      gsap.from('.hero-divider', {
        scaleY: 0,
        opacity: 0,
        duration: 1.5,
        delay: 1.5,
        transformOrigin: 'top',
        ease: 'power2.inOut',
      });

      // Staggered reveal for section content
      const sections = document.querySelectorAll('.narrative-section');
      sections.forEach((section) => {
        const elements = section.querySelectorAll('.reveal-element');
        gsap.from(elements, {
          scrollTrigger: {
            trigger: section,
            start: 'top 70%',
            end: 'top 30%',
            toggleActions: 'play none none reverse',
          },
          opacity: 0,
          y: 40,
          duration: 1.2,
          stagger: 0.3,
          ease: 'power2.out',
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef} style={{ background: 'var(--background)' }}>
      <Background />
      
      {/* Hero Section */}
      <section style={{
        height: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        textAlign: 'center',
        padding: '0 1rem'
      }}>
        <h1 className="hero-title" style={{ fontSize: 'clamp(3rem, 10vw, 5rem)', marginBottom: '1rem' }}>
          Written in Parables
        </h1>
        <p className="hero-subtitle" style={{ 
          fontFamily: 'var(--font-heading)', 
          letterSpacing: '0.6em', 
          fontSize: '1.2rem',
          color: 'var(--accent-gold)',
          opacity: 0.8,
          textTransform: 'uppercase'
        }}>
          D.C. BURTON
        </p>
        <div className="hero-divider" style={{
          marginTop: '4rem',
          width: '1px',
          height: '120px',
          background: 'linear-gradient(to bottom, var(--accent-gold), transparent)'
        }} />
      </section>

      {/* Mythology Section */}
      <Section.Frame className="narrative-section">
        <Section.Header className="reveal-element">
          Original Invented Mythology
        </Section.Header>
        <Section.Content className="reveal-element">
          <p style={{ fontSize: '1.25rem', lineHeight: '2', opacity: 0.9, fontStyle: 'italic' }}>
            "Where ancient ceremonies meet modern shadows. Every tale is a ritual, every page a sacred seal."
          </p>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.8', opacity: 0.7 }}>
            Discover the unwritten pantheons that reside within the silence of stone and the shimmer of gold. 
            The Saga of Aethera unfolds across the threshold of the known world and the arcane void.
          </p>
        </Section.Content>
        <Section.Footer className="reveal-element">
          <PedestalButton href="/book">
            EXPLORE THE SAGA
          </PedestalButton>
        </Section.Footer>
      </Section.Frame>

      {/* Portal Section */}
      <Section.Frame className="narrative-section" style={{ minHeight: '60vh' }}>
        <Section.Header className="reveal-element">
          The Visual Portal
        </Section.Header>
        <Section.Content className="reveal-element">
          <p style={{ opacity: 0.8 }}>
            An interactive narrative experience. Step into the ritual.
          </p>
        </Section.Content>
        <Section.Footer className="reveal-element">
          <PedestalButton href="/portal">
            ENTER THE PORTAL
          </PedestalButton>
        </Section.Footer>
      </Section.Frame>
    </div>
  );
}
