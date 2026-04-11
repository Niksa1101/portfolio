import { useState, useEffect } from 'react';

const links = [
  { label: 'About',      href: '#about' },
  { label: 'Projects',   href: '#projects' },
  { label: 'Skills',     href: '#skills' },
  { label: 'Leadership', href: '#leadership' },
  { label: 'Contact',    href: '#contact' },
];

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', handler);
    return () => window.removeEventListener('scroll', handler);
  }, []);

  return (
    <nav
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
        transition: 'background 0.3s ease, border-color 0.3s ease',
        background: scrolled ? 'rgba(9, 14, 26, 0.92)' : 'transparent',
        borderBottom: scrolled ? '1px solid #1A2540' : '1px solid transparent',
        backdropFilter: scrolled ? 'blur(16px)' : 'none',
      }}
    >
      <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '0 24px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '64px' }}>
        {/* Logo */}
        <a href="#hero" style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: '1.25rem', color: '#E8EFF7', textDecoration: 'none', letterSpacing: '-0.02em' }}>
          NH<span style={{ color: '#00D4FF' }}>.</span>
        </a>

        {/* Desktop links */}
        <div style={{ display: 'flex', gap: '32px', alignItems: 'center' }} className="hidden-mobile">
          {links.map(l => (
            <a key={l.href} href={l.href} style={{
              fontFamily: 'DM Mono, monospace',
              fontSize: '0.8rem',
              color: '#4A5A7A',
              textDecoration: 'none',
              letterSpacing: '0.05em',
              transition: 'color 0.2s',
            }}
            onMouseEnter={e => e.target.style.color = '#00D4FF'}
            onMouseLeave={e => e.target.style.color = '#4A5A7A'}
            >{l.label}</a>
          ))}
          <a href="#contact" style={{
            fontFamily: 'DM Mono, monospace',
            fontSize: '0.78rem',
            color: '#00D4FF',
            border: '1px solid #00D4FF44',
            padding: '7px 18px',
            borderRadius: '4px',
            textDecoration: 'none',
            letterSpacing: '0.05em',
            transition: 'background 0.2s, border-color 0.2s',
          }}
          onMouseEnter={e => { e.target.style.background = '#00D4FF14'; e.target.style.borderColor = '#00D4FF99'; }}
          onMouseLeave={e => { e.target.style.background = 'transparent'; e.target.style.borderColor = '#00D4FF44'; }}
          >Hire me</a>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '8px', display: 'none' }}
          className="show-mobile"
        >
          <div style={{ width: '22px', display: 'flex', flexDirection: 'column', gap: '5px' }}>
            {[0,1,2].map(i => (
              <span key={i} style={{ height: '2px', background: '#B0BECF', borderRadius: '1px', transition: 'all 0.3s',
                transform: menuOpen && i === 0 ? 'rotate(45deg) translate(5px,5px)' :
                           menuOpen && i === 2 ? 'rotate(-45deg) translate(5px,-5px)' : 'none',
                opacity: menuOpen && i === 1 ? 0 : 1 }}
              />
            ))}
          </div>
        </button>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{ background: 'rgba(9,14,26,0.97)', borderTop: '1px solid #1A2540', padding: '24px', display: 'flex', flexDirection: 'column', gap: '20px' }}>
          {links.map(l => (
            <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)} style={{
              fontFamily: 'DM Mono, monospace',
              fontSize: '0.9rem',
              color: '#B0BECF',
              textDecoration: 'none',
              letterSpacing: '0.04em',
            }}>{l.label}</a>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: block !important; }
        }
        @media (min-width: 769px) {
          .show-mobile { display: none !important; }
        }
      `}</style>
    </nav>
  );
}
