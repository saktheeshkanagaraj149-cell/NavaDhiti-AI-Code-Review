import { useEffect, useRef } from 'react';

const languages = [
  { name: 'JavaScript', icon: '🟨', color: '#f7df1e' },
  { name: 'Python',     icon: '🐍', color: '#3572a5' },
  { name: 'Java',       icon: '☕', color: '#b07219' },
  { name: 'C++',        icon: '⚙️', color: '#f34b7d' },
  { name: 'C#',         icon: '🔷', color: '#178600' },
  { name: 'TypeScript', icon: '🔵', color: '#3178c6' },
  { name: 'SQL',        icon: '🗄️', color: '#e38c00' },
  { name: 'HTML',       icon: '🌐', color: '#e34c26' },
];

export default function LanguagesSection() {
  const ref = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.15 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="languages" className="section-sm" style={{ background: 'rgba(30,41,59,0.3)' }}>
      <div className="container">
        <div ref={ref} className="fade-in-up section-header-center" style={{ marginBottom: 40 }}>
          <span className="section-label">Languages</span>
          <h2 className="section-title">Works With Your Language</h2>
          <p className="section-sub">Full AI analysis for all major programming languages used in engineering courses.</p>
        </div>

        <div style={{
          display: 'flex', flexWrap: 'wrap', gap: 16, justifyContent: 'center',
        }}>
          {languages.map(({ name, icon, color }) => (
            <div key={name} style={{
              display: 'flex', alignItems: 'center', gap: 12,
              padding: '14px 24px', borderRadius: 50,
              background: 'rgba(30,41,59,0.7)', backdropFilter: 'blur(12px)',
              border: `1px solid ${color}30`,
              cursor: 'default', transition: 'all 0.25s ease',
              boxShadow: `0 0 0px ${color}00`,
            }}
              onMouseOver={e => {
                e.currentTarget.style.borderColor = `${color}80`;
                e.currentTarget.style.boxShadow = `0 0 24px ${color}30`;
                e.currentTarget.style.transform = 'translateY(-3px)';
              }}
              onMouseOut={e => {
                e.currentTarget.style.borderColor = `${color}30`;
                e.currentTarget.style.boxShadow = 'none';
                e.currentTarget.style.transform = 'none';
              }}>
              <span style={{ fontSize: 22 }}>{icon}</span>
              <span style={{ fontSize: 15, fontWeight: 600, color: '#e2e8f0' }}>{name}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
