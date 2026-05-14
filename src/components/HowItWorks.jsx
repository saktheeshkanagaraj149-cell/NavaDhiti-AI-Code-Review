import { useEffect, useRef } from 'react';

const steps = [
  {
    step: '01', icon: '📋', title: 'Paste Your Code',
    desc: 'Paste any code in JavaScript, Python, Java, C++, and more. No setup needed.',
    color: '#3b82f6',
  },
  {
    step: '02', icon: '🤖', title: 'AI Analyzes It',
    desc: 'Gemini AI reviews your code for bugs, improvements, and style issues instantly.',
    color: '#8b5cf6',
  },
  {
    step: '03', icon: '📊', title: 'Get Actionable Feedback',
    desc: 'Structured results with specific fixes, examples, and a quality score out of 10.',
    color: '#22c55e',
  },
];

export default function HowItWorks() {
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
    <section id="how-it-works" className="section">
      <div className="container">
        <div className="section-header-center" style={{ marginBottom: 64 }}>
          <span className="section-label">Process</span>
          <h2 className="section-title">3 Steps to Better Code</h2>
          <p className="section-sub">No signup. No configuration. Just paste and get results.</p>
        </div>

        <div style={{
          display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)',
          gap: 32, position: 'relative',
        }}>
          {/* Connecting line */}
          <div style={{
            position: 'absolute', top: 48, left: '17%', right: '17%',
            height: 2, background: 'linear-gradient(90deg, #3b82f6, #8b5cf6, #22c55e)',
            opacity: 0.3, zIndex: 0,
          }} />

          {steps.map(({ step, icon, title, desc, color }, i) => (
            <div key={step}
              ref={el => refs.current[i] = el}
              className="fade-in-up"
              style={{ transitionDelay: `${i * 0.15}s`, position: 'relative', zIndex: 1 }}>
              <div className="card" style={{ textAlign: 'center', padding: '36px 28px' }}>
                {/* Step number bubble */}
                <div style={{
                  width: 64, height: 64, borderRadius: '50%',
                  background: `rgba(${color === '#3b82f6' ? '59,130,246' : color === '#8b5cf6' ? '139,92,246' : '34,197,94'}, 0.12)`,
                  border: `2px solid ${color}40`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  margin: '0 auto 20px', fontSize: 28,
                  boxShadow: `0 0 24px ${color}30`,
                }}>{icon}</div>

                <div style={{
                  fontSize: 12, fontWeight: 700, letterSpacing: 2,
                  color, marginBottom: 12, fontFamily: "'JetBrains Mono', monospace",
                }}>STEP {step}</div>

                <h3 style={{ fontSize: 22, fontWeight: 700, marginBottom: 12 }}>{title}</h3>
                <p style={{ fontSize: 15, color: '#94a3b8', lineHeight: 1.65 }}>{desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          .steps-grid { grid-template-columns: 1fr !important; }
          .steps-line { display: none !important; }
        }
      `}</style>
    </section>
  );
}
