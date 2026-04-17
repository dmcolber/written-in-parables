'use client';

import React, { createContext, useContext, ReactNode } from 'react';

interface SectionContextValue {
  revealProgress: number;
}

const SectionContext = createContext<SectionContextValue | null>(null);

function useSection() {
  const context = useContext(SectionContext);
  if (!context) {
    throw new Error('Section subcomponents must be used within a Section.Frame');
  }
  return context;
}

interface SectionFrameProps {
  children: ReactNode;
  style?: React.CSSProperties;
  className?: string;
  id?: string;
}

const SectionFrame = ({ children, style, className, id }: SectionFrameProps) => {
  return (
    <SectionContext.Provider value={{ revealProgress: 0 }}>
      <section 
        id={id}
        className={className}
        style={{
          position: 'relative',
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '10rem 1rem',
          ...style
        }}
      >
        {children}
      </section>
    </SectionContext.Provider>
  );
};

interface SectionHeaderProps {
  children: ReactNode;
  style?: React.CSSProperties;
}

const SectionHeader = ({ children, style }: SectionHeaderProps) => {
  return (
    <div style={{ textAlign: 'center', marginBottom: '4rem', ...style }}>
      <h2 className="reveal-line" style={{ 
        fontSize: '2.5rem', 
        marginBottom: '1rem',
        fontFamily: 'var(--font-heading)',
        color: 'var(--accent-gold)',
        letterSpacing: '0.1em'
      }}>
        {children}
      </h2>
      <div style={{
        marginTop: '2rem',
        margin: '0 auto',
        width: '1px',
        height: '60px',
        background: 'linear-gradient(to bottom, var(--accent-gold), transparent)',
        opacity: 0.5
      }} />
    </div>
  );
};

interface SectionContentProps {
  children: ReactNode;
  style?: React.CSSProperties;
}

const SectionContent = ({ children, style }: SectionContentProps) => {
  return (
    <div style={{ 
      maxWidth: '800px', 
      width: '100%', 
      textAlign: 'center', 
      display: 'flex', 
      flexDirection: 'column', 
      gap: '2rem',
      ...style 
    }}>
      {children}
    </div>
  );
};

interface SectionFooterProps {
  children: ReactNode;
  style?: React.CSSProperties;
}

const SectionFooter = ({ children, style }: SectionFooterProps) => {
  return (
    <div style={{ marginTop: '4rem', display: 'flex', justifyContent: 'center', ...style }}>
      {children}
    </div>
  );
};

/**
 * Section Component System
 * Follows React Composition Patterns for narrative layouts.
 */
export const Section = {
  Frame: SectionFrame,
  Header: SectionHeader,
  Content: SectionContent,
  Footer: SectionFooter,
};
