import { useInView } from '../hooks/useInView';

const categories = [
  {
    label: 'Frontend',
    icon: '◈',
    accent: '#00D4FF',
    skills: ['React', 'Angular', 'TypeScript', 'JavaScript (ES6+)', 'Tailwind CSS', 'Bootstrap', 'HTML5', 'CSS3'],
  },
  {
    label: 'Backend',
    icon: '⬡',
    accent: '#7B8FFF',
    skills: ['Node.js', 'Spring Boot', 'Java', 'REST APIs', 'Microservices', 'JWT Auth', 'Python'],
  },
  {
    label: 'Databases',
    icon: '◉',
    accent: '#00E5A0',
    skills: ['MongoDB', 'MySQL', 'SQLite', 'SQL', 'WebAssembly (sql.js)'],
  },
  {
    label: 'Tools & DevOps',
    icon: '⚙',
    accent: '#FF9F43',
    skills: ['Git', 'GitHub', 'Vite', 'npm', 'Maven', 'Electron Builder', 'VS Code'],
  },
];

const proficiencies = [
  { label: 'React & Frontend', level: 90, color: '#00D4FF' },
  { label: 'Node.js / Backend', level: 78, color: '#7B8FFF' },
  { label: 'Java / Spring Boot', level: 74, color: '#00E5A0' },
  { label: 'System Architecture', level: 70, color: '#FF9F43' },
  { label: 'TypeScript', level: 80, color: '#00D4FF' },
];

function SkillBar({ label, level, color, inView }) {
  return (
    <div style={{ marginBottom: '18px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
        <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '0.875rem', color: '#B0BECF' }}>{label}</span>
        <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.75rem', color: '#4A5A7A' }}>{level}%</span>
      </div>
      <div style={{ height: '3px', background: '#1A2540', borderRadius: '2px', overflow: 'hidden' }}>
        <div style={{
          height: '100%', borderRadius: '2px',
          background: `linear-gradient(90deg, ${color}, ${color}88)`,
          width: inView ? `${level}%` : '0%',
          transition: 'width 1.2s cubic-bezier(0.4, 0, 0.2, 1)',
        }} />
      </div>
    </div>
  );
}

export default function Skills() {
  const [headerRef, headerInView] = useInView();
  const [gridRef, gridInView] = useInView();
  const [barRef, barInView] = useInView();

  return (
    <section id="skills" style={{ padding: '120px 24px', position: 'relative' }}>
      <div style={{ position: 'absolute', top: 0, left: '24px', right: '24px', height: '1px', background: 'linear-gradient(90deg, transparent, #1A2540 30%, #1A2540 70%, transparent)' }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div ref={headerRef} className={`section-enter ${headerInView ? 'section-visible' : ''}`} style={{ marginBottom: '72px' }}>
          <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.72rem', color: '#00D4FF', letterSpacing: '0.15em' }}>03 / SKILLS</span>
          <div style={{ width: '40px', height: '1px', background: '#00D4FF33', marginTop: '12px', marginBottom: '24px' }} />
          <h2 style={{
            fontFamily: 'Outfit, sans-serif', fontWeight: 800,
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            color: '#E8EFF7', lineHeight: 1.1, letterSpacing: '-0.02em',
          }}>
            Full-stack capability.<br />
            <span style={{ background: 'linear-gradient(135deg,#00D4FF,#7B8FFF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Zero single point of failure.</span>
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '64px', alignItems: 'start' }} className="skills-layout">

          {/* Left: Categories */}
          <div ref={gridRef} style={{ display: 'flex', flexDirection: 'column', gap: '24px' }}>
            {categories.map((cat, i) => (
              <div
                key={cat.label}
                className={`section-enter ${gridInView ? 'section-visible' : ''}`}
                style={{ transitionDelay: `${i * 0.08}s` }}
              >
                <div style={{
                  background: '#0F1629', border: '1px solid #1A2540',
                  borderRadius: '10px', padding: '24px',
                  transition: 'border-color 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.borderColor = `${cat.accent}44`}
                onMouseLeave={e => e.currentTarget.style.borderColor = '#1A2540'}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '16px' }}>
                    <span style={{ color: cat.accent, fontSize: '1rem' }}>{cat.icon}</span>
                    <span style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: '0.9rem', color: '#E8EFF7', letterSpacing: '0.02em' }}>{cat.label}</span>
                  </div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                    {cat.skills.map(s => (
                      <span key={s} style={{
                        fontFamily: 'DM Mono, monospace', fontSize: '0.72rem',
                        color: '#B0BECF', background: '#090E1A',
                        border: '1px solid #1A2540', borderRadius: '3px',
                        padding: '5px 12px', letterSpacing: '0.04em',
                        transition: 'color 0.2s, border-color 0.2s',
                        cursor: 'default',
                      }}
                      onMouseEnter={e => { e.target.style.color = cat.accent; e.target.style.borderColor = `${cat.accent}44`; }}
                      onMouseLeave={e => { e.target.style.color = '#B0BECF'; e.target.style.borderColor = '#1A2540'; }}
                      >{s}</span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Right: Proficiency bars */}
          <div>
            <div
              ref={barRef}
              className={`section-enter ${barInView ? 'section-visible' : ''}`}
              style={{ transitionDelay: '0.15s' }}
            >
              <div style={{
                background: '#0F1629', border: '1px solid #1A2540',
                borderRadius: '10px', padding: '32px',
              }}>
                <h3 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: '1rem', color: '#E8EFF7', marginBottom: '28px', letterSpacing: '-0.01em' }}>
                  Core Proficiencies
                </h3>
                {proficiencies.map(p => (
                  <SkillBar key={p.label} {...p} inView={barInView} />
                ))}
              </div>

              {/* Extra info card */}
              <div style={{
                background: '#0F1629', border: '1px solid #1A2540',
                borderRadius: '10px', padding: '24px', marginTop: '24px',
              }}>
                <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.7rem', color: '#00D4FF', letterSpacing: '0.1em', marginBottom: '12px' }}>SPOKEN LANGUAGES</div>
                {[['Serbian', 'Native', '#00D4FF'], ['English', 'C1 Advanced', '#7B8FFF'], ['German', 'B2 Upper-Intermediate', '#00E5A0']].map(([lang, level, color]) => (
                  <div key={lang} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid #1A2540' }}>
                    <span style={{ fontFamily: 'Manrope, sans-serif', fontSize: '0.875rem', color: '#B0BECF' }}>{lang}</span>
                    <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.72rem', color, letterSpacing: '0.06em' }}>{level}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .skills-layout { grid-template-columns: 1fr !important; gap: 32px !important; }
        }
      `}</style>
    </section>
  );
}
