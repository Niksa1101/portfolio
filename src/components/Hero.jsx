import { useEffect, useState } from 'react';

const roles = ['Full-Stack Developer', 'Systems Architect', 'Agency Co-Founder', 'Problem Solver'];

export default function Hero() {
  const [roleIdx, setRoleIdx] = useState(0);
  const [displayed, setDisplayed] = useState('');
  const [deleting, setDeleting] = useState(false);
  const [charIdx, setCharIdx] = useState(0);

  // Typewriter effect
  useEffect(() => {
    const target = roles[roleIdx];
    let timeout;
    if (!deleting && charIdx < target.length) {
      timeout = setTimeout(() => { setDisplayed(target.slice(0, charIdx + 1)); setCharIdx(c => c + 1); }, 70);
    } else if (!deleting && charIdx === target.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => { setDisplayed(target.slice(0, charIdx - 1)); setCharIdx(c => c - 1); }, 40);
    } else if (deleting && charIdx === 0) {
      setDeleting(false);
      setRoleIdx(i => (i + 1) % roles.length);
    }
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, roleIdx]);

  return (
    <section
      id="hero"
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        padding: '0 24px',
      }}
    >
      {/* Grid background */}
      <div style={{
        position: 'absolute', inset: 0,
        backgroundImage: 'linear-gradient(rgba(26,37,64,0.45) 1px, transparent 1px), linear-gradient(90deg, rgba(26,37,64,0.45) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
        pointerEvents: 'none',
      }} />

      {/* Radial glow */}
      <div style={{
        position: 'absolute', top: '20%', left: '50%', transform: 'translateX(-50%)',
        width: '700px', height: '500px',
        background: 'radial-gradient(ellipse at center, rgba(0,212,255,0.06) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />

      {/* Giant "N" monogram */}
      <div style={{
        position: 'absolute', right: '-2%', top: '50%', transform: 'translateY(-50%)',
        fontFamily: 'Outfit, sans-serif', fontWeight: 800,
        fontSize: 'clamp(280px, 30vw, 500px)',
        color: 'transparent',
        WebkitTextStroke: '1px rgba(0,212,255,0.06)',
        lineHeight: 1,
        userSelect: 'none',
        pointerEvents: 'none',
        letterSpacing: '-0.05em',
      }}>N</div>

      {/* Content */}
      <div style={{ maxWidth: '1200px', margin: '0 auto', width: '100%', paddingTop: '80px', position: 'relative', zIndex: 1 }}>

        {/* Label */}
        <div
          className="animate-fade-up opacity-0-init"
          style={{
            display: 'inline-flex', alignItems: 'center', gap: '8px',
            fontFamily: 'DM Mono, monospace', fontSize: '0.75rem',
            color: '#00D4FF', letterSpacing: '0.12em',
            border: '1px solid #00D4FF22', borderRadius: '2px',
            padding: '6px 14px', marginBottom: '32px',
          }}
        >
          <span style={{ width: '6px', height: '6px', borderRadius: '50%', background: '#00D4FF', display: 'inline-block', animation: 'pulse 2s ease-in-out infinite' }} />
          AVAILABLE FOR WORK
        </div>

        {/* Name */}
        <h1
          className="animate-fade-up opacity-0-init delay-100"
          style={{
            fontFamily: 'Outfit, sans-serif',
            fontWeight: 800,
            fontSize: 'clamp(3rem, 7vw, 6.5rem)',
            color: '#E8EFF7',
            lineHeight: 1.0,
            letterSpacing: '-0.03em',
            marginBottom: '8px',
          }}
        >
          Nikša Halas
        </h1>

        {/* Typewriter */}
        <div
          className="animate-fade-up opacity-0-init delay-200"
          style={{ marginBottom: '28px', height: '56px', display: 'flex', alignItems: 'center' }}
        >
          <span style={{
            fontFamily: 'Outfit, sans-serif', fontWeight: 700,
            fontSize: 'clamp(1.5rem, 3.5vw, 2.8rem)',
            background: 'linear-gradient(135deg, #00D4FF 0%, #7B8FFF 100%)',
            WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
          }}>
            {displayed}
          </span>
          <span style={{ width: '3px', height: 'clamp(1.5rem, 3vw, 2.4rem)', background: '#00D4FF', marginLeft: '4px', display: 'inline-block', animation: 'blink 1s step-end infinite' }} />
        </div>

        {/* Description */}
        <p
          className="animate-fade-up opacity-0-init delay-300"
          style={{
            fontSize: '1.1rem', color: '#B0BECF', lineHeight: 1.75,
            maxWidth: '580px', marginBottom: '48px',
          }}
        >
          I build scalable systems the same way I train — with structure, consistency, and relentless iteration.
          From microservice backends to pixel-perfect frontends, I engineer products that perform under load and stand up over time.
        </p>

        {/* CTAs */}
        <div
          className="animate-fade-up opacity-0-init delay-400"
          style={{ display: 'flex', gap: '16px', flexWrap: 'wrap' }}
        >
          <a href="#projects" style={{
            fontFamily: 'DM Mono, monospace', fontSize: '0.85rem',
            color: '#090E1A', background: '#00D4FF',
            padding: '14px 32px', borderRadius: '4px', textDecoration: 'none',
            fontWeight: 500, letterSpacing: '0.04em',
            transition: 'background 0.2s, transform 0.2s',
          }}
          onMouseEnter={e => { e.target.style.background = '#00B8D9'; e.target.style.transform = 'translateY(-2px)'; }}
          onMouseLeave={e => { e.target.style.background = '#00D4FF'; e.target.style.transform = 'translateY(0)'; }}
          >View Projects</a>

          <a href="#contact" style={{
            fontFamily: 'DM Mono, monospace', fontSize: '0.85rem',
            color: '#E8EFF7', border: '1px solid #1A2540',
            padding: '14px 32px', borderRadius: '4px', textDecoration: 'none',
            letterSpacing: '0.04em', background: 'transparent',
            transition: 'border-color 0.2s, color 0.2s, transform 0.2s',
          }}
          onMouseEnter={e => { e.target.style.borderColor = '#00D4FF44'; e.target.style.color = '#00D4FF'; e.target.style.transform = 'translateY(-2px)'; }}
          onMouseLeave={e => { e.target.style.borderColor = '#1A2540'; e.target.style.color = '#E8EFF7'; e.target.style.transform = 'translateY(0)'; }}
          >Get In Touch</a>
        </div>

        {/* Stats row */}
        <div
          className="animate-fade-up opacity-0-init delay-500"
          style={{ display: 'flex', gap: '48px', marginTop: '72px', flexWrap: 'wrap' }}
        >
          {[
            { value: '4+', label: 'Production Projects' },
            { value: '2+', label: 'Years Building' },
            { value: 'C1', label: 'English Proficiency' },
            { value: 'B2', label: 'German Proficiency' },
          ].map(s => (
            <div key={s.label}>
              <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: '2rem', color: '#E8EFF7', lineHeight: 1 }}>{s.value}</div>
              <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.7rem', color: '#4A5A7A', letterSpacing: '0.08em', marginTop: '6px' }}>{s.label.toUpperCase()}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{
        position: 'absolute', bottom: '32px', left: '50%', transform: 'translateX(-50%)',
        display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px',
        animation: 'fadeIn 1s ease 1s both',
      }}>
        <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.65rem', color: '#4A5A7A', letterSpacing: '0.1em' }}>SCROLL</span>
        <div style={{ width: '1px', height: '40px', background: 'linear-gradient(to bottom, #4A5A7A, transparent)' }} />
      </div>

      <style>{`
        @keyframes pulse { 0%,100%{opacity:1;transform:scale(1)} 50%{opacity:.5;transform:scale(0.8)} }
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
        @keyframes fadeIn { from{opacity:0} to{opacity:1} }
      `}</style>
    </section>
  );
}
