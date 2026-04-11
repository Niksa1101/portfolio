import { useInView } from '../hooks/useInView';

export default function Contact() {
  const [ref, inView] = useInView();

  const links = [
    {
      icon: (
        <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/></svg>
      ),
      label: 'Email',
      value: 'halas.niksa@gmail.com',
      href: 'mailto:halas.niksa@gmail.com',
      accent: '#00D4FF',
    },
    {
      icon: (
        <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.37.6.1.82-.26.82-.57v-2c-3.34.73-4.04-1.6-4.04-1.6-.54-1.38-1.33-1.75-1.33-1.75-1.08-.75.08-.73.08-.73 1.2.08 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.48 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23.96-.27 1.98-.4 3-.4s2.04.13 3 .4c2.28-1.55 3.3-1.23 3.3-1.23.64 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.3c0 .32.2.69.82.57C20.56 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z"/></svg>
      ),
      label: 'GitHub',
      value: 'github.com/Niksa1101',
      href: 'https://github.com/Niksa1101',
      accent: '#7B8FFF',
    },
    {
      icon: (
        <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
      ),
      label: 'LinkedIn',
      value: 'linkedin.com/in/nikša-halas',
      href: 'https://www.linkedin.com/in/nikša-halas-403541273',
      accent: '#00E5A0',
    },
  ];

  return (
    <section id="contact" style={{ padding: '120px 24px 80px', position: 'relative' }}>
      <div style={{ position: 'absolute', top: 0, left: '24px', right: '24px', height: '1px', background: 'linear-gradient(90deg, transparent, #1A2540 30%, #1A2540 70%, transparent)' }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div ref={ref} className={`section-enter ${inView ? 'section-visible' : ''}`} style={{ marginBottom: '64px' }}>
          <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.72rem', color: '#00D4FF', letterSpacing: '0.15em' }}>05 / CONTACT</span>
          <div style={{ width: '40px', height: '1px', background: '#00D4FF33', marginTop: '12px', marginBottom: '24px' }} />
          <h2 style={{
            fontFamily: 'Outfit, sans-serif', fontWeight: 800,
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            color: '#E8EFF7', lineHeight: 1.1, letterSpacing: '-0.02em', marginBottom: '16px',
          }}>
            Let's build something.
          </h2>
          <p style={{ fontSize: '1rem', color: '#4A5A7A', maxWidth: '480px', lineHeight: 1.7 }}>
            Open to remote full-stack roles, freelance projects, and agency collaborations. Response within 24 hours.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', maxWidth: '560px' }}>
          {links.map((item, i) => (
            <a
              key={item.label}
              href={item.href}
              target={item.href.startsWith('mailto') ? undefined : '_blank'}
              rel="noopener noreferrer"
              className={`section-enter ${inView ? 'section-visible' : ''}`}
              style={{
                transitionDelay: `${0.1 + i * 0.08}s`,
                display: 'flex', gap: '20px', alignItems: 'center',
                background: '#0F1629', border: '1px solid #1A2540',
                borderRadius: '10px', padding: '22px 24px',
                textDecoration: 'none',
                transition: 'border-color 0.2s, transform 0.2s, box-shadow 0.2s',
              }}
              onMouseEnter={e => {
                e.currentTarget.style.borderColor = `${item.accent}44`;
                e.currentTarget.style.transform = 'translateX(6px)';
                e.currentTarget.style.boxShadow = `0 8px 30px ${item.accent}0A`;
              }}
              onMouseLeave={e => {
                e.currentTarget.style.borderColor = '#1A2540';
                e.currentTarget.style.transform = 'translateX(0)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <span style={{ color: item.accent, flexShrink: 0 }}>{item.icon}</span>
              <div>
                <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.65rem', color: '#4A5A7A', letterSpacing: '0.12em', marginBottom: '4px' }}>{item.label.toUpperCase()}</div>
                <div style={{ fontFamily: 'Manrope, sans-serif', fontSize: '0.95rem', color: '#E8EFF7', fontWeight: 500 }}>{item.value}</div>
              </div>
              <span style={{ marginLeft: 'auto', color: '#1A2540', fontSize: '1rem' }}>→</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
