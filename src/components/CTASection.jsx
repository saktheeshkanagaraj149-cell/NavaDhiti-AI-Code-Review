import { useEffect, useRef } from 'react';

export default function CTASection() {
  const ref = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.2 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section style={{ padding: '96px 0', position: 'relative', overflow: 'hidden' }}>
      {/* Gradient background */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'linear-gradient(135deg, rgba(59,130,246,0.12) 0%, rgba(139,92,246,0.12) 50%, rgba(15,23,42,0) 100%)',
      }} />
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 70% 60% at 50% 50%, rgba(59,130,246,0.1) 0%, transparent 70%)',
      }} />
      <div className="grid-bg" />

      {/* Floating orbs */}
      <div style={{
        position: 'absolute', top: '-30%', left: '-10%', width: 500, height: 500,
        borderRadius: '50%', background: 'radial-gradient(circle, rgba(59,130,246,0.08) 0%, transparent 70%)',
        filter: 'blur(60px)', pointerEvents: 'none',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
        <div ref={ref} className="fade-in-up">
          <span className="section-label">Get Started</span>
          <h2 style={{
            fontSize: 'clamp(32px, 5vw, 60px)', fontWeight: 800,
            lineHeight: 1.1, letterSpacing: '-1.5px', marginBottom: 16,
          }}>
            Start Writing Better Code<br />
            <span className="gradient-text">Today</span>
          </h2>
          <p style={{
            fontSize: 18, color: '#94a3b8', marginBottom: 40,
            maxWidth: 480, margin: '0 auto 40px', lineHeight: 1.7,
          }}>
            Free forever for students. No account needed. Just paste and improve.
          </p>

          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap' }}>
            <button className="btn btn-primary btn-lg"
              onClick={() => document.getElementById('tool')?.scrollIntoView({ behavior: 'smooth' })}>
              🚀 Start Reviewing Code
            </button>
            <a href="https://github.com" target="_blank" rel="noopener noreferrer"
              className="btn btn-secondary btn-lg">
              ⭐ View on GitHub
            </a>
          </div>

          {/* Mini feature row */}
          <div style={{
            display: 'flex', gap: 32, justifyContent: 'center', flexWrap: 'wrap',
            marginTop: 48, paddingTop: 32, borderTop: '1px solid rgba(59,130,246,0.15)',
          }}>
            {['✅ No signup required', '⚡ Results in seconds', '🆓 Free for students', '🔒 Code not stored'].map(item => (
              <span key={item} style={{ fontSize: 14, color: '#64748b', fontWeight: 500 }}>{item}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
