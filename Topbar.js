import React, { useState } from 'react';

export default function Topbar({ title, onBackToLanding }) {
  const [hasNotif] = useState(true);

  return (
    <header style={{
      height: 'var(--topbar-height)',
      background: 'var(--bg1)',
      borderBottom: '1px solid var(--border)',
      display: 'flex', alignItems: 'center',
      padding: '0 24px', gap: 16, flexShrink: 0,
    }}>
      <div style={{ flex: 1, fontSize: 17, fontWeight: 600 }}>{title}</div>

      {/* Search */}
      <div style={{
        display: 'flex', alignItems: 'center', gap: 8,
        background: 'var(--bg2)', border: '1px solid var(--border)',
        borderRadius: 8, padding: '7px 14px',
        color: 'var(--text3)', fontSize: 13, minWidth: 200,
      }}>
        <span>🔍</span>
        <input
          placeholder="Search anything..."
          style={{
            background: 'transparent', border: 'none', outline: 'none',
            color: 'var(--text2)', fontSize: 13, flex: 1,
          }}
        />
      </div>

      {/* Notif */}
      <div style={{ position: 'relative' }}>
        <div style={{
          width: 36, height: 36, background: 'var(--bg2)', border: '1px solid var(--border)',
          borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', fontSize: 16, color: 'var(--text2)',
          transition: 'all 0.2s',
        }}
          onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--cyan)'; e.currentTarget.style.color = 'var(--cyan)'; }}
          onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text2)'; }}
        >🔔</div>
        {hasNotif && (
          <div style={{
            position: 'absolute', top: 6, right: 6,
            width: 7, height: 7, borderRadius: '50%',
            background: 'var(--magenta)', border: '1.5px solid var(--bg1)',
          }} />
        )}
      </div>

      {/* Back to landing */}
      <div
        onClick={onBackToLanding}
        style={{
          width: 36, height: 36, background: 'var(--bg2)', border: '1px solid var(--border)',
          borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center',
          cursor: 'pointer', fontSize: 15, color: 'var(--text2)',
          transition: 'all 0.2s',
        }}
        onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--cyan)'; e.currentTarget.style.color = 'var(--cyan)'; }}
        onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border)'; e.currentTarget.style.color = 'var(--text2)'; }}
        title="Back to Landing"
      >⟵</div>

      {/* Avatar */}
      <div style={{
        width: 36, height: 36, borderRadius: '50%',
        background: 'var(--grad2)', display: 'flex', alignItems: 'center',
        justifyContent: 'center', fontWeight: 700, fontSize: 13, cursor: 'pointer',
      }}>RK</div>
    </header>
  );
}
