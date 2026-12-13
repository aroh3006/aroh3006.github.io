import React from 'react';

export function Tag({ children }: { children: string }) {
  return (
    <span style={{
      fontFamily: 'var(--font-mono)',
      fontSize: '0.62rem',
      letterSpacing: '0.1em',
      textTransform: 'uppercase',
      color: 'var(--accent)',
      border: '1px solid var(--border-subtle)',
      padding: '4px 10px',
      lineHeight: 1,
    }}>
      #{children}
    </span>
  );
}

export function Figure({ src, alt, caption }: { src: string; alt: string; caption?: string }) {
  return (
    <figure style={{ margin: '32px 0' }}>
      <div style={{ border: '1px solid var(--border-subtle)', padding: 20, overflowX: 'auto', background: 'var(--bg-secondary)' }}>
        <img src={src} alt={alt} loading="lazy" style={{ display: 'block', minWidth: 640, width: '100%', height: 'auto' }} />
      </div>
      {caption && (
        <figcaption style={{
          fontFamily: 'var(--font-mono)',
          fontSize: '0.7rem',
          color: 'var(--accent)',
          marginTop: 10,
          letterSpacing: '0.04em',
          lineHeight: 1.5,
        }}>
          {caption}
        </figcaption>
      )}
    </figure>
  );
}

export function SectionTitle({ children }: { children: string }) {
  return (
    <h2 style={{
      borderTop: '1px solid var(--border-subtle)',
      paddingTop: 48,
      marginTop: 64,
      marginBottom: 24,
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      fontSize: 'clamp(1.5rem, 3.4vw, 2.2rem)',
      letterSpacing: '-0.02em',
      textTransform: 'uppercase',
      color: 'var(--text-primary)',
      lineHeight: 1.1,
    }}>
      {children}
    </h2>
  );
}

export function SectionHeading({ children }: { children: string }) {
  return (
    <h3 style={{
      fontFamily: 'var(--font-display)',
      fontWeight: 700,
      fontSize: 'clamp(1rem, 1.6vw, 1.2rem)',
      letterSpacing: '-0.01em',
      textTransform: 'uppercase',
      color: 'var(--text-primary)',
      marginTop: 40,
      marginBottom: 16,
      lineHeight: 1.3,
    }}>
      {children}
    </h3>
  );
}

export function Paragraph({ children }: { children: React.ReactNode }) {
  return (
    <p style={{
      fontFamily: 'var(--font-body)',
      fontSize: '1.05rem',
      lineHeight: 1.8,
      color: 'var(--text-primary)',
      fontWeight: 400,
      marginBottom: 16,
    }}>
      {children}
    </p>
  );
}

export function Keywords({ children }: { children: string }) {
  return (
    <p className="label-mono" style={{ fontSize: '0.68rem', lineHeight: 1.7, margin: '8px 0 24px' }}>
      KEYWORDS: {children}
    </p>
  );
}

export function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div style={{ border: '1px solid var(--border-subtle)', padding: '20px 24px', background: 'var(--bg-secondary)' }}>
      <p style={{ fontFamily: 'var(--font-display)', fontWeight: 700, fontSize: '2rem', lineHeight: 1, marginBottom: 8, color: 'var(--text-primary)' }}>{value}</p>
      <p className="label-mono" style={{ fontSize: '0.62rem' }}>{label}</p>
    </div>
  );
}
