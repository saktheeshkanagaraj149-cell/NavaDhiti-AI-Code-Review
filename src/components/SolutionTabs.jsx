import { useState, useEffect, useRef } from 'react';

const tabs = [
  {
    id: 'bugs', icon: '📋', label: 'Bug Detection',
    headline: 'Catch bugs before they catch you',
    bullets: [
      '🔴 Identifies logic errors and edge cases instantly',
      '🟡 Severity rating: High / Medium / Low',
      '🔧 Specific fix suggestions included with every finding',
    ],
    code: `// Before NavaDhiti Review
function divide(a, b) {
  return a / b;  // ⚠️ Division by zero!
}

// After NavaDhiti Suggestion
function divide(a, b) {
  if (b === 0) {
    throw new Error('Division by zero');
  }
  return a / b;
}`,
    highlights: ['// ⚠️ Division by zero!'],
  },
  {
    id: 'improve', icon: '⚙️', label: 'Improvements',
    headline: 'Write code that performs better',
    bullets: [
      '⚡ Performance and readability tips',
      '♻️ Refactoring suggestions with examples',
      '✨ Optimized code patterns highlighted',
    ],
    code: `// Before: O(n²) nested loop
const result = [];
for (let i = 0; i < arr.length; i++) {
  for (let j = 0; j < arr.length; j++) {
    if (arr[i] === arr[j] && i !== j)
      result.push(arr[i]);
  }
}

// After: O(n) with Set — 10x faster
const seen = new Set();
const result = arr.filter(x =>
  seen.has(x) ? true : !seen.add(x)
);`,
    highlights: [],
  },
  {
    id: 'style', icon: '✨', label: 'Style Check',
    headline: 'Code that reads like a textbook',
    bullets: [
      '📝 Naming conventions and formatting checks',
      '📚 Language-specific style standards (PEP8, Airbnb)',
      '🧹 Clean code principles applied automatically',
    ],
    code: `# Before: Poor naming & style
def f(x,y,z):
    q=x+y
    if q>z:
        return True
    else:
        return False

# After: Clean & readable
def is_sum_greater_than(a, b, threshold):
    total = a + b
    return total > threshold`,
    highlights: [],
  },
];

export default function SolutionTabs() {
  const [active, setActive] = useState(0);
  const headerRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    if (headerRef.current) observer.observe(headerRef.current);
    return () => observer.disconnect();
  }, []);

  const tab = tabs[active];

  return (
    <section className="section" style={{ background: 'rgba(30,41,59,0.3)', position: 'relative', overflow: 'hidden' }}>
      <div className="grid-bg" style={{ opacity: 0.4 }} />
      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div ref={headerRef} className="fade-in-up section-header-center" style={{ marginBottom: 48 }}>
          <span className="section-label">The Solution</span>
          <h2 className="section-title">Review Code Smarter</h2>
        </div>

        {/* Tab buttons */}
        <div style={{ display: 'flex', gap: 12, justifyContent: 'center', marginBottom: 48, flexWrap: 'wrap' }}>
          {tabs.map((t, i) => (
            <button key={t.id} onClick={() => setActive(i)} style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '12px 24px', borderRadius: 10, cursor: 'pointer', border: 'none',
              fontFamily: "'Space Grotesk', sans-serif", fontSize: 15, fontWeight: 600,
              transition: 'all 0.25s ease',
              background: active === i ? 'linear-gradient(135deg, #3b82f6, #8b5cf6)' : 'rgba(30,41,59,0.7)',
              color: active === i ? '#fff' : '#94a3b8',
              boxShadow: active === i ? '0 4px 20px rgba(59,130,246,0.35)' : 'none',
              border: active === i ? 'none' : '1px solid rgba(59,130,246,0.2)',
            }}>
              {t.icon} {t.label}
            </button>
          ))}
        </div>

        {/* Tab content */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 48, alignItems: 'center' }}>
          {/* Left */}
          <div>
            <h3 style={{ fontSize: 28, fontWeight: 700, marginBottom: 24, lineHeight: 1.3 }}>{tab.headline}</h3>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 16 }}>
              {tab.bullets.map((b, i) => (
                <li key={i} style={{
                  fontSize: 16, color: '#cbd5e1', lineHeight: 1.6,
                  display: 'flex', alignItems: 'flex-start', gap: 12,
                  padding: '14px 18px',
                  background: 'rgba(30,41,59,0.5)',
                  borderRadius: 10,
                  border: '1px solid rgba(59,130,246,0.12)',
                }}>{b}</li>
              ))}
            </ul>
          </div>

          {/* Right: code mockup */}
          <div style={{
            background: '#0d1117', borderRadius: 16,
            border: '1px solid rgba(59,130,246,0.25)',
            overflow: 'hidden',
            boxShadow: '0 20px 60px rgba(0,0,0,0.5), 0 0 40px rgba(59,130,246,0.1)',
          }}>
            {/* Window chrome */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: 8, padding: '14px 20px',
              background: 'rgba(255,255,255,0.04)', borderBottom: '1px solid rgba(255,255,255,0.06)',
            }}>
              {['#ef4444', '#f97316', '#22c55e'].map(c => (
                <div key={c} style={{ width: 12, height: 12, borderRadius: '50%', background: c, opacity: 0.85 }} />
              ))}
              <span style={{ marginLeft: 12, fontSize: 12, color: '#64748b', fontFamily: "'JetBrains Mono', monospace" }}>
                {tab.id === 'style' ? 'main.py' : 'main.js'}
              </span>
            </div>
            <pre style={{
              margin: 0, padding: '24px 20px',
              fontFamily: "'JetBrains Mono', monospace", fontSize: 13, lineHeight: 1.7,
              color: '#e2e8f0', overflowX: 'auto', whiteSpace: 'pre',
            }}>
              {tab.code.split('\n').map((line, i) => (
                <div key={i} style={{
                  color: line.includes('//') || line.includes('#') ? '#64748b' :
                    line.includes('function') || line.includes('def') || line.includes('const') || line.includes('return') ? '#93c5fd' :
                    line.includes('throw') || line.includes('Error') ? '#fca5a5' : '#e2e8f0',
                }}>{line || ' '}</div>
              ))}
            </pre>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          .solution-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  );
}
