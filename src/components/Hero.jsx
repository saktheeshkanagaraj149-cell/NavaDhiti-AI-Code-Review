import { useEffect, useRef } from 'react';

export default function Hero() {
  const ref = useRef();

  useEffect(() => {
    const el = ref.current;
    if (el) { setTimeout(() => el.classList.add('visible'), 100); }
  }, []);

  return (
    <section style={{ position: 'relative', minHeight: '100vh', display: 'flex', alignItems: 'center', overflow: 'hidden', paddingTop: 72 }}>
      {/* Animated gradient background */}
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(59,130,246,0.18) 0%, rgba(139,92,246,0.10) 40%, transparent 70%)',
      }} />
      <div className="grid-bg" />

      {/* Floating orbs */}
      <div style={{
        position: 'absolute', top: '20%', left: '8%', width: 300, height: 300,
        borderRadius: '50%', background: 'radial-gradient(circle, rgba(59,130,246,0.12) 0%, transparent 70%)',
        animation: 'float 6s ease-in-out infinite', filter: 'blur(40px)', pointerEvents: 'none',
      }} />
      <div style={{
        position: 'absolute', bottom: '20%', right: '8%', width: 250, height: 250,
        borderRadius: '50%', background: 'radial-gradient(circle, rgba(139,92,246,0.14) 0%, transparent 70%)',
        animation: 'float 8s ease-in-out infinite 2s', filter: 'blur(40px)', pointerEvents: 'none',
      }} />

      <div className="container" style={{ textAlign: 'center', position: 'relative', zIndex: 1 }}>
        <div ref={ref} className="fade-in-up">
          {/* Badge */}
          <div style={{
            display: 'inline-flex', alignItems: 'center', gap: 8,
            background: 'rgba(59,130,246,0.1)', border: '1px solid rgba(59,130,246,0.3)',
            borderRadius: 20, padding: '8px 18px', marginBottom: 32,
            fontSize: 13, fontWeight: 500, color: '#94a3b8',
          }}>
            <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#22c55e', display: 'inline-block', animation: 'pulse-glow 2s infinite' }} />
            AI-Powered Code Review • Free for Students
          </div>

          {/* Main headline */}
          <h1 style={{
            fontSize: 'clamp(40px, 7vw, 88px)', fontWeight: 800,
            lineHeight: 1.05, letterSpacing: '-2px', marginBottom: 24,
          }}>
            Code Review for<br />
            <span className="gradient-text">Every Engineer</span>
          </h1>

          {/* Sub-headline */}
          <p style={{
            fontSize: 'clamp(17px, 2.5vw, 22px)', color: '#94a3b8',
            maxWidth: 560, margin: '0 auto 40px', lineHeight: 1.7,
          }}>
            Paste your code. Get instant AI feedback.
            Learn faster, write cleaner code.
          </p>

          {/* CTAs */}
          <div style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 64 }}>
            <button className="btn btn-primary btn-lg"
              onClick={() => document.getElementById('tool')?.scrollIntoView({ behavior: 'smooth' })}>
              🚀 Start Reviewing Code
            </button>
            <button className="btn btn-secondary btn-lg"
              onClick={() => document.getElementById('how-it-works')?.scrollIntoView({ behavior: 'smooth' })}>
              ▶ Watch Demo
            </button>
          </div>

          {/* Trust badges */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 24, flexWrap: 'wrap' }}>
            <span style={{ fontSize: 13, color: '#64748b', fontWeight: 500 }}>Trusted by Engineering Students</span>
            {[
              { icon: '🎓', name: 'Anna Univ' },
              { icon: '🏛️', name: 'VIT' },
              { icon: '⚙️', name: 'NIT' },
            ].map(({ icon, name }) => (
              <div key={name} style={{
                display: 'flex', alignItems: 'center', gap: 6,
                background: 'rgba(30,41,59,0.7)', border: '1px solid rgba(59,130,246,0.15)',
                borderRadius: 8, padding: '6px 14px', fontSize: 13, color: '#94a3b8',
              }}>
                <span>{icon}</span> {name}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
