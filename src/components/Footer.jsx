export default function Footer() {
  const cols = [
    {
      title: 'Product',
      links: [
        { label: 'Features', href: '#features' },
        { label: 'How It Works', href: '#how-it-works' },
        { label: 'Languages', href: '#languages' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { label: 'GitHub', href: 'https://github.com' },
        { label: 'Documentation', href: '#' },
        { label: 'Report Bug', href: '#' },
      ],
    },
    {
      title: 'Connect',
      links: [
        { label: 'LinkedIn', href: 'https://linkedin.com' },
        { label: 'Twitter', href: 'https://twitter.com' },
        { label: 'Email', href: 'mailto:hello@navadhiti.dev' },
      ],
    },
  ];

  const scrollTo = (id) => {
    if (id.startsWith('#')) {
      const el = document.getElementById(id.slice(1));
      el?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <footer id="footer" style={{
      background: '#0a1020',
      borderTop: '1px solid rgba(59,130,246,0.12)',
      paddingTop: 64,
    }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 48, marginBottom: 48 }}>
          {/* Brand column */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{
                width: 36, height: 36, borderRadius: 10,
                background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 18,
              }}>⚡</div>
              <span style={{ fontSize: 18, fontWeight: 700, color: '#f1f5f9' }}>NavaDhiti</span>
            </div>
            <p style={{ fontSize: 14, color: '#475569', lineHeight: 1.75, maxWidth: 280, marginBottom: 24 }}>
              Built for engineering students. AI-powered code review that makes you a better developer — instantly.
            </p>
            <div style={{ display: 'flex', gap: 10 }}>
              {[
                { icon: '🐙', href: 'https://github.com' },
                { icon: '🐦', href: 'https://twitter.com' },
                { icon: '💼', href: 'https://linkedin.com' },
              ].map(({ icon, href }) => (
                <a key={href} href={href} target="_blank" rel="noopener noreferrer" style={{
                  width: 38, height: 38, borderRadius: 8,
                  background: 'rgba(59,130,246,0.08)',
                  border: '1px solid rgba(59,130,246,0.2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  fontSize: 16, textDecoration: 'none', transition: 'all 0.2s',
                }}
                  onMouseOver={e => { e.currentTarget.style.background = 'rgba(59,130,246,0.2)'; e.currentTarget.style.borderColor = 'rgba(59,130,246,0.5)'; }}
                  onMouseOut={e => { e.currentTarget.style.background = 'rgba(59,130,246,0.08)'; e.currentTarget.style.borderColor = 'rgba(59,130,246,0.2)'; }}>
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Link columns */}
          {cols.map(({ title, links }) => (
            <div key={title}>
              <h4 style={{ fontSize: 13, fontWeight: 700, letterSpacing: 1.5, textTransform: 'uppercase', color: '#64748b', marginBottom: 20 }}>
                {title}
              </h4>
              <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12 }}>
                {links.map(({ label, href }) => (
                  <li key={label}>
                    {href.startsWith('#') ? (
                      <button onClick={() => scrollTo(href)} style={{
                        background: 'none', border: 'none', cursor: 'pointer', padding: 0,
                        fontSize: 14, color: '#475569', fontFamily: "'Space Grotesk', sans-serif",
                        transition: 'color 0.2s',
                      }}
                        onMouseOver={e => e.target.style.color = '#94a3b8'}
                        onMouseOut={e => e.target.style.color = '#475569'}>
                        {label}
                      </button>
                    ) : (
                      <a href={href} target="_blank" rel="noopener noreferrer" style={{
                        fontSize: 14, color: '#475569', textDecoration: 'none', transition: 'color 0.2s',
                      }}
                        onMouseOver={e => e.target.style.color = '#94a3b8'}
                        onMouseOut={e => e.target.style.color = '#475569'}>
                        {label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div style={{
          borderTop: '1px solid rgba(59,130,246,0.08)',
          padding: '24px 0',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          flexWrap: 'wrap', gap: 16,
        }}>
          <span style={{ fontSize: 13, color: '#334155' }}>
            © 2026 NavaDhiti. Built with ❤️ by Saktheesh for Indian engineering students.
          </span>
          <div style={{ display: 'flex', gap: 24 }}>
            {['Privacy Policy', 'Terms of Use'].map(item => (
              <a key={item} href="#" style={{ fontSize: 13, color: '#334155', textDecoration: 'none' }}
                onMouseOver={e => e.target.style.color = '#94a3b8'}
                onMouseOut={e => e.target.style.color = '#334155'}>
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
          .footer-brand { grid-column: 1 / -1 !important; }
        }
      `}</style>
    </footer>
  );
}
