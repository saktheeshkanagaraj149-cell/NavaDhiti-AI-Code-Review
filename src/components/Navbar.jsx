import { useState, useEffect } from 'react';

const navLinks = ['Features', 'How It Works', 'Languages', 'About'];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const sectionMap = {
    'Features': 'features',
    'How It Works': 'how-it-works',
    'Languages': 'languages',
    'About': 'footer',
  };

  return (
    <nav style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 1000,
      transition: 'all 0.3s ease',
      background: scrolled ? 'rgba(15,23,42,0.85)' : 'transparent',
      backdropFilter: scrolled ? 'blur(20px)' : 'none',
      borderBottom: scrolled ? '1px solid rgba(59,130,246,0.15)' : '1px solid transparent',
    }}>
      <div className="container" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: 72 }}>
        {/* Logo */}
        <a href="#" onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          style={{ display: 'flex', alignItems: 'center', gap: 10, textDecoration: 'none', cursor: 'pointer' }}>
          <div style={{
            width: 36, height: 36, borderRadius: 10,
            background: 'linear-gradient(135deg, #3b82f6, #8b5cf6)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            fontSize: 20, boxShadow: '0 0 20px rgba(59,130,246,0.4)',
          }}>⚡</div>
          <span style={{ fontSize: 20, fontWeight: 700, color: '#f1f5f9', letterSpacing: '-0.5px' }}>
            NavaDhiti
          </span>
        </a>

        {/* Desktop nav links */}
        <ul style={{ display: 'flex', gap: 8, listStyle: 'none', margin: 0, padding: 0 }} className="nav-desktop">
          {navLinks.map(link => (
            <li key={link}>
              <button onClick={() => scrollTo(sectionMap[link])} style={{
                background: 'none', border: 'none', cursor: 'pointer',
                color: '#94a3b8', fontSize: 15, fontWeight: 500,
                fontFamily: "'Space Grotesk', sans-serif",
                padding: '8px 16px', borderRadius: 8,
                transition: 'color 0.2s, background 0.2s',
              }}
                onMouseOver={e => { e.target.style.color = '#f1f5f9'; e.target.style.background = 'rgba(59,130,246,0.08)'; }}
                onMouseOut={e => { e.target.style.color = '#94a3b8'; e.target.style.background = 'transparent'; }}>
                {link}
              </button>
            </li>
          ))}
        </ul>

        {/* CTA + Hamburger */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <button className="btn btn-primary" style={{ padding: '10px 22px', fontSize: 14 }}
            onClick={() => scrollTo('tool')}>
            Try It Free
          </button>
          <button id="hamburger-btn" onClick={() => setMenuOpen(!menuOpen)} style={{
            display: 'none', background: 'none', border: 'none',
            cursor: 'pointer', color: '#f1f5f9', fontSize: 24, padding: 4,
          }}>☰</button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div style={{
          background: 'rgba(15,23,42,0.97)', backdropFilter: 'blur(20px)',
          borderTop: '1px solid rgba(59,130,246,0.15)',
          padding: '16px 24px 24px',
        }}>
          {navLinks.map(link => (
            <button key={link} onClick={() => scrollTo(sectionMap[link])} style={{
              display: 'block', width: '100%', textAlign: 'left',
              background: 'none', border: 'none', cursor: 'pointer',
              color: '#94a3b8', fontSize: 16, fontWeight: 500,
              fontFamily: "'Space Grotesk', sans-serif",
              padding: '14px 0', borderBottom: '1px solid rgba(59,130,246,0.1)',
            }}>
              {link}
            </button>
          ))}
        </div>
      )}

      <style>{`
        @media (max-width: 768px) {
          .nav-desktop { display: none !important; }
          #hamburger-btn { display: flex !important; }
        }
      `}</style>
    </nav>
  );
}
