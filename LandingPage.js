import React, { useEffect, useRef, useState } from 'react';

function Particle({ style }) {
  return <div style={{
    position: 'absolute', borderRadius: '50%', pointerEvents: 'none',
    ...style,
  }} />;
}

function NeuralCanvas() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const W = canvas.width = 320;
    const H = canvas.height = 320;
    const nodes = Array.from({ length: 18 }, (_, i) => ({
      x: 80 + Math.cos((i / 18) * Math.PI * 2) * (50 + Math.random() * 90),
      y: 80 + Math.sin((i / 18) * Math.PI * 2) * (50 + Math.random() * 90),
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: 3 + Math.random() * 4,
      pulse: Math.random() * Math.PI * 2,
    }));

    let frame;
    const draw = () => {
      ctx.clearRect(0, 0, W, H);
      nodes.forEach(n => {
        n.x += n.vx; n.y += n.vy; n.pulse += 0.03;
        if (n.x < 20 || n.x > W - 20) n.vx *= -1;
        if (n.y < 20 || n.y > H - 20) n.vy *= -1;
      });
      nodes.forEach((a, i) => {
        nodes.forEach((b, j) => {
          if (j <= i) return;
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 120) {
            const alpha = (1 - d / 120) * 0.4;
            const grad = ctx.createLinearGradient(a.x, a.y, b.x, b.y);
            grad.addColorStop(0, `rgba(0,212,255,${alpha})`);
            grad.addColorStop(1, `rgba(123,47,255,${alpha})`);
            ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
            ctx.strokeStyle = grad; ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        });
      });
      nodes.forEach(n => {
        const r = n.r + Math.sin(n.pulse) * 1.5;
        const grad = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, r * 3);
        grad.addColorStop(0, 'rgba(0,212,255,0.9)');
        grad.addColorStop(0.5, 'rgba(123,47,255,0.4)');
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.beginPath(); ctx.arc(n.x, n.y, r * 3, 0, Math.PI * 2);
        ctx.fillStyle = grad; ctx.fill();
        ctx.beginPath(); ctx.arc(n.x, n.y, r, 0, Math.PI * 2);
        ctx.fillStyle = '#00D4FF'; ctx.fill();
      });
      frame = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <canvas ref={canvasRef}
      style={{ width: 280, height: 280, opacity: 0.85 }}
      width={320} height={320}
    />
  );
}

const PARTICLES = Array.from({ length: 50 }, (_, i) => ({
  id: i,
  left: `${Math.random() * 100}%`,
  size: 1 + Math.random() * 2.5,
  duration: 8 + Math.random() * 14,
  delay: Math.random() * 12,
  color: ['#00D4FF', '#7B2FFF', '#FF2D78', '#00E5A0'][Math.floor(Math.random() * 4)],
}));

const FLOAT_CARDS = [
  { label: 'Success Score', value: '87%', color: 'var(--cyan)', delay: '0s' },
  { label: 'Revenue Forecast', value: '$2.4M', color: 'var(--violet)', delay: '0.8s' },
  { label: 'Market Demand', value: '↑ 34%', color: 'var(--green)', delay: '1.6s' },
];

export default function LandingPage({ onEnter }) {
  const [leaving, setLeaving] = useState(false);

  const handleEnter = () => {
    setLeaving(true);
    setTimeout(onEnter, 550);
  };

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'var(--bg0)',
      zIndex: 300, display: 'flex', flexDirection: 'column',
      alignItems: 'center', justifyContent: 'center',
      textAlign: 'center', padding: '24px', overflow: 'hidden',
      transition: 'opacity 0.55s ease',
      opacity: leaving ? 0 : 1,
    }}>
      {/* Particles */}
      {PARTICLES.map(p => (
        <div key={p.id} style={{
          position: 'absolute',
          left: p.left,
          width: p.size, height: p.size,
          borderRadius: '50%',
          background: p.color,
          opacity: 0,
          animation: `driftUp ${p.duration}s ${p.delay}s linear infinite`,
        }} />
      ))}

      <style>{`
        @keyframes driftUp {
          0% { transform: translateY(100vh); opacity: 0; }
          10% { opacity: 0.7; }
          90% { opacity: 0.7; }
          100% { transform: translateY(-80px); opacity: 0; }
        }
        @keyframes heroSlide {
          from { opacity: 0; transform: translateY(24px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>

      <div style={{ position: 'relative', zIndex: 1, maxWidth: 900, width: '100%' }}>
        {/* Logo */}
        <div className="slide-up-1" style={{ fontSize: 13, fontWeight: 700, letterSpacing: '0.2em', color: 'var(--cyan)', textTransform: 'uppercase', marginBottom: 16 }}>
          ⬡ &nbsp;OPTIKAIRO &nbsp;·&nbsp; PRODUCT SUCCESS INTELLIGENCE
        </div>

        <h1 className="slide-up-2" style={{
          fontSize: 'clamp(30px, 5.5vw, 58px)', fontWeight: 900,
          lineHeight: 1.1, marginBottom: 20, color: 'var(--text1)',
        }}>
          Predict Product Success<br />
          <span className="text-grad1">Before the Market Does</span>
        </h1>

        <p className="slide-up-3" style={{
          fontSize: 16, color: 'var(--text2)', maxWidth: 560,
          lineHeight: 1.8, marginBottom: 36, margin: '0 auto 36px',
        }}>
          AI-powered analytics that forecast product performance, decode market sentiment,
          and give your e-commerce business an unfair competitive advantage.
        </p>

        <div className="slide-up-4" style={{ display: 'flex', gap: 12, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 48 }}>
          <button className="btn btn-primary glow-pulse" style={{ fontSize: 15, padding: '12px 32px' }} onClick={handleEnter}>
            Launch Dashboard &nbsp;→
          </button>
          <button className="btn btn-secondary" style={{ fontSize: 15, padding: '12px 28px' }}>
            Watch Demo
          </button>
        </div>

        {/* Floating stats */}
        <div className="slide-up-5" style={{ display: 'flex', gap: 16, justifyContent: 'center', flexWrap: 'wrap', marginBottom: 40 }}>
          {FLOAT_CARDS.map((c, i) => (
            <div key={i} className={`float-${i + 1}`} style={{
              background: 'var(--card)', border: '1px solid var(--border2)',
              borderRadius: 14, padding: '14px 22px', minWidth: 140, textAlign: 'left',
            }}>
              <div style={{ fontSize: 11, color: 'var(--text2)', textTransform: 'uppercase', letterSpacing: '0.06em', marginBottom: 6 }}>{c.label}</div>
              <div style={{ fontSize: 24, fontWeight: 800, color: c.color }}>{c.value}</div>
            </div>
          ))}
        </div>

        {/* Neural canvas */}
        <div className="slide-up-6" style={{ display: 'flex', justifyContent: 'center', opacity: 0.7 }}>
          <NeuralCanvas />
        </div>

        <div style={{ marginTop: 12, fontSize: 12, color: 'var(--text3)' }}>
          Trusted by 2,400+ e-commerce teams · AI-powered · Real-time intelligence
        </div>
      </div>
    </div>
  );
}
