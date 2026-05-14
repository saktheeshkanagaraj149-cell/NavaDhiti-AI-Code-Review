const stats = [
  { icon: '⚡', label: 'Instant Analysis', desc: 'Results in seconds' },
  { icon: '🐛', label: 'Bug Detection', desc: 'Logic & syntax errors' },
  { icon: '📊', label: 'Quality Score', desc: 'Rated out of 10' },
  { icon: '🌐', label: '8+ Languages', desc: 'JS, Python, Java & more' },
];

export default function StatsStrip() {
  return (
    <div style={{
      background: 'rgba(30,41,59,0.5)',
      borderTop: '1px solid rgba(59,130,246,0.15)',
      borderBottom: '1px solid rgba(59,130,246,0.15)',
      backdropFilter: 'blur(12px)',
    }}>
      <div className="container">
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4, 1fr)',
          gap: 0,
        }}>
          {stats.map(({ icon, label, desc }, i) => (
            <div key={label} style={{
              display: 'flex', alignItems: 'center', gap: 14,
              padding: '28px 24px',
              borderRight: i < stats.length - 1 ? '1px solid rgba(59,130,246,0.12)' : 'none',
            }}>
              <div style={{
                width: 44, height: 44, borderRadius: 10,
                background: 'rgba(59,130,246,0.1)',
                border: '1px solid rgba(59,130,246,0.2)',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 22, flexShrink: 0,
              }}>{icon}</div>
              <div>
                <div style={{ fontSize: 15, fontWeight: 700, color: '#f1f5f9' }}>{label}</div>
                <div style={{ fontSize: 13, color: '#64748b', marginTop: 2 }}>{desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
      <style>{`
        @media (max-width: 768px) {
          .stats-grid { grid-template-columns: repeat(2, 1fr) !important; }
        }
      `}</style>
    </div>
  );
}
