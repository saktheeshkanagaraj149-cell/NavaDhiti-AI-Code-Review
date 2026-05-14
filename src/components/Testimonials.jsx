import { useEffect, useRef } from 'react';

const testimonials = [
  {
    text: 'Finally a tool that tells me WHY my code is wrong, not just that it is. The fix suggestions are incredibly specific.',
    name: 'Priya R.', role: '3rd Year CSE Student', avatar: 'PR', color: '#3b82f6',
  },
  {
    text: 'Caught a null pointer exception I missed for 2 hours in 10 seconds. NavaDhiti literally saved my lab exam grade!',
    name: 'Arjun M.', role: '2nd Year IT Student', avatar: 'AM', color: '#8b5cf6',
  },
  {
    text: 'My quality score went from 4.2 to 8.7 after following all the AI suggestions. The improvement tips are gold.',
    name: 'Keerthi S.', role: 'Final Year ECE Student', avatar: 'KS', color: '#22c55e',
  },
];

export default function Testimonials() {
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
    <section className="section">
      <div className="container">
        <div className="section-header-center" style={{ marginBottom: 64 }}>
          <span className="section-label">Social Proof</span>
          <h2 className="section-title">What Students Say</h2>
          <p className="section-sub">Trusted by engineering students across India to write better code every day.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
          {testimonials.map(({ text, name, role, avatar, color }, i) => (
            <div key={name}
              ref={el => refs.current[i] = el}
              className="fade-in-up"
              style={{ transitionDelay: `${i * 0.12}s` }}>
              <div className="card" style={{ height: '100%', display: 'flex', flexDirection: 'column', gap: 20 }}>
                {/* Stars */}
                <div style={{ color: '#fbbf24', fontSize: 18, letterSpacing: 2 }}>★★★★★</div>
                {/* Quote */}
                <p style={{ fontSize: 15, color: '#cbd5e1', lineHeight: 1.75, flex: 1, fontStyle: 'italic' }}>
                  "{text}"
                </p>
                {/* Author */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 14, paddingTop: 16, borderTop: '1px solid rgba(59,130,246,0.1)' }}>
                  <div style={{
                    width: 44, height: 44, borderRadius: '50%',
                    background: `linear-gradient(135deg, ${color}40, ${color}20)`,
                    border: `2px solid ${color}50`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: 13, fontWeight: 700, color, flexShrink: 0,
                  }}>{avatar}</div>
                  <div>
                    <div style={{ fontSize: 14, fontWeight: 700, color: '#f1f5f9' }}>{name}</div>
                    <div style={{ fontSize: 12, color: '#64748b' }}>{role}</div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          .testimonials-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
