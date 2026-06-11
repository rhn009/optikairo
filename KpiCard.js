import React, { useEffect, useRef, useState } from 'react';

function useCountUp(target, duration = 1200, start = true) {
  const [value, setValue] = useState(0);
  useEffect(() => {
    if (!start) return;
    const isFloat = target % 1 !== 0;
    let startTime = null;
    const step = (ts) => {
      if (!startTime) startTime = ts;
      const progress = Math.min((ts - startTime) / duration, 1);
      const ease = 1 - Math.pow(1 - progress, 3);
      const current = target * ease;
      setValue(isFloat ? parseFloat(current.toFixed(1)) : Math.floor(current));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }, [target, duration, start]);
  return value;
}

export function KpiCard({ label, value, suffix = '', change, changeDir = 'up', icon, gradColor, glowColor, onClick }) {
  const [visible, setVisible] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setVisible(true); }, { threshold: 0.3 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, []);

  const numericVal = parseFloat(String(value).replace(/[^0-9.]/g, ''));
  const prefix = String(value).startsWith('$') ? '$' : '';
  const animated = useCountUp(numericVal, 1200, visible);
  const displayVal = String(value).includes('.') ? animated.toFixed(1) : animated;

  const changeColor = changeDir === 'up' ? 'var(--green)' : 'var(--magenta)';

  return (
    <div ref={ref}
      className="card card-hover"
      onClick={onClick}
      style={{ cursor: onClick ? 'pointer' : 'default' }}
    >
      {/* Glow blob */}
      <div style={{
        position: 'absolute', top: -20, right: -20, width: 80, height: 80,
        borderRadius: '50%', background: glowColor || 'var(--cyan)',
        filter: 'blur(30px)', opacity: 0.12, pointerEvents: 'none',
      }} />

      {/* Icon */}
      <div style={{
        position: 'absolute', top: 16, right: 16,
        width: 36, height: 36, borderRadius: 8,
        background: glowColor ? `rgba(${glowColor}, 0.1)` : 'rgba(0,212,255,0.1)',
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        fontSize: 18,
      }}>{icon}</div>

      <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 10 }}>{label}</div>
      <div style={{
        fontSize: 30, fontWeight: 800, lineHeight: 1, marginBottom: 8,
        background: gradColor || 'var(--grad1)',
        WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
      }}>
        {prefix}{displayVal}{suffix}
      </div>
      {change && (
        <div style={{ fontSize: 12, color: changeColor, display: 'flex', alignItems: 'center', gap: 4 }}>
          {changeDir === 'up' ? '▲' : '▼'} {change}
        </div>
      )}
    </div>
  );
}

export function MetricBar({ label, value, max = 100, color = 'var(--grad1)' }) {
  const [animated, setAnimated] = useState(0);
  const ref = useRef(null);
  useEffect(() => {
    const obs = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setTimeout(() => setAnimated(value), 100);
      }
    }, { threshold: 0.5 });
    if (ref.current) obs.observe(ref.current);
    return () => obs.disconnect();
  }, [value]);

  return (
    <div ref={ref} style={{ marginBottom: 14 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 13 }}>
        <span style={{ color: 'var(--text2)' }}>{label}</span>
        <span style={{ fontWeight: 600, color: 'var(--text1)' }}>{value}/{max}</span>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${(animated / max) * 100}%`, background: color }} />
      </div>
    </div>
  );
}
