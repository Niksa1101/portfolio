export default function Footer() {
  return (
    <footer style={{
      borderTop: '1px solid #1A2540',
      padding: '32px 24px',
      background: '#090E1A',
    }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
        <span style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: '1rem', color: '#E8EFF7', letterSpacing: '-0.02em' }}>
          NH<span style={{ color: '#00D4FF' }}>.</span>
        </span>

        <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.7rem', color: '#4A5A7A', letterSpacing: '0.05em' }}>
          © 2025 Nikša Halas · Built with React + Vite + Tailwind
        </span>

        <div style={{ display: 'flex', gap: '20px' }}>
          {[
            { label: 'GitHub', href: 'https://github.com/Niksa1101' },
            { label: 'LinkedIn', href: 'https://www.linkedin.com/in/nikša-halas-403541273' },
            { label: 'Email', href: 'mailto:halas.niksa@gmail.com' },
          ].map(l => (
            <a key={l.label} href={l.href} target={l.href.startsWith('mailto') ? undefined : '_blank'} rel="noopener noreferrer"
              style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.72rem', color: '#4A5A7A', textDecoration: 'none', letterSpacing: '0.06em', transition: 'color 0.2s' }}
              onMouseEnter={e => e.target.style.color = '#00D4FF'}
              onMouseLeave={e => e.target.style.color = '#4A5A7A'}
            >{l.label}</a>
          ))}
        </div>
      </div>
    </footer>
  );
}
