"use client";

import React from 'react';

// Millimeter architectural grid
const BlueprintGrid = () => (
  <div style={{
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    zIndex: 1,
    opacity: 0.05,
    pointerEvents: 'none',
    backgroundImage: `
      linear-gradient(rgba(255, 255, 255, 0.6) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255, 255, 255, 0.6) 1px, transparent 1px)
    `,
    backgroundSize: '40px 40px'
  }}>
    <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(circle at center, transparent 20%, #020202 100%)' }} />
  </div>
);

// Massive structural watermark
const Watermark = () => (
  <div style={{
    position: 'absolute',
    top: '35%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    fontSize: 'clamp(20rem, 35vw, 45rem)',
    fontWeight: 900,
    fontFamily: 'Arial, sans-serif',
    color: 'transparent',
    WebkitTextStroke: '1px rgba(255,255,255,0.03)',
    zIndex: 2,
    pointerEvents: 'none',
    userSelect: 'none',
    letterSpacing: '-0.05em'
  }}>
    SC
  </div>
);

// Complex geometric "data ring"
const TechRing = () => (
  <div style={{
    position: 'absolute',
    top: '40%',
    left: '50%',
    transform: 'translate(-50%, -50%)',
    width: 'min(50vw, 700px)',
    height: 'min(50vw, 700px)',
    borderRadius: '50%',
    border: '1px solid rgba(217, 235, 250, 0.08)',
    zIndex: 4,
    pointerEvents: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  }}>
    <div style={{ width: '85%', height: '85%', borderRadius: '50%', border: '1px dashed rgba(217, 235, 250, 0.05)' }} />
    <div style={{ position: 'absolute', width: '60%', height: '60%', borderRadius: '50%', border: '2px dotted rgba(217, 235, 250, 0.04)' }} />
    <div style={{ position: 'absolute', width: '120%', height: '1px', background: 'linear-gradient(90deg, transparent, rgba(217, 235, 250, 0.1), transparent)' }} />
    <div style={{ position: 'absolute', height: '120%', width: '1px', background: 'linear-gradient(180deg, transparent, rgba(217, 235, 250, 0.1), transparent)' }} />
  </div>
);

// Static light beams cutting through space
const LightBeams = () => (
  <>
    <div style={{ position: 'absolute', top: '15%', left: '-20%', width: '150%', height: '1px', background: 'linear-gradient(90deg, transparent, rgba(0, 242, 254, 0.2), transparent)', transform: 'rotate(25deg)', zIndex: 3, pointerEvents: 'none' }} />
    <div style={{ position: 'absolute', top: '65%', left: '-20%', width: '150%', height: '1px', background: 'linear-gradient(90deg, transparent, rgba(79, 172, 254, 0.15), transparent)', transform: 'rotate(-15deg)', zIndex: 3, pointerEvents: 'none' }} />
  </>
);

// Cinematic grain
const GrainOverlay = () => (
  <div style={{
    position: 'absolute',
    top: 0, left: 0, right: 0, bottom: 0,
    zIndex: 30,
    opacity: 0.06,
    pointerEvents: 'none',
    mixBlendMode: 'overlay',
    backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
  }} />
);

// Corner brackets
const Crosshairs = () => (
  <>
    <div style={{ position: 'absolute', top: '3rem', left: '3rem', width: '20px', height: '20px', borderTop: '2px solid rgba(255,255,255,0.2)', borderLeft: '2px solid rgba(255,255,255,0.2)', zIndex: 20 }} />
    <div style={{ position: 'absolute', top: '3rem', right: '3rem', width: '20px', height: '20px', borderTop: '2px solid rgba(255,255,255,0.2)', borderRight: '2px solid rgba(255,255,255,0.2)', zIndex: 20 }} />
    <div style={{ position: 'absolute', bottom: '3rem', left: '3rem', width: '20px', height: '20px', borderBottom: '2px solid rgba(255,255,255,0.2)', borderLeft: '2px solid rgba(255,255,255,0.2)', zIndex: 20 }} />
    <div style={{ position: 'absolute', bottom: '3rem', right: '3rem', width: '20px', height: '20px', borderBottom: '2px solid rgba(255,255,255,0.2)', borderRight: '2px solid rgba(255,255,255,0.2)', zIndex: 20 }} />
  </>
);



export const Component = () => {
  const [windowWidth, setWindowWidth] = React.useState(1200);

  React.useEffect(() => {
    if (typeof window === 'undefined') return;
    setWindowWidth(window.innerWidth);
    const handleResize = () => setWindowWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const isMobile = windowWidth < 968;

  return (
    <div
      style={{
        width: '100%',
        height: '100vh',
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: '#020202',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <BlueprintGrid />
      <Watermark />
      <LightBeams />
      <TechRing />
      <GrainOverlay />
      <Crosshairs />

      {/* Volumetric Studio Glow */}
      <div style={{
        position: 'absolute',
        top: '40%', left: '50%', transform: 'translate(-50%, -50%)',
        width: isMobile ? '90vw' : '55vw', height: isMobile ? '90vw' : '55vw',
        background: 'radial-gradient(circle, rgba(0, 242, 254, 0.08) 0%, rgba(79, 172, 254, 0.03) 40%, transparent 70%)',
        zIndex: 5, pointerEvents: 'none', filter: 'blur(60px)',
      }} />

      {/* Profile Image Container */}
      <div
        style={{
          position: 'absolute',
          bottom: isMobile ? 120 : 110,
          width: '100%',
          maxWidth: isMobile ? '380px' : '900px',
          height: isMobile ? '55vh' : '95vh',
          zIndex: 10,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-end',
          maskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)',
          WebkitMaskImage: 'linear-gradient(to bottom, black 70%, transparent 100%)',
          opacity: isMobile ? 0.32 : 1,
          transition: 'all 0.5s ease',
        }}
      >
        <div style={{ width: '100%', height: '100%' }}>
          <img
            src="/profile.png"
            alt="Shahin"
            style={{
              width: '100%', height: '100%',
              objectFit: 'contain', objectPosition: 'bottom center',
              pointerEvents: 'none',
              filter: 'drop-shadow(0 -10px 50px rgba(0,0,0,0.5))',
            }}
          />
        </div>
      </div>

      {/* Left/Right Glass Panels or Integrated Mobile Card */}
      {isMobile ? (
        /* Integrated Responsive Glass Card for Mobile/Tablet */
        <div style={{
          position: 'absolute',
          top: '40%',
          transform: 'translateY(-50%)',
          zIndex: 20,
          width: 'min(90vw, 480px)',
          background: 'linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.015) 100%)',
          backdropFilter: 'blur(16px)',
          WebkitBackdropFilter: 'blur(16px)',
          border: '1px solid rgba(255,255,255,0.06)',
          borderRadius: '24px',
          padding: '2rem 1.8rem',
          boxShadow: '0 25px 50px rgba(0,0,0,0.65), inset 0 1px 0 rgba(255,255,255,0.1)',
          display: 'flex',
          flexDirection: 'column',
          gap: '1.2rem',
        }}>
          {/* Available for Work indicator */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
            <div style={{ position: 'relative', width: '8px', height: '8px' }}>
              <div style={{ position: 'absolute', width: '100%', height: '100%', borderRadius: '50%', backgroundColor: '#00f2fe', boxShadow: '0 0 15px #00f2fe' }} />
            </div>
            <span style={{ color: '#00f2fe', fontSize: '0.7rem', letterSpacing: '0.12em', textTransform: 'uppercase', fontWeight: 700 }}>Available for Work</span>
          </div>

          <h2 style={{ color: '#ffffff', fontSize: '1.8rem', fontWeight: 800, margin: 0, lineHeight: 1.25, letterSpacing: '-0.02em' }}>
            Hello, I'm <br /> Shahin Chowdhury.
          </h2>

          <p style={{ color: '#cbd5e1', fontSize: '0.85rem', lineHeight: 1.6, fontWeight: 400, margin: 0 }}>
            I bridge the gap between complex AI data domains and scalable software engineering.
          </p>

          {/* Core Focus tags layout */}
          <div style={{
            marginTop: '0.4rem',
            paddingTop: '1rem',
            borderTop: '1px solid rgba(255,255,255,0.08)',
            display: 'flex',
            flexWrap: 'wrap',
            gap: '0.5rem',
          }}>
            {['AI & Data Operations', 'Full-Stack Web Dev', 'Algorithmic Logic', 'System Architecture'].map((item, i) => (
              <span key={i} style={{
                fontSize: '0.62rem',
                fontWeight: 700,
                padding: '0.35rem 0.75rem',
                borderRadius: '8px',
                background: 'rgba(255,255,255,0.02)',
                border: '1px solid rgba(255,255,255,0.06)',
                color: '#cbd5e1',
                letterSpacing: '0.04em',
                textTransform: 'uppercase',
              }}>
                {item}
              </span>
            ))}
          </div>
        </div>
      ) : (
        /* Desktop side-by-side absolute panels */
        <>
          {/* Left Side: Premium Glass Panel Introduction */}
          <div style={{
            position: 'absolute', left: 'max(4vw, 4rem)', top: '40%', transform: 'translateY(-50%)', zIndex: 20,
            maxWidth: '320px',
            background: 'linear-gradient(135deg, rgba(255,255,255,0.03) 0%, rgba(255,255,255,0.01) 100%)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            border: '1px solid rgba(255,255,255,0.05)',
            borderRadius: '24px',
            padding: '2rem',
            boxShadow: '0 20px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
              <div style={{ position: 'relative', width: '8px', height: '8px' }}>
                <div style={{ position: 'absolute', width: '100%', height: '100%', borderRadius: '50%', backgroundColor: '#00f2fe', boxShadow: '0 0 15px #00f2fe' }} />
              </div>
              <span style={{ color: '#00f2fe', fontSize: '0.75rem', letterSpacing: '0.15em', textTransform: 'uppercase', fontWeight: 700 }}>Available for Work</span>
            </div>
            <h2 style={{ color: '#ffffff', fontSize: 'clamp(1.5rem, 2.5vw, 2.2rem)', fontWeight: 800, margin: '0 0 1rem 0', lineHeight: 1.2, letterSpacing: '-0.02em' }}>
              Hello, I'm <br /> Shahin Chowdhury.
            </h2>
            <p style={{ color: '#94a3b8', fontSize: '0.9rem', lineHeight: 1.8, fontWeight: 400, margin: 0 }}>
              I bridge the gap between complex AI data domains and scalable software engineering.
            </p>
          </div>

          {/* Right Side: Premium Glass Panel Core Focus */}
          <div style={{
            position: 'absolute', right: 'max(4vw, 4rem)', top: '40%', transform: 'translateY(-50%)', zIndex: 20,
            minWidth: '240px', textAlign: 'right',
            background: 'linear-gradient(135deg, rgba(255,255,255,0.01) 0%, rgba(255,255,255,0.03) 100%)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
            border: '1px solid rgba(255,255,255,0.05)',
            borderRadius: '24px',
            padding: '2rem',
            boxShadow: '0 20px 40px rgba(0,0,0,0.4), inset 0 1px 0 rgba(255,255,255,0.1)'
          }}>
            <h3 style={{ color: '#e2e8f0', fontSize: '0.75rem', letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '1rem', fontWeight: 700 }}>
              <div style={{ height: '1px', width: '40px', backgroundColor: '#00f2fe' }} />
              Core Focus
            </h3>
            <ul style={{ listStyle: 'none', padding: 0, margin: 0, color: '#94a3b8', fontSize: '0.9rem', lineHeight: 2.2, fontWeight: 500 }}>
              <li style={{ transition: 'color 0.3s', cursor: 'default' }} onMouseEnter={(e) => e.currentTarget.style.color = '#fff'} onMouseLeave={(e) => e.currentTarget.style.color = '#94a3b8'}>AI & Data Operations</li>
              <li style={{ transition: 'color 0.3s', cursor: 'default' }} onMouseEnter={(e) => e.currentTarget.style.color = '#fff'} onMouseLeave={(e) => e.currentTarget.style.color = '#94a3b8'}>Full-Stack Web Dev</li>
              <li style={{ transition: 'color 0.3s', cursor: 'default' }} onMouseEnter={(e) => e.currentTarget.style.color = '#fff'} onMouseLeave={(e) => e.currentTarget.style.color = '#94a3b8'}>Algorithmic Logic</li>
              <li style={{ transition: 'color 0.3s', cursor: 'default' }} onMouseEnter={(e) => e.currentTarget.style.color = '#fff'} onMouseLeave={(e) => e.currentTarget.style.color = '#94a3b8'}>System Architecture</li>
            </ul>
          </div>
        </>
      )}

      {/* Huge Typography */}
      <div
        style={{
          position: 'absolute',
          bottom: '3%',
          zIndex: 20,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          width: '100%',
        }}
      >
        <div>
          <h1
            style={{
              fontFamily: 'Arial',
              fontSize: isMobile ? 'clamp(1.8rem, 8.5vw, 3rem)' : 'clamp(3rem, 13vw, 7rem)',
              fontWeight: 900,
              background: 'linear-gradient(to bottom, #ffffff 20%, #8ba8c9 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              lineHeight: 0.85,
              letterSpacing: '-0.05em',
              textAlign: 'center',
              margin: 0,
              padding: 0,
              cursor: 'default',
              filter: 'drop-shadow(0 20px 30px rgba(0,0,0,0.9)) drop-shadow(0 0 40px rgba(139, 168, 201, 0.3)) drop-shadow(0 0 10px rgba(255,255,255,0.1))',
            }}
          >
            SOFTWARE  DEVELOPER
          </h1>
        </div>
      </div>
    </div>
  );
};
