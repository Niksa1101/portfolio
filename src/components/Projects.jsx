import { useInView } from '../hooks/useInView';

const projects = [
  {
    id: 'fittrackpro',
    label: 'Full-Stack · Microservices',
    title: 'FitTrackPro',
    subtitle: 'Fitness Tracking Platform',
    description: 'Architected a distributed backend with five independent microservices — user, exercise, performance entry, progress, and API gateway — each deployable and scalable in isolation. Features JWT-based auth, custom workout logging, and progress chart visualization across multiple performance metrics.',
    stack: ['Node.js', 'MongoDB', 'JWT', 'REST APIs', 'Microservices'],
    accent: '#00D4FF',
    highlight: 'Microservice architecture with independent deployability per service',
    date: 'Jan 2025 – Present',
    github: 'https://github.com/Niksa1101',
  },
  {
    id: 'gymapp',
    label: 'Desktop App · Production',
    title: 'Gym Management System',
    subtitle: 'Cross-Platform Desktop App',
    description: 'A fully offline desktop application running live in a real gym environment. Uses SQLite via WebAssembly (no native toolchain, zero dependency setup) with 4 normalized tables. Automates member check-ins, FitPass tracking, locker assignment, and payment logging — eliminating manual entry errors across hundreds of real member visits.',
    stack: ['React', 'SQLite (WASM)', 'Tailwind CSS', 'Vite', 'Electron Builder'],
    accent: '#7B8FFF',
    highlight: 'SQLite via WebAssembly — runs entirely offline, packaged as a Windows .exe installer',
    date: 'Jun 2023 – Present',
    github: 'https://github.com/Niksa1101/gym-management-system',
  },
  {
    id: 'gocoffeego',
    label: 'Client Project · Deployed',
    title: 'GoCoffeeGo',
    subtitle: 'Café Website',
    description: 'Sole developer on a fully responsive client website from first commit to live production within a 6-week engagement. Covered all front-end development, interactive location map integration, cross-device optimization, client communication, and end-to-end deployment.',
    stack: ['HTML5', 'CSS3', 'JavaScript', 'Maps API'],
    accent: '#00E5A0',
    highlight: 'Solo end-to-end delivery: requirements gathering → design → deployment',
    date: 'Jun – Jul 2025',
    github: 'https://github.com/Niksa1101',
  },
  {
    id: 'cinema',
    label: 'University · Angular SPA',
    title: 'Online Cinema Platform',
    subtitle: 'Full Angular Application',
    description: 'Feature-complete single-page application built with Angular 19 and TypeScript. Implements movie browsing with real-time showtime data via external APIs, cart management, full ticket purchase flow, user auth with routing guards, and a modular component architecture following Angular best practices.',
    stack: ['Angular 19', 'TypeScript', 'REST APIs', 'RxJS'],
    accent: '#FF6B6B',
    highlight: 'Reactive data binding with live external API integration for real-time showtimes',
    date: 'Nov 2024 – Jan 2025',
    github: 'https://github.com/Niksa1101',
  },
];

