import { useState, useRef, useEffect } from 'react';

const LANGUAGES = ['JavaScript', 'Python', 'Java', 'C++', 'C#', 'TypeScript', 'SQL', 'HTML', 'Other'];

const SAMPLE_CODE = `function findDuplicates(arr) {
  var result = []
  for (var i = 0; i < arr.length; i++) {
    for (var j = 0; j < arr.length; j++) {
      if (arr[i] == arr[j] && i != j) {
        result.push(arr[i])
      }
    }
  }
  return result
}`;

const GEMINI_PROMPT = (code, lang) => `
You are an expert code reviewer. Analyze the following ${lang} code and respond ONLY with a valid JSON object (no markdown, no explanation).

JSON format:
{
  "quality_score": <number 1-10>,
  "summary": "<one sentence overall assessment>",
  "bugs": [
    { "severity": "high|medium|low", "line": "<line or range>", "issue": "<description>", "fix": "<suggestion>" }
  ],
  "improvements": [
    { "type": "<Performance|Readability|Maintainability>", "description": "<what to improve>", "suggestion": "<how to fix>" }
  ],
  "style": [
    { "rule": "<style rule name>", "description": "<what violates it>", "fix": "<how to fix>" }
  ]
}

Code to review:
\`\`\`${lang.toLowerCase()}
${code}
\`\`\`
`;

function ScoreRing({ score }) {
  const pct = (score / 10) * 100;
  const color = score >= 7 ? '#22c55e' : score >= 4 ? '#f97316' : '#ef4444';
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 20, padding: '24px', background: 'rgba(30,41,59,0.8)', borderRadius: 16, border: '1px solid rgba(59,130,246,0.2)', marginBottom: 24 }}>
      <div style={{ position: 'relative', width: 88, height: 88, flexShrink: 0 }}>
        <svg width="88" height="88" style={{ transform: 'rotate(-90deg)' }}>
          <circle cx="44" cy="44" r="36" fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="8" />
          <circle cx="44" cy="44" r="36" fill="none" stroke={color} strokeWidth="8"
            strokeDasharray={`${2 * Math.PI * 36}`}
            strokeDashoffset={`${2 * Math.PI * 36 * (1 - pct / 100)}`}
            strokeLinecap="round"
            style={{ transition: 'stroke-dashoffset 1s ease', filter: `drop-shadow(0 0 6px ${color})` }}
          />
        </svg>
        <div style={{
          position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column',
          alignItems: 'center', justifyContent: 'center',
        }}>
          <span style={{ fontSize: 22, fontWeight: 800, color, fontFamily: "'Space Grotesk', sans-serif" }}>{score}</span>
          <span style={{ fontSize: 10, color: '#64748b' }}>/10</span>
        </div>
      </div>
      <div>
        <div style={{ fontSize: 16, fontWeight: 700, color: '#f1f5f9', marginBottom: 4 }}>Quality Score</div>
        <div style={{ fontSize: 13, color: '#94a3b8' }}>
          {score >= 7 ? '✅ Good quality code' : score >= 4 ? '⚠️ Needs improvement' : '🔴 Significant issues found'}
        </div>
      </div>
    </div>
  );
}

function SeverityBadge({ level }) {
  const map = { high: ['#ef4444', '#ef444420'], medium: ['#f97316', '#f9731620'], low: ['#22c55e', '#22c55e20'] };
  const [text, bg] = map[level] || map.low;
  return (
    <span style={{
      fontSize: 11, fontWeight: 700, padding: '3px 10px', borderRadius: 6,
      color: text, background: bg, textTransform: 'uppercase', letterSpacing: 1,
    }}>{level}</span>
  );
}

