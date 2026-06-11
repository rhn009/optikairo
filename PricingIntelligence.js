import React, { useState, useMemo } from 'react';
import { ProfitLineChart } from '../components/Charts';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, ReferenceDot
} from 'recharts';

const TOOLTIP_STYLE = {
  contentStyle: { background: '#111827', border: '1px solid #1E2D4E', borderRadius: 8, fontSize: 12, color: '#F0F4FF' },
  cursor: { stroke: 'rgba(255,255,255,0.06)' },
};

function calcDemand(price, adSpend, stock) {
  const base = 600;
  const priceEffect = Math.pow(50 / price, 1.3);
  const adEffect = Math.sqrt(adSpend / 22000);
  return Math.min(Math.round(base * priceEffect * adEffect), stock);
}

export default function PricingIntelligence() {
  const [price, setPrice]     = useState(50);
  const [adSpend, setAdSpend] = useState(22000);
  const [stock, setStock]     = useState(500);

  const demand   = calcDemand(price, adSpend, stock);
  const revenue  = demand * price;
  const cogs     = demand * 15;
  const profit   = revenue - cogs - adSpend;
  const margin   = revenue > 0 ? ((profit / revenue) * 100).toFixed(1) : 0;

  const demandCurveData = useMemo(() =>
    Array.from({ length: 21 }, (_, i) => {
      const p = 20 + i * 5;
      return { price: p, demand: calcDemand(p, adSpend, stock), current: p === price };
    }), [adSpend, stock, price]);

  const profitData = useMemo(() =>
    Array.from({ length: 21 }, (_, i) => {
      const p = 20 + i * 5;
      const d = calcDemand(p, adSpend, stock);
      return { price: p, profit: d * p - d * 15 - adSpend, current: p === price };
    }), [adSpend, stock, price]);

  return (
    <div className="fade-in">
      <div className="mb-8">
        <h1 style={{ fontSize: 22, fontWeight: 700 }}>Pricing Intelligence</h1>
        <p style={{ color: 'var(--text2)', marginTop: 4, fontSize: 14 }}>Simulate price changes and model their impact on demand, revenue, and profit.</p>
      </div>

      <div className="grid-2 mb-20">
        {/* Simulator */}
        <div className="card">
          <div className="section-title mb-20">Price Simulator</div>

          {[
            { label: 'Product Price', val: `$${price}.99`, color: 'var(--cyan)', min: 20, max: 120, step: 1, value: price, set: setPrice },
            { label: 'Monthly Ad Spend', val: `$${adSpend.toLocaleString()}`, color: 'var(--violet)', min: 2000, max: 100000, step: 1000, value: adSpend, set: setAdSpend },
            { label: 'Stock Level (units)', val: `${stock}`, color: 'var(--green)', min: 50, max: 2000, step: 50, value: stock, set: setStock },
          ].map(s => (
            <div key={s.label} style={{ marginBottom: 20 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 7, fontSize: 13 }}>
                <span style={{ color: 'var(--text2)' }}>{s.label}</span>
                <span style={{ fontWeight: 600, color: s.color }}>{s.val}</span>
              </div>
              <input type="range" min={s.min} max={s.max} step={s.step} value={s.value}
                onChange={e => s.set(+e.target.value)} />
            </div>
          ))}

          <div style={{ height: 1, background: 'var(--border)', margin: '4px 0 18px' }} />

          <div className="grid-3" style={{ gap: 12, textAlign: 'center' }}>
            {[
              { label: 'Est. Demand', val: demand, suffix: ' units/mo', color: 'var(--cyan)' },
              { label: 'Revenue', val: `$${revenue.toLocaleString()}`, suffix: '/mo', color: 'var(--violet)' },
              { label: 'Profit', val: `$${profit.toLocaleString()}`, suffix: '/mo', color: profit >= 0 ? 'var(--green)' : 'var(--magenta)' },
            ].map((s, i) => (
              <div key={i} style={{ background: 'var(--bg3)', borderRadius: 10, padding: '14px 8px', border: '1px solid var(--border)' }}>
                <div style={{ fontSize: 10, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--text2)', marginBottom: 6 }}>{s.label}</div>
                <div style={{ fontSize: 18, fontWeight: 700, color: s.color }}>{s.val}</div>
                <div style={{ fontSize: 11, color: 'var(--text3)' }}>{s.suffix}</div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 14, padding: '10px 14px', background: `rgba(0,229,160,0.06)`, borderRadius: 8, border: '1px solid rgba(0,229,160,0.15)' }}>
            <div style={{ fontSize: 12, color: 'var(--green)', fontWeight: 600, marginBottom: 3 }}>Profit Margin</div>
            <div style={{ fontSize: 20, fontWeight: 700, color: parseFloat(margin) >= 30 ? 'var(--green)' : 'var(--amber)' }}>{margin}%</div>
            <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 2 }}>
              {parseFloat(margin) >= 35 ? 'Excellent — above industry benchmark' :
               parseFloat(margin) >= 20 ? 'Healthy — within typical range' : 'Below target — consider reducing costs'}
            </div>
          </div>
        </div>

        {/* Demand curve */}
        <div className="card">
          <div className="section-title mb-16">Demand Curve</div>
          <div style={{ height: 280 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={demandCurveData}>
                <CartesianGrid stroke="rgba(255,255,255,0.05)" strokeDasharray="3 3" />
                <XAxis dataKey="price" tick={{ fill: '#8B9CC8', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={v => `$${v}`} />
                <YAxis tick={{ fill: '#8B9CC8', fontSize: 11 }} axisLine={false} tickLine={false} />
                <Tooltip {...TOOLTIP_STYLE} labelFormatter={v => `Price: $${v}`} formatter={v => [v, 'Est. Demand']} />
                <Line type="monotone" dataKey="demand" stroke="#7B2FFF" strokeWidth={2.5} dot={(props) => {
                  const { cx, cy, payload } = props;
                  if (payload.current) return <circle key={cx} cx={cx} cy={cy} r={7} fill="#00D4FF" stroke="#060912" strokeWidth={2} />;
                  return <circle key={cx} cx={cx} cy={cy} r={2} fill="#7B2FFF" />;
                }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <div style={{ textAlign: 'center', marginTop: 10, fontSize: 12, color: 'var(--text2)' }}>
            <span style={{ display: 'inline-block', width: 10, height: 10, borderRadius: '50%', background: 'var(--cyan)', marginRight: 6, verticalAlign: 'middle' }} />
            Current price: <strong style={{ color: 'var(--cyan)' }}>${price}.99</strong> → {demand} units/month
          </div>
        </div>
      </div>

      {/* Profit chart */}
      <div className="card mb-20">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
          <div>
            <div className="section-title">Profit Across Price Range</div>
            <div className="section-sub">Monthly profit projection for $20–$120 price points</div>
          </div>
          <span className="badge badge-cyan">Interactive</span>
        </div>
        <div style={{ height: 220 }}>
          <ProfitLineChart data={profitData} />
        </div>
      </div>

      {/* Price recommendation */}
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 16 }}>
        {[
          { title: 'Budget Penetration', price: '$32–38', note: 'Maximize volume, thin margin', icon: '⬆', color: 'var(--amber)' },
          { title: 'Optimal Balance', price: '$46–56', note: 'Best profit/demand equilibrium — AI recommended', icon: '⬡', color: 'var(--cyan)', featured: true },
          { title: 'Premium Position', price: '$70–85', note: 'Maximum margin, lower volume', icon: '★', color: 'var(--violet)' },
        ].map((r, i) => (
          <div key={i} className="card" style={{ border: r.featured ? '1px solid rgba(0,212,255,0.3)' : undefined, padding: 20 }}>
            <div style={{ fontSize: 22, marginBottom: 10 }}>{r.icon}</div>
            <div style={{ fontSize: 14, fontWeight: 600, marginBottom: 6 }}>{r.title}</div>
            <div style={{ fontSize: 24, fontWeight: 800, color: r.color, marginBottom: 8 }}>{r.price}</div>
            <div style={{ fontSize: 12, color: 'var(--text2)', lineHeight: 1.5 }}>{r.note}</div>
            {r.featured && <span className="badge badge-cyan" style={{ marginTop: 10, display: 'inline-flex' }}>⬡ AI Pick</span>}
          </div>
        ))}
      </div>
    </div>
  );
}
