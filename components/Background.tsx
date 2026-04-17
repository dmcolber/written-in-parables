'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

const RITUAL_SYMBOLS = [
  // Rune-like shape
  "M20 5 L20 35 M20 20 L35 5 M20 20 L35 35",
  // Circle with cross
  "M20 20 m-15 0 a15 15 0 1 0 30 0 a15 15 0 1 0 -30 0 M20 5 L20 35 M5 20 L35 20",
  // Triangle with eye
  "M20 5 L35 35 L5 35 Z M15 25 a5 5 0 1 0 10 0 a5 5 0 1 0 -10 0",
  // Hexagram
  "M20 5 L33 30 L7 30 Z M20 35 L7 10 L33 10 Z",
];

const Background = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current) return;

    const symbols = containerRef.current.querySelectorAll('.ritual-symbol');
    
    symbols.forEach((symbol, i) => {
      // Initial random position in 3D-ish space
      const z = gsap.utils.random(-500, 500);
      const blur = Math.abs(z) / 100;
      
      gsap.set(symbol, {
        x: gsap.utils.random(0, window.innerWidth),
        y: gsap.utils.random(0, window.innerHeight),
        z: z,
        rotationX: gsap.utils.random(0, 360),
        rotationY: gsap.utils.random(0, 360),
        rotationZ: gsap.utils.random(0, 360),
        opacity: gsap.utils.mapRange(-500, 500, 0.05, 0.3, z),
        filter: `blur(${blur}px)`,
      });

      // Ambient floating and rotating
      gsap.to(symbol, {
        x: `+=${gsap.utils.random(-150, 150)}`,
        y: `+=${gsap.utils.random(-150, 150)}`,
        rotationX: `+=${gsap.utils.random(-90, 90)}`,
        rotationY: `+=${gsap.utils.random(-90, 90)}`,
        duration: gsap.utils.random(15, 30),
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    });

    // Parallax effect on scroll
    gsap.to(symbols, {
      scrollTrigger: {
        trigger: 'body',
        start: 'top top',
        end: 'bottom bottom',
        scrub: 1,
      },
      y: (i) => `-=${(i % 5 + 1) * 100}`,
      ease: 'none',
    });

    // Mouse parallax
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const xPos = (clientX / window.innerWidth) - 0.5;
      const yPos = (clientY / window.innerHeight) - 0.5;

      symbols.forEach((symbol, i) => {
        const depth = (i % 5) + 1;
        gsap.to(symbol, {
          xPercent: xPos * 20 * depth,
          yPercent: yPos * 20 * depth,
          duration: 2,
          ease: 'power2.out',
        });
      });
    };

    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <div 
      ref={containerRef}
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        width: '100%',
        height: '100%',
        pointerEvents: 'none',
        zIndex: -1,
        overflow: 'hidden',
        perspective: '1000px',
      }}
    >
      {[...Array(25)].map((_, i) => (
        <svg
          key={i}
          className="ritual-symbol"
          viewBox="0 0 40 40"
          style={{
            position: 'absolute',
            width: '60px',
            height: '60px',
            fill: 'none',
            stroke: 'var(--accent-gold)',
            strokeWidth: 1,
            strokeOpacity: 0.4,
          }}
        >
          <path d={RITUAL_SYMBOLS[i % RITUAL_SYMBOLS.length]} />
        </svg>
      ))}
      
      {/* Global Vignette */}
      <div style={{
        position: 'absolute',
        inset: 0,
        background: 'radial-gradient(circle at center, transparent 0%, rgba(0,0,0,0.4) 100%)',
        pointerEvents: 'none'
      }} />
    </div>
  );
};

export default Background;
