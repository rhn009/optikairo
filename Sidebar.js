import React from 'react';

const NAV_ITEMS = [
  { group: 'Main' },
  { id: 'dashboard',   icon: '⊞', label: 'Dashboard' },
  { id: 'analysis',    icon: '⬡', label: 'AI Analysis', badge: 'New' },
  { id: 'predictions', icon: '◎', label: 'Predictions' },
  { group: 'Insights' },
  { id: 'sentiment',   icon: '☺', label: 'Sentiment Analysis' },
  { id: 'competitors', icon: '⚔', label: 'Competitor Tracking' },
  { id: 'pricing',     icon: '$', label: 'Pricing Intelligence' },
  { group: 'Output' },
  { id: 'reports',     icon: '≡', label: 'Reports' },
  { id: 'settings',    icon: '⚙', label: 'Settings' },
];

export default function Sidebar({ activePage, setActivePage, collapsed, setCollapsed }) {
  return (
    <aside style={{
      width: collapsed ? 'var(--sidebar-collapsed)' : 'var(--sidebar-width)',
      minWidth: collapsed ? 'var(--sidebar-collapsed)' : 'var(--sidebar-width)',
      background: 'var(--bg1)',
      borderRight: '1px solid var(--border)',
      display: 'flex', flexDirection: 'column',
      transition: 'width 0.3s cubic-bezier(0.4,0,0.2,1), min-width 0.3s',
      overflow: 'hidden', position: 'relative', zIndex: 10, flexShrink: 0,
    }}>
      {/* Header */}
      <div style={{
        padding: '16px', display: 'flex', alignItems: 'center', gap: 10,
        borderBottom: '1px solid var(--border)', minHeight: 64, flexShrink: 0,
      }}>
        <div style={{
          width: 32, height: 32, borderRadius: 8, flexShrink: 0,
          background: 'var(--grad1)', display: 'flex', alignItems: 'center',
          justifyContent: 'center', fontSize: 16, fontWeight: 900, color: '#fff',
        }}>⬡</div>
        {!collapsed && (
          <div style={{ overflow: 'hidden', whiteSpace: 'nowrap' }}>
            <div className="text-grad1" style={{ fontSize: 15, fontWeight: 800, lineHeight: 1.2 }}>Optikairo</div>
            <div style={{ fontSize: 10, color: 'var(--text3)', marginTop: 1 }}>Intelligence Platform</div>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav style={{ flex: 1, padding: '12px 8px', overflowY: 'auto', overflowX: 'hidden' }}>
        {NAV_ITEMS.map((item, idx) => {
          if (item.group) {
            return (
              <div key={idx} style={{
                fontSize: 10, fontWeight: 600, color: 'var(--text3)',
                textTransform: 'uppercase', letterSpacing: '0.08em',
                padding: '8px 8px 4px',
                opacity: collapsed ? 0 : 1,
                transition: 'opacity 0.2s',
                whiteSpace: 'nowrap',
              }}>{item.group}</div>
            );
          }
          const isActive = activePage === item.id;
          return (
            <div
              key={item.id}
              onClick={() => setActivePage(item.id)}
              style={{
                display: 'flex', alignItems: 'center', gap: 10,
                padding: '9px 8px', borderRadius: 8,
                cursor: 'pointer', marginBottom: 2,
                background: isActive ? 'rgba(0,212,255,0.08)' : 'transparent',
                border: isActive ? '1px solid rgba(0,212,255,0.18)' : '1px solid transparent',
                transition: 'all 0.18s ease',
                position: 'relative',
              }}
              onMouseEnter={e => { if (!isActive) e.currentTarget.style.background = 'var(--bg3)'; }}
              onMouseLeave={e => { if (!isActive) e.currentTarget.style.background = 'transparent'; }}
            >
              <div style={{
                width: 28, height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center',
                borderRadius: 6, fontSize: 16, flexShrink: 0,
                color: isActive ? 'var(--cyan)' : 'var(--text2)',
                transition: 'color 0.18s',
              }}>{item.icon}</div>

              {!collapsed && (
                <>
                  <span style={{
                    fontSize: 13, fontWeight: isActive ? 500 : 400,
                    color: isActive ? 'var(--text1)' : 'var(--text2)',
                    whiteSpace: 'nowrap', overflow: 'hidden', flex: 1,
                    transition: 'color 0.18s',
                  }}>{item.label}</span>
                  {item.badge && (
                    <span style={{
                      fontSize: 9, fontWeight: 700, padding: '2px 6px',
                      borderRadius: 10, background: 'var(--cyan)', color: '#000',
                    }}>{item.badge}</span>
                  )}
                </>
              )}

              {/* Active glow line */}
              {isActive && (
                <div style={{
                  position: 'absolute', left: 0, top: '20%', bottom: '20%',
                  width: 3, borderRadius: 2, background: 'var(--cyan)',
                }} />
              )}
            </div>
          );
        })}
      </nav>

      {/* Collapse toggle */}
      <div
        onClick={() => setCollapsed(c => !c)}
        style={{
          padding: '12px 8px', borderTop: '1px solid var(--border)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', color: 'var(--text2)',
          transition: 'color 0.2s', fontSize: 18, flexShrink: 0,
        }}
        onMouseEnter={e => e.currentTarget.style.color = 'var(--cyan)'}
        onMouseLeave={e => e.currentTarget.style.color = 'var(--text2)'}
      >
        {collapsed ? '⟩' : '⟨'}
      </div>
    </aside>
  );
}
