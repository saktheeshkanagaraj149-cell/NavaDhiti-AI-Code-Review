import { useEffect, useRef } from 'react';

const problems = [
  { icon: '❌', title: 'No Instant Feedback', desc: 'Waiting days for professor feedback slows your learning and kills momentum when it matters most.' },
  { icon: '❌', title: 'Missing Best Practices', desc: 'Textbooks don\'t cover real-world code standards. You learn syntax, not quality.' },
  { icon: '❌', title: 'Hidden Bugs', desc: 'Edge cases and logic errors slip through untested, only surfacing during live demos or exams.' },
  { icon: '❌', title: 'No Code Quality Awareness', desc: 'Students don\'t know what "good code" actually looks like until it\'s too late.' },
];

export default function ProblemSection() {
  const refs = useRef([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.15 }
    );
    refs.current.forEach(el => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section" style={{ position: 'relative', overflow: 'hidden' }}>
      <div style={{
        position: 'absolute', top: 0, right: 0, width: '40%', height: '100%',
        background: 'radial-gradient(ellipse at right, rgba(239,68,68,0.05) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div className="container">
        <div className="section-header-center" style={{ marginBottom: 56 }}>
          <span className="section-label">The Problem</span>
          <h2 className="section-title">Why Traditional Code Review<br />Fails Students</h2>
        </div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 24,
        }}>
          {problems.map(({ icon, title, desc }, i) => (
            <div key={title}
              ref={el => refs.current[i] = el}
              className="fade-in-up"
              style={{ transitionDelay: `${i * 0.1}s` }}>
              <div className="card" style={{ display: 'flex', gap: 20, alignItems: 'flex-start' }}>
                <div style={{
                  width: 48, height: 48, borderRadius: 12, flexShrink: 0,
                  background: 'rgba(239,68,68,0.1)',
                  border: '1px solid rgba(239,68,68,0.25)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 22,
                }}>{icon}</div>
                <div>
                  <h3 style={{ fontSize: 18, fontWeight: 700, color: '#f1f5f9', marginBottom: 8 }}>{title}</h3>
                  <p style={{ fontSize: 15, color: '#94a3b8', lineHeight: 1.65 }}>{desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          .problems-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
