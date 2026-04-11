import { useInView } from '../hooks/useInView';

export default function Leadership() {
  const [ref, inView] = useInView();

  const attributes = [
    { label: 'Crisis Management', desc: 'Resolved all on-site technical failures in real time during live sessions at a 4000+ attendee event.' },
    { label: 'Cross-functional Coordination', desc: 'Synchronized speaker logistics, technical setup, and crowd flow across 5+ parallel tracks simultaneously.' },
    { label: 'Zero Defect Delivery', desc: 'Zero scheduling conflicts on the day of the event — achieved through systematic preparation and contingency planning.' },
    { label: 'Team Leadership', desc: 'Led a volunteer team through setup, operations, and teardown with clear delegation and communication under pressure.' },
  ];

  return (
    <section id="leadership" style={{ padding: '120px 24px' }}>
      <div style={{ position: 'absolute', left: '24px', right: '24px', marginTop: '-120px', height: '1px', background: 'linear-gradient(90deg, transparent, #1A2540 30%, #1A2540 70%, transparent)' }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <div ref={ref} className={`section-enter ${inView ? 'section-visible' : ''}`} style={{ marginBottom: '64px' }}>
          <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.72rem', color: '#00D4FF', letterSpacing: '0.15em' }}>04 / LEADERSHIP</span>
          <div style={{ width: '40px', height: '1px', background: '#00D4FF33', marginTop: '12px', marginBottom: '24px' }} />
          <h2 style={{
            fontFamily: 'Outfit, sans-serif', fontWeight: 800,
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            color: '#E8EFF7', lineHeight: 1.1, letterSpacing: '-0.02em',
          }}>
            Proven under pressure.
          </h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.2fr', gap: '64px', alignItems: 'center' }} className="leadership-layout">

          {/* Left: Event card */}
          <div className={`section-enter ${inView ? 'section-visible' : ''}`} style={{ transitionDelay: '0.1s' }}>
            <div style={{
              background: '#0F1629', border: '1px solid #1A2540',
              borderRadius: '12px', padding: '36px',
              position: 'relative', overflow: 'hidden',
            }}>
              <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: 'linear-gradient(90deg, #00D4FF, #7B8FFF)' }} />

              <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.68rem', color: '#00D4FF', letterSpacing: '0.12em', marginBottom: '20px', border: '1px solid #00D4FF22', display: 'inline-block', padding: '4px 10px', borderRadius: '2px' }}>
                NOV 2023 – PRESENT
              </div>

              <h3 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: '1.6rem', color: '#E8EFF7', marginBottom: '6px', letterSpacing: '-0.02em' }}>
                Volunteer Team Lead
              </h3>
              <p style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.75rem', color: '#4A5A7A', marginBottom: '28px', letterSpacing: '0.04em' }}>
                DSC Europe Conference · Belgrade, Serbia
              </p>

              <div style={{ display: 'flex', gap: '32px', flexWrap: 'wrap' }}>
                {[['4000+', 'Attendees'], ['5+', 'Parallel Tracks'], ['0', 'Scheduling Conflicts']].map(([val, lbl]) => (
                  <div key={lbl}>
                    <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: '2rem', color: '#00D4FF', lineHeight: 1 }}>{val}</div>
                    <div style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.65rem', color: '#4A5A7A', letterSpacing: '0.08em', marginTop: '4px' }}>{lbl.toUpperCase()}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Attributes */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {attributes.map((item, i) => (
              <div
                key={item.label}
                className={`section-enter ${inView ? 'section-visible' : ''}`}
                style={{ transitionDelay: `${0.15 + i * 0.08}s` }}
              >
                <div style={{
                  background: '#0F1629', border: '1px solid #1A2540',
                  borderRadius: '8px', padding: '20px 24px',
                  transition: 'border-color 0.2s',
                }}
                onMouseEnter={e => e.currentTarget.style.borderColor = '#00D4FF33'}
                onMouseLeave={e => e.currentTarget.style.borderColor = '#1A2540'}
                >
                  <div style={{ display: 'flex', gap: '12px', alignItems: 'flex-start' }}>
                    <span style={{ color: '#00D4FF', fontFamily: 'DM Mono, monospace', fontSize: '0.75rem', flexShrink: 0, marginTop: '2px' }}>→</span>
                    <div>
                      <div style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: '0.9rem', color: '#E8EFF7', marginBottom: '6px' }}>{item.label}</div>
                      <div style={{ fontSize: '0.85rem', color: '#4A5A7A', lineHeight: 1.6 }}>{item.desc}</div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .leadership-layout { grid-template-columns: 1fr !important; gap: 32px !important; }
        }
      `}</style>
    </section>
  );
}
