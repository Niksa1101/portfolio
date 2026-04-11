import { useInView } from '../hooks/useInView';

export default function About() {
  const [ref, inView] = useInView();

  return (
    <section id="about" ref={ref} style={{ padding: '120px 24px', position: 'relative' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Section label */}
        <div className={`section-enter ${inView ? 'section-visible' : ''}`} style={{ transitionDelay: '0.05s', marginBottom: '64px' }}>
          <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.72rem', color: '#00D4FF', letterSpacing: '0.15em' }}>01 / ABOUT</span>
          <div style={{ width: '40px', height: '1px', background: '#00D4FF33', marginTop: '12px' }} />
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '80px', alignItems: 'start' }}>

          {/* Left: Text */}
          <div className={`section-enter ${inView ? 'section-visible' : ''}`} style={{ transitionDelay: '0.1s' }}>
            <h2 style={{
              fontFamily: 'Outfit, sans-serif', fontWeight: 800,
              fontSize: 'clamp(2rem, 4vw, 3rem)',
              color: '#E8EFF7', lineHeight: 1.1,
              letterSpacing: '-0.02em', marginBottom: '28px',
            }}>
              Engineered for<br />
              <span style={{ background: 'linear-gradient(135deg,#00D4FF,#7B8FFF)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
                full ownership.
              </span>
            </h2>

            <p style={{ fontSize: '1rem', color: '#B0BECF', lineHeight: 1.8, marginBottom: '20px' }}>
              I'm a Computer Science student at Singidunum University (GPA 8.5/10, graduating June 2026) with a track record of shipping production software, not just prototypes. My projects run in real gyms, real cafes, and real users' browsers.
            </p>

            <p style={{ fontSize: '1rem', color: '#B0BECF', lineHeight: 1.8, marginBottom: '20px' }}>
              Alongside my development work, I co-founded <span style={{ color: '#E8EFF7', fontWeight: 600 }}>Click&Code</span>, a digital agency delivering web development, landing pages, and social media management to local businesses. Running a small company taught me what no course can — the discipline of delivering, communicating, and owning outcomes end-to-end.
            </p>

            <p style={{ fontSize: '1rem', color: '#B0BECF', lineHeight: 1.8 }}>
              I approach code the same way I approach training — with progressive overload, structured methodology, and zero tolerance for skipping fundamentals. Remote-first, deadline-driven, and relentlessly self-improving.
            </p>
          </div>

          {/* Right: Info blocks */}
          <div className={`section-enter ${inView ? 'section-visible' : ''}`} style={{ transitionDelay: '0.2s', display: 'flex', flexDirection: 'column', gap: '16px' }}>

            {[
              {
                icon: '🎓',
                title: 'Education',
                desc: 'B.Sc. Computer Science — Singidunum University\nExpected Jun 2026 · GPA 8.5 / 10.0',
              },
              {
                icon: '🏢',
                title: 'Click&Code Agency',
                desc: 'Co-Founder · Web development, digital marketing & social media management for local businesses.',
              },
              {
                icon: '🌍',
                title: 'Languages',
                desc: 'Serbian (Native) · English C1 · German B2',
              },
              {
                icon: '📍',
                title: 'Location',
                desc: 'Belgrade, Serbia',
              },
            ].map((item) => (
              <div key={item.title} style={{
                background: '#0F1629',
                border: '1px solid #1A2540',
                borderRadius: '8px',
                padding: '20px 24px',
                display: 'flex',
                gap: '16px',
                alignItems: 'flex-start',
                transition: 'border-color 0.2s',
                cursor: 'default',
              }}
              onMouseEnter={e => e.currentTarget.style.borderColor = '#00D4FF33'}
              onMouseLeave={e => e.currentTarget.style.borderColor = '#1A2540'}
              >
                <span style={{ fontSize: '1.2rem', flexShrink: 0, marginTop: '2px' }}>{item.icon}</span>
                <div>
                  <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 600, fontSize: '0.9rem', color: '#E8EFF7', marginBottom: '6px' }}>{item.title}</div>
                  <div style={{ fontFamily: 'Manrope, sans-serif', fontSize: '0.875rem', color: '#4A5A7A', lineHeight: 1.6, whiteSpace: 'pre-line' }}>{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