function CollapsibleSection({ title, icon, items, renderItem, defaultOpen = true }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div style={{ marginBottom: 16 }}>
      <button onClick={() => setOpen(!open)} style={{
        width: '100%', display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        padding: '14px 18px', background: 'rgba(30,41,59,0.7)',
        border: '1px solid rgba(59,130,246,0.18)', borderRadius: open ? '10px 10px 0 0' : 10,
        cursor: 'pointer', color: '#f1f5f9', fontFamily: "'Space Grotesk', sans-serif",
        fontSize: 15, fontWeight: 600, transition: 'all 0.2s',
      }}>
        <span>{icon} {title} <span style={{ fontSize: 12, color: '#64748b', fontWeight: 400, marginLeft: 6 }}>({items?.length || 0})</span></span>
        <span style={{ transition: 'transform 0.2s', transform: open ? 'rotate(180deg)' : 'none', color: '#64748b' }}>▾</span>
      </button>
      {open && (
        <div style={{ border: '1px solid rgba(59,130,246,0.18)', borderTop: 'none', borderRadius: '0 0 10px 10px', overflow: 'hidden' }}>
          {items?.length > 0 ? items.map((item, i) => (
            <div key={i} style={{
              padding: '14px 18px',
              borderBottom: i < items.length - 1 ? '1px solid rgba(59,130,246,0.08)' : 'none',
              background: i % 2 === 0 ? 'rgba(15,23,42,0.6)' : 'rgba(30,41,59,0.4)',
            }}>
              {renderItem(item, i)}
            </div>
          )) : (
            <div style={{ padding: '16px 18px', color: '#64748b', fontSize: 14, background: 'rgba(15,23,42,0.6)' }}>
              ✅ No issues found
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default function CodeReviewTool() {
  const [code, setCode] = useState('');
  const [language, setLanguage] = useState('JavaScript');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState('');
  const sectionRef = useRef();

  useEffect(() => {
    const observer = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('visible'); }),
      { threshold: 0.1 }
    );
    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  const analyzeCode = async () => {
    if (!code.trim()) { setError('Please paste some code first.'); return; }
    setError('');
    setResult(null);
    setLoading(true);

    const apiKey = import.meta.env.VITE_OPENROUTER_API_KEY;
    if (!apiKey || apiKey === 'your_openrouter_api_key_here') {
      setError('OpenRouter API key not configured. Add VITE_OPENROUTER_API_KEY to your .env.local file.');
      setLoading(false);
      return;
    }

    try {
      const res = await fetch('https://openrouter.ai/api/v1/chat/completions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${apiKey}`,
          'HTTP-Referer': window.location.origin,
          'X-Title': 'NavaDhiti AI Code Review',
        },
        body: JSON.stringify({
          model: 'google/gemini-2.0-flash-001',
          messages: [{ role: 'user', content: GEMINI_PROMPT(code, language) }],
          temperature: 0.2,
          max_tokens: 2048,
        }),
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error?.message || `OpenRouter API error ${res.status}`);
      }

      const data = await res.json();
      const text = data.choices?.[0]?.message?.content || '';
      const jsonMatch = text.match(/\{[\s\S]*\}/);
      if (!jsonMatch) throw new Error('Invalid response format from AI.');
      const parsed = JSON.parse(jsonMatch[0]);
      setResult(parsed);
    } catch (err) {
      setError(`Analysis failed: ${err.message}`);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="tool" className="section" style={{ position: 'relative', overflow: 'hidden' }}>
      <div style={{
        position: 'absolute', inset: 0,
        background: 'radial-gradient(ellipse 60% 50% at 50% 50%, rgba(59,130,246,0.07) 0%, transparent 70%)',
        pointerEvents: 'none',
      }} />
      <div className="grid-bg" style={{ opacity: 0.5 }} />

      <div className="container" style={{ position: 'relative', zIndex: 1 }}>
        <div ref={sectionRef} className="fade-in-up section-header-center" style={{ marginBottom: 48 }}>
          <span className="section-label">Live Tool</span>
          <h2 className="section-title">Try It Yourself</h2>
          <p className="section-sub">Paste your code below and see AI code review in action</p>
        </div>

        {/* Split panel */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24, alignItems: 'start' }}>

          {/* LEFT: Input */}
          <div style={{
            background: '#0d1117', borderRadius: 16,
            border: '1px solid rgba(59,130,246,0.25)',
            overflow: 'hidden',
            boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
          }}>
            {/* Panel header */}
            <div style={{
              display: 'flex', alignItems: 'center', justifyContent: 'space-between',
              padding: '14px 20px', borderBottom: '1px solid rgba(255,255,255,0.06)',
              background: 'rgba(255,255,255,0.03)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#ef4444' }} />
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#f97316' }} />
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#22c55e' }} />
                <span style={{ marginLeft: 10, fontSize: 13, color: '#64748b', fontFamily: "'JetBrains Mono', monospace" }}>Your Code</span>
              </div>
              <select value={language} onChange={e => setLanguage(e.target.value)} style={{
                background: 'rgba(30,41,59,0.8)', border: '1px solid rgba(59,130,246,0.3)',
                borderRadius: 8, color: '#94a3b8', padding: '6px 12px', fontSize: 13,
                cursor: 'pointer', fontFamily: "'Space Grotesk', sans-serif",
                outline: 'none',
              }}>
                {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
              </select>
            </div>

            {/* Textarea */}
            <div style={{ position: 'relative' }}>
              <textarea
                value={code}
                onChange={e => setCode(e.target.value)}
                placeholder={`// Paste your ${language} code here...\n// Example:\n${SAMPLE_CODE}`}
                spellCheck={false}
                style={{
                  width: '100%', minHeight: 360, padding: '20px',
                  background: 'transparent', border: 'none', outline: 'none', resize: 'vertical',
                  fontFamily: "'JetBrains Mono', monospace", fontSize: 13, lineHeight: 1.7,
                  color: '#e2e8f0', boxSizing: 'border-box',
                }}
              />
            </div>

            {/* Quick load sample */}
            <div style={{ padding: '0 20px 16px', display: 'flex', gap: 8 }}>
              <button onClick={() => setCode(SAMPLE_CODE)} style={{
                fontSize: 12, color: '#64748b', background: 'transparent',
                border: '1px solid rgba(59,130,246,0.2)', borderRadius: 6,
                padding: '5px 12px', cursor: 'pointer', fontFamily: "'Space Grotesk', sans-serif",
              }}>
                📋 Load Sample
              </button>
              <button onClick={() => { setCode(''); setResult(null); setError(''); }} style={{
                fontSize: 12, color: '#64748b', background: 'transparent',
                border: '1px solid rgba(59,130,246,0.2)', borderRadius: 6,
                padding: '5px 12px', cursor: 'pointer', fontFamily: "'Space Grotesk', sans-serif",
              }}>
                🗑️ Clear
              </button>
            </div>

            {/* Analyze button */}
            <div style={{ padding: '0 20px 20px' }}>
              <button onClick={analyzeCode} disabled={loading} className="btn btn-primary btn-full btn-lg"
                style={{
                  opacity: loading ? 0.7 : 1,
                  cursor: loading ? 'not-allowed' : 'pointer',
                  fontSize: 16,
                }}>
                {loading ? (
                  <>
                    <span style={{
                      width: 18, height: 18, border: '2px solid rgba(255,255,255,0.3)',
                      borderTopColor: '#fff', borderRadius: '50%',
                      animation: 'spin 0.8s linear infinite', display: 'inline-block',
                    }} />
                    Analyzing...
                  </>
                ) : '🔍 Analyze Code'}
              </button>
            </div>
          </div>

          {/* RIGHT: Results */}
          <div style={{
            background: '#0d1117', borderRadius: 16, minHeight: 480,
            border: '1px solid rgba(59,130,246,0.25)',
            overflow: 'hidden', boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
          }}>
            {/* Panel header */}
            <div style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '14px 20px', borderBottom: '1px solid rgba(255,255,255,0.06)',
              background: 'rgba(255,255,255,0.03)',
            }}>
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#ef4444' }} />
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#f97316' }} />
              <div style={{ width: 10, height: 10, borderRadius: '50%', background: '#22c55e' }} />
              <span style={{ marginLeft: 10, fontSize: 13, color: '#64748b', fontFamily: "'JetBrains Mono', monospace" }}>AI Review Results</span>
            </div>

            <div style={{ padding: 20, overflowY: 'auto', maxHeight: 560 }}>
              {/* Empty state */}
              {!loading && !result && !error && (
                <div style={{ textAlign: 'center', padding: '60px 20px', color: '#334155' }}>
                  <div style={{ fontSize: 56, marginBottom: 16 }}>🤖</div>
                  <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 8, color: '#475569' }}>
                    ← Paste code to see results
                  </div>
                  <div style={{ fontSize: 13, color: '#334155' }}>
                    AI will analyze bugs, improvements, and code style
                  </div>
                </div>
              )}

              {/* Loading */}
              {loading && (
                <div style={{ textAlign: 'center', padding: '60px 20px' }}>
                  <div style={{
                    width: 56, height: 56, borderRadius: '50%',
                    border: '3px solid rgba(59,130,246,0.2)',
                    borderTopColor: '#3b82f6',
                    animation: 'spin 1s linear infinite',
                    margin: '0 auto 20px',
                  }} />
                  <div style={{ fontSize: 16, fontWeight: 600, color: '#94a3b8', marginBottom: 8 }}>Gemini AI is reviewing...</div>
                  <div style={{ fontSize: 13, color: '#475569' }}>Analyzing bugs, style, and quality</div>
                </div>
              )}

              {/* Error */}
              {error && (
                <div style={{
                  padding: '16px 18px', borderRadius: 10, marginBottom: 16,
                  background: 'rgba(239,68,68,0.1)', border: '1px solid rgba(239,68,68,0.25)',
                  color: '#fca5a5', fontSize: 14, lineHeight: 1.6,
                }}>
                  ❌ {error}
                </div>
              )}

              {/* Results */}
              {result && !loading && (
                <div>
                  <ScoreRing score={result.quality_score} />

                  {result.summary && (
                    <div style={{
                      padding: '14px 16px', borderRadius: 10, marginBottom: 20,
                      background: 'rgba(59,130,246,0.08)', border: '1px solid rgba(59,130,246,0.2)',
                      fontSize: 14, color: '#94a3b8', lineHeight: 1.65,
                    }}>
                      💡 {result.summary}
                    </div>
                  )}

                  <CollapsibleSection
                    title="Bugs" icon="🐛"
                    items={result.bugs}
                    renderItem={(item) => (
                      <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: 6 }}>
                          <SeverityBadge level={item.severity} />
                          {item.line && <span style={{ fontSize: 12, color: '#64748b', fontFamily: "'JetBrains Mono', monospace" }}>Line {item.line}</span>}
                        </div>
                        <p style={{ fontSize: 14, color: '#cbd5e1', marginBottom: 6, lineHeight: 1.5 }}>{item.issue}</p>
                        {item.fix && <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.5 }}>🔧 {item.fix}</p>}
                      </div>
                    )}
                  />

                  <CollapsibleSection
                    title="Improvements" icon="⚙️"
                    items={result.improvements}
                    defaultOpen={false}
                    renderItem={(item) => (
                      <div>
                        <div style={{ marginBottom: 6 }}>
                          <span style={{
                            fontSize: 11, fontWeight: 600, padding: '3px 10px',
                            borderRadius: 6, background: 'rgba(59,130,246,0.15)',
                            color: '#60a5fa', textTransform: 'uppercase', letterSpacing: 1,
                          }}>{item.type}</span>
                        </div>
                        <p style={{ fontSize: 14, color: '#cbd5e1', marginBottom: 6, lineHeight: 1.5 }}>{item.description}</p>
                        {item.suggestion && <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.5 }}>💡 {item.suggestion}</p>}
                      </div>
                    )}
                  />

                  <CollapsibleSection
                    title="Style" icon="✨"
                    items={result.style}
                    defaultOpen={false}
                    renderItem={(item) => (
                      <div>
                        <div style={{ marginBottom: 6 }}>
                          <span style={{
                            fontSize: 11, fontWeight: 600, padding: '3px 10px',
                            borderRadius: 6, background: 'rgba(139,92,246,0.15)',
                            color: '#a78bfa', textTransform: 'uppercase', letterSpacing: 1,
                          }}>{item.rule}</span>
                        </div>
                        <p style={{ fontSize: 14, color: '#cbd5e1', marginBottom: 6, lineHeight: 1.5 }}>{item.description}</p>
                        {item.fix && <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.5 }}>✏️ {item.fix}</p>}
                      </div>
                    )}
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 900px) {
          .tool-grid { grid-template-columns: 1fr !important; }
        }
        @keyframes spin { to { transform: rotate(360deg); } }
      `}</style>
    </section>
  );
}
