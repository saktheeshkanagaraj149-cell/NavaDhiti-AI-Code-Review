import { useEffect, useRef } from 'react';

const features = [
  { icon: '🐛', title: 'Bug Analysis', color: '#ef4444',
    desc: 'Detect potential bugs, logic errors, and null pointer exceptions before they cause problems in production.' },
  { icon: '⚙️', title: 'Code Improvement', color: '#f97316',
    desc: 'Get specific suggestions to improve performance, readability, and maintainability of your codebase.' },
  { icon: '✨', title: 'Style Feedback', color: '#8b5cf6',
    desc: 'Follow industry code standards and best practices for your language automatically.' },
  { icon: '📊', title: 'Quality Score', color: '#3b82f6',
    desc: 'Understand your code quality at a glance with a clear score out of 10 and improvement path.' },
  { icon: '🌐', title: 'Multi-Language', color: '#06b6d4',
    desc: 'Support for JavaScript, Python, Java, C++, C#, SQL, TypeScript, HTML, and more.' },
  { icon: '⚡', title: 'Instant Results', color: '#22c55e',
    desc: 'AI-powered analysis in seconds, not hours. No waiting, no queues, no signup required.' },
];

export default function FeaturesSection() {
  const refs = useRef([]);
  const headerRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.12 }
    );
    [headerRef, ...refs.current].forEach(el => {
      const node = el?.current ?? el;
      if (node) observer.observe(node);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <section id="features" className="section" style={{ background: 'rgba(30,41,59,0.25)', position: 'relative' }}>
      <div className="grid-bg" style={{ opacity: 0.3 }} />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div ref={headerRef} className="fade-in-up section-header-center" style={{ marginBottom: 64 }}>
          <span className="section-label">Features</span>
          <h2 className="section-title">Everything You Need to<br />Write Better Code</h2>
          <p className="section-sub">A complete AI-powered toolkit tailored for engineering students at every level.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 24 }}>
          {features.map(({ icon, title, color, desc }, i) => (
            <div key={title}
              ref={el => refs.current[i] = el}
              className="fade-in-up"
              style={{ transitionDelay: `${(i % 3) * 0.1}s` }}>
              <div className="card" style={{ height: '100%' }}>
                <div style={{
                  width: 52, height: 52, borderRadius: 14,
                  background: `${color}18`,
                  border: `1px solid ${color}35`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 26, marginBottom: 20,
                  boxShadow: `0 0 20px ${color}20`,
                }}>{icon}</div>
                <h3 style={{ fontSize: 19, fontWeight: 700, marginBottom: 10, color: '#f1f5f9' }}>{title}</h3>
                <p style={{ fontSize: 15, color: '#94a3b8', lineHeight: 1.65 }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          .features-grid { grid-template-columns: 1fr !important; }
        }
        @media (min-width: 769px) and (max-width: 1024px) {
          .features-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </section>
  );
}