function ProjectCard({ project, delay }) {
  const [ref, inView] = useInView();

  return (
    <div
      ref={ref}
      className={`section-enter ${inView ? 'section-visible' : ''}`}
      style={{ transitionDelay: `${delay}s` }}
    >
      <div style={{
        background: '#0F1629',
        border: '1px solid #1A2540',
        borderRadius: '12px',
        padding: '32px',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        transition: 'transform 0.3s ease, box-shadow 0.3s ease, border-color 0.3s ease',
        cursor: 'default',
        position: 'relative',
        overflow: 'hidden',
      }}
      onMouseEnter={e => {
        e.currentTarget.style.transform = 'translateY(-4px)';
        e.currentTarget.style.boxShadow = `0 20px 60px ${project.accent}12`;
        e.currentTarget.style.borderColor = `${project.accent}44`;
      }}
      onMouseLeave={e => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = 'none';
        e.currentTarget.style.borderColor = '#1A2540';
      }}
      >
        {/* Top accent line */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: `linear-gradient(90deg, ${project.accent}, transparent)` }} />

        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '20px', flexWrap: 'wrap', gap: '8px' }}>
          <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.68rem', color: project.accent, letterSpacing: '0.1em', border: `1px solid ${project.accent}33`, padding: '4px 10px', borderRadius: '2px', flexShrink: 0 }}>
            {project.label}
          </span>
          <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.68rem', color: '#4A5A7A', letterSpacing: '0.05em', flexShrink: 0 }}>{project.date}</span>
        </div>

        {/* Title */}
        <h3 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: '1.5rem', color: '#E8EFF7', marginBottom: '4px', letterSpacing: '-0.02em' }}>
          {project.title}
        </h3>
        <p style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.75rem', color: '#4A5A7A', marginBottom: '20px', letterSpacing: '0.05em' }}>
          {project.subtitle}
        </p>

        {/* Description */}
        <p style={{ fontSize: '0.9rem', color: '#B0BECF', lineHeight: 1.75, marginBottom: '24px', flex: 1 }}>
          {project.description}
        </p>

        {/* Highlight — clickable GitHub link */}
        <a href={project.github} target="_blank" rel="noopener noreferrer" style={{
          background: `${project.accent}0A`,
          border: `1px solid ${project.accent}22`,
          borderRadius: '6px',
          padding: '12px 16px',
          marginBottom: '24px',
          display: 'flex',
          gap: '10px',
          alignItems: 'flex-start',
          textDecoration: 'none',
          transition: 'border-color 0.2s, background 0.2s',
          cursor: 'pointer',
        }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = `${project.accent}66`; e.currentTarget.style.background = `${project.accent}16`; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = `${project.accent}22`; e.currentTarget.style.background = `${project.accent}0A`; }}
        >
          <svg width="13" height="13" fill={project.accent} viewBox="0 0 24 24" style={{ flexShrink: 0, marginTop: '2px' }}><path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.44 9.8 8.2 11.37.6.1.82-.26.82-.57v-2c-3.34.73-4.04-1.6-4.04-1.6-.54-1.38-1.33-1.75-1.33-1.75-1.08-.75.08-.73.08-.73 1.2.08 1.83 1.23 1.83 1.23 1.07 1.83 2.8 1.3 3.48 1 .1-.78.42-1.3.76-1.6-2.67-.3-5.47-1.33-5.47-5.93 0-1.31.47-2.38 1.24-3.22-.14-.3-.54-1.52.1-3.18 0 0 1-.32 3.3 1.23.96-.27 1.98-.4 3-.4s2.04.13 3 .4c2.28-1.55 3.3-1.23 3.3-1.23.64 1.66.24 2.88.12 3.18.77.84 1.23 1.91 1.23 3.22 0 4.61-2.8 5.63-5.48 5.92.43.37.81 1.1.81 2.22v3.3c0 .32.2.69.82.57C20.56 21.8 24 17.3 24 12c0-6.63-5.37-12-12-12z"/></svg>
          <p style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.75rem', color: project.accent, lineHeight: 1.5, letterSpacing: '0.02em' }}>
            {project.highlight}
          </p>
        </a>

        {/* Stack tags */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', marginBottom: '24px' }}>
          {project.stack.map(s => (
            <span key={s} style={{
              fontFamily: 'DM Mono, monospace', fontSize: '0.7rem',
              color: '#4A5A7A', background: '#090E1A',
              border: '1px solid #1A2540', borderRadius: '3px',
              padding: '4px 10px', letterSpacing: '0.05em',
            }}>{s}</span>
          ))}
        </div>

      </div>
    </div>
  );
}

export default function Projects() {
  const [headerRef, headerInView] = useInView();

  return (
    <section id="projects" style={{ padding: '120px 24px', background: '#090E1A', position: 'relative' }}>
      {/* Subtle separator line */}
      <div style={{ position: 'absolute', top: 0, left: '24px', right: '24px', height: '1px', background: 'linear-gradient(90deg, transparent, #1A2540 30%, #1A2540 70%, transparent)' }} />

      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        {/* Header */}
        <div ref={headerRef} className={`section-enter ${headerInView ? 'section-visible' : ''}`} style={{ marginBottom: '72px' }}>
          <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '0.72rem', color: '#00D4FF', letterSpacing: '0.15em' }}>02 / PROJECTS</span>
          <div style={{ width: '40px', height: '1px', background: '#00D4FF33', marginTop: '12px', marginBottom: '24px' }} />
          <h2 style={{
            fontFamily: 'Outfit, sans-serif', fontWeight: 800,
            fontSize: 'clamp(2rem, 4vw, 3rem)',
            color: '#E8EFF7', lineHeight: 1.1,
            letterSpacing: '-0.02em',
          }}>
            Shipped products.<br />Real users. Real data.
          </h2>
        </div>

        {/* Grid */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(520px, 1fr))', gap: '24px' }}
          className="projects-grid"
        >
          {projects.map((p, i) => <ProjectCard key={p.id} project={p} delay={0.1 + i * 0.1} />)}
        </div>
      </div>

      <style>{`
        @media (max-width: 600px) {
          .projects-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
