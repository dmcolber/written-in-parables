'use client';

import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  href?: string;
  style?: React.CSSProperties;
  className?: string;
}

const PedestalButton = ({ children, onClick, href, style, className }: ButtonProps) => {
  const content = (
    <div 
      className={`stone-pedestal ${className || ''}`}
      style={{
        padding: '1.2rem 2.5rem',
        border: '1px solid var(--accent-gold)',
        color: 'var(--accent-gold)',
        fontFamily: 'var(--font-heading)',
        letterSpacing: '0.2em',
        fontSize: '0.9rem',
        cursor: 'pointer',
        display: 'inline-block',
        textAlign: 'center',
        ...style
      }}
    >
      {children}
    </div>
  );

  if (href) {
    return <a href={href}>{content}</a>;
  }

  return (
    <button onClick={onClick} style={{ background: 'transparent', border: 'none', padding: 0 }}>
      {content}
    </button>
  );
};

export default PedestalButton;
