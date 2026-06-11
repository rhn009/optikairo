import React, { useEffect, useRef, useState } from 'react';
import { MetricBar } from '../components/KpiCard';
import { ProjectionChart } from '../components/Charts';

function SuccessRing({ percent = 87, size = 200 }) {
  const [animated, setAnimated] = useState(0);
  useEffect(() => {
    const timer = setTimeout(() => {
      let cur = 0;
      const interval = setInterval(() => {
        cur += 1.5;
        if (cur >= percent) { setAnimated(percent); clearInterval(interval); }
        else setAnimated(Math.floor(cur));
      }, 14);
      return () => clearInterval(interval);
    }, 300);
    return () => clearTimeout(timer);
  }, [percent]);

  const r = size / 2 - 14;
  const circumference = 2 * Math.PI * r;
  const offset = circumference - (circumference * animated) / 100;

  return (
    <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
      <svg width={size} height={size} style={{ transform: 'rotate(-90deg)' }}>
        <defs>
          <linearGradient id="ringGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00D4FF" />
            <stop offset="100%" stopColor="#7B2FFF" />
          </linearGradient>
          <filter id="ringGlow">
            <feGaussianBlur stdDeviation="3" result="blur" />
            <feComposite in="SourceGraphic" in2="blur" operator="over" />
          </filter>
        </defs>
        {/* Track */}
        <circle cx={size / 2} cy={size / 2} r={r}
          fill="none" stroke="#1E2D4E" strokeWidth={14} />
        {/* Glow ring */}
        <circle cx={size / 2} cy={size / 2} r={r}
          fill="none" stroke="url(#ringGrad)" strokeWidth={14}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 1.4s cubic-bezier(0.4,0,0.2,1)', filter: 'url(#ringGlow)' }}
        />
        {/* Outer pulse ring */}
        <circle cx={size / 2} cy={size / 2} r={r + 10}
          fill="none" stroke="rgba(0,212,255,0.1)" strokeWidth={2}
        />
      </svg>
      <div style={{ position: 'absolute', textAlign: 'center' }}>
        <div style={{
          fontSize: 38, fontWeight: 900,
          background: 'var(--grad1)', WebkitBackgroundClip: 'text',
          WebkitTextFillColor: 'transparent', backgroundClip: 'text', lineHeight: 1,
        }}>{animated}%</div>
        <div style={{ fontSize: 11, color: 'var(--text2)', marginTop: 4 }}>Probability</div>
      </div>
    </div>
  );
}

const PROJECTION_DATA = Array.from({ length: 18 }, (_, i) => ({
  day: i === 0 ? 'Now' : i === 5 ? '30d' : i === 11 ? '60d' : i === 17 ? '90d' : '',
  revenue: Math.round(200 + i * 130 + Math.sin(i / 2.5) * 40),
}));

export default function Predictions() {
  const [confAnimated, setConfAnimated] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => {
      let c = 0;
      const i = setInterval(() => {
        c += 1;
        if (c >= 94) { setConfAnimated(94); clearInterval(i); }
        else setConfAnimated(c);
      }, 14);
    }, 600);
    return () => clearTimeout(t);
  }, []);

  return (
    <div className="fade-in">
      <div className="mb-8">
        <h1 style={{ fontSize: 22, fontWeight: 700 }}>Product Success Predictions</h1>
        <p style={{ color: 'var(--text2)', marginTop: 4, fontSize: 14 }}>AI-computed probability scores with confidence metrics.</p>
      </div>

      <div className="grid-2 mb-20">
        {/* Success meter */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '32px 24px' }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: 24 }}>
            Success Probability
          </div>
          <SuccessRing percent={87} size={210} />
          <div style={{ marginTop: 24, width: '100%' }}>
            <div style={{ textAlign: 'center', marginBottom: 10 }}>
              <div style={{ fontSize: 12, color: 'var(--text2)', marginBottom: 5 }}>Confidence Level</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: 'var(--green)' }}>High — {confAnimated}%</div>
            </div>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${confAnimated}%`, background: 'var(--grad3)' }} />
            </div>
          </div>
          <div style={{ display: 'flex', gap: 8, marginTop: 20, flexWrap: 'wrap', justifyContent: 'center' }}>
            <span className="pill pill-green">Launch Ready</span>
            <span className="badge badge-cyan">AI Verified</span>
          </div>
        </div>

        {/* Breakdown */}
        <div className="card">
          <div className="section-title mb-20">Prediction Breakdown</div>
          <MetricBar label="Market Fit Score" value={88} color="var(--grad1)" />
          <MetricBar label="Demand Signal Strength" value={91} color="var(--grad2)" />
          <MetricBar label="Sentiment Alignment" value={78} color="var(--grad3)" />
          <MetricBar label="Pricing Competitiveness" value={82} color="linear-gradient(135deg,#FBB924,#FF8A00)" />
          <MetricBar label="Supply Chain Readiness" value={75} color="linear-gradient(135deg,#7B2FFF,#00D4FF)" />
          <MetricBar label="Risk-Adjusted Score" value={22} color="var(--grad2)" />

          <div style={{ marginTop: 16, padding: '12px 14px', background: 'var(--bg3)', borderRadius: 8, border: '1px solid var(--border)' }}>
            <div style={{ fontSize: 12, color: 'var(--text2)', marginBottom: 4 }}>AI Verdict</div>
            <div style={{ fontSize: 13, lineHeight: 1.6, color: 'var(--text1)' }}>
              Strong launch candidate. Demand signals are elevated, competitive moats are present, and risk factors remain below critical threshold.
            </div>
          </div>
        </div>
      </div>

      {/* Projection chart */}
      <div className="card mb-20">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
          <div>
            <div className="section-title">Revenue Projection — 90-Day Horizon</div>
            <div className="section-sub">Probability-weighted forecast trajectory</div>
          </div>
          <span className="badge badge-green">+18% above baseline</span>
        </div>
        <div style={{ height: 240 }}>
          <ProjectionChart data={PROJECTION_DATA} />
        </div>
      </div>

      {/* Target tiles */}
      <div className="grid-3">
        {[
          { period: '30-Day Target', value: '$680K', grade: 'On track', pill: 'pill-green', color: 'var(--grad1)' },
          { period: '60-Day Target', value: '$1.5M', grade: 'High confidence', pill: 'pill-cyan', color: 'var(--grad2)' },
          { period: '90-Day Target', value: '$2.4M', grade: 'Best scenario', pill: 'pill-green', color: 'var(--grad3)' },
        ].map((t, i) => (
          <div key={i} className="card" style={{ textAlign: 'center', padding: 24 }}>
            <div style={{ fontSize: 11, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 10 }}>{t.period}</div>
            <div style={{ fontSize: 30, fontWeight: 800, background: t.color, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text', marginBottom: 10 }}>{t.value}</div>
            <span className={`pill ${t.pill}`}>{t.grade}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
