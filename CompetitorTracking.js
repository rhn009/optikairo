import React from 'react';
import { CompetitorRadarChart } from '../components/Charts';

const COMPETITORS = [
  {
    name: 'TechVault',    initials: 'TV', color: 'var(--magenta)', bg: 'rgba(255,45,120,0.1)',
    rating: '4.3', reviews: '2,847',    threat: 'High', threatClass: 'pill-red',
    price: '$52.99', share: 28, sharePct: 28, skus: 143, adSpend: '$45K/mo',
    pros: ['Fast delivery', 'Strong brand'],
    cons: ['Higher price', 'Fewer SKUs than NexaStore'],
    shareColor: 'var(--magenta)',
  },
  {
    name: 'Your Product',  initials: '⬡', color: 'var(--cyan)', bg: 'rgba(0,212,255,0.1)',
    rating: '4.6', reviews: '1,204',    threat: 'You', threatClass: 'pill-green',
    price: '$49.99', share: 22, sharePct: 22, skus: 87, adSpend: '$22K/mo',
    pros: ['Best-in-class ratings', 'Fast growing'],
    cons: ['Lower ad spend', 'Smaller SKU range'],
    shareColor: 'var(--cyan)',
    featured: true,
  },
  {
    name: 'NexaStore',     initials: 'NX', color: 'var(--amber)', bg: 'rgba(251,185,36,0.1)',
    rating: '4.1', reviews: '5,621',   threat: 'Medium', threatClass: 'pill-amber',
    price: '$44.99', share: 35, sharePct: 35, skus: 312, adSpend: '$78K/mo',
    pros: ['Lowest price', 'Widest selection'],
    cons: ['Lower ratings', 'High return rate'],
    shareColor: 'var(--amber)',
  },
  {
    name: 'BudgetBuy',     initials: 'BB', color: 'var(--text2)', bg: 'rgba(139,156,200,0.1)',
    rating: '3.7', reviews: '8,340',   threat: 'Low', threatClass: 'pill-purple',
    price: '$32.99', share: 10, sharePct: 10, skus: 220, adSpend: '$12K/mo',
    pros: ['Cheapest option'],
    cons: ['Poor quality perception', 'High churn'],
    shareColor: 'var(--text3)',
  },
  {
    name: 'PremiumX',      initials: 'PX', color: 'var(--violet)', bg: 'rgba(123,47,255,0.1)',
    rating: '4.4', reviews: '980',     threat: 'Low', threatClass: 'pill-purple',
    price: '$79.99', share: 5, sharePct: 5, skus: 34, adSpend: '$18K/mo',
    pros: ['Premium positioning', 'Loyal niche'],
    cons: ['Very small market share', 'High price barrier'],
    shareColor: 'var(--violet)',
  },
];

const RADAR_DATA = [
  { metric: 'Price',      ours: 75, techvault: 65, nexastore: 85 },
  { metric: 'Rating',     ours: 92, techvault: 78, nexastore: 70 },
  { metric: 'Share',      ours: 44, techvault: 56, nexastore: 70 },
  { metric: 'Ad Spend',   ours: 40, techvault: 60, nexastore: 90 },
  { metric: 'SKU Range',  ours: 50, techvault: 65, nexastore: 95 },
  { metric: 'Sentiment',  ours: 88, techvault: 74, nexastore: 66 },
];

export default function CompetitorTracking() {
  return (
    <div className="fade-in">
      <div className="mb-8">
        <h1 style={{ fontSize: 22, fontWeight: 700 }}>Competitor Tracking</h1>
        <p style={{ color: 'var(--text2)', marginTop: 4, fontSize: 14 }}>Real-time competitive intelligence across your market.</p>
      </div>

      {/* Competitor cards */}
      <div className="grid-3 mb-20" style={{ gridTemplateColumns: 'repeat(3,1fr)' }}>
        {COMPETITORS.slice(0, 3).map((c, i) => (
          <div key={i} className="card card-hover" style={{ border: c.featured ? '1px solid rgba(0,212,255,0.3)' : undefined }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 16 }}>
              <div style={{
                width: 42, height: 42, borderRadius: 10, flexShrink: 0,
                background: c.bg, display: 'flex', alignItems: 'center',
                justifyContent: 'center', fontSize: 16, fontWeight: 700, color: c.color,
              }}>{c.initials}</div>
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 15 }}>{c.name}</div>
                <div style={{ fontSize: 12, color: 'var(--text2)' }}>★ {c.rating} · {c.reviews} reviews</div>
              </div>
              <span className={`pill ${c.threatClass}`}>{c.threat}</span>
            </div>

            {[
              ['Avg Price', c.price],
              ['SKU Count', c.skus],
              ['Ad Spend (est)', c.adSpend],
            ].map(([lbl, val]) => (
              <div key={lbl} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '1px solid var(--border)', fontSize: 13 }}>
                <span style={{ color: 'var(--text2)' }}>{lbl}</span>
                <span style={{ fontWeight: 500 }}>{val}</span>
              </div>
            ))}

            <div style={{ padding: '8px 0', fontSize: 13 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 5 }}>
                <span style={{ color: 'var(--text2)' }}>Market Share</span>
                <span style={{ fontWeight: 600, color: c.shareColor }}>{c.share}%</span>
              </div>
              <div style={{ height: 5, background: 'var(--border)', borderRadius: 3, overflow: 'hidden' }}>
                <div style={{ height: '100%', width: `${c.sharePct}%`, background: c.shareColor, borderRadius: 3, transition: 'width 1.2s ease' }} />
              </div>
            </div>

            <div style={{ marginTop: 12, display: 'flex', flexWrap: 'wrap', gap: 5 }}>
              {c.pros.map((p, j) => (
                <span key={j} style={{ fontSize: 11, padding: '2px 8px', borderRadius: 20, background: 'var(--green-dim)', color: 'var(--green)', border: '1px solid rgba(0,229,160,0.15)' }}>✓ {p}</span>
              ))}
              {c.cons.map((p, j) => (
                <span key={j} style={{ fontSize: 11, padding: '2px 8px', borderRadius: 20, background: 'var(--magenta-dim)', color: 'var(--magenta)', border: '1px solid rgba(255,45,120,0.15)' }}>✗ {p}</span>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* More competitors */}
      <div className="grid-2 mb-20">
        {COMPETITORS.slice(3).map((c, i) => (
          <div key={i} className="card card-hover" style={{ display: 'flex', gap: 14, alignItems: 'center' }}>
            <div style={{ width: 38, height: 38, borderRadius: 9, background: c.bg, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 14, fontWeight: 700, color: c.color, flexShrink: 0 }}>{c.initials}</div>
            <div style={{ flex: 1 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 4 }}>
                <span style={{ fontWeight: 600 }}>{c.name}</span>
                <span className={`pill ${c.threatClass}`}>{c.threat}</span>
              </div>
              <div style={{ fontSize: 12, color: 'var(--text2)' }}>★ {c.rating} · {c.price} avg · {c.share}% market share</div>
            </div>
          </div>
        ))}
      </div>

      {/* Radar comparison */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
          <div>
            <div className="section-title">Competitive Radar</div>
            <div className="section-sub">Multi-dimension comparison: You vs Top 2 competitors</div>
          </div>
        </div>
        <div style={{ display: 'flex', gap: 20, marginBottom: 12, flexWrap: 'wrap' }}>
          {[['Your Product', '#00D4FF'], ['TechVault', '#FF2D78'], ['NexaStore', '#FBB924']].map(([n, c]) => (
            <span key={n} style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12, color: 'var(--text2)' }}>
              <span style={{ width: 12, height: 3, background: c, display: 'inline-block', borderRadius: 2 }} />{n}
            </span>
          ))}
        </div>
        <div style={{ height: 300 }}>
          <CompetitorRadarChart data={RADAR_DATA} />
        </div>
        <div style={{ marginTop: 14, padding: '12px 14px', background: 'rgba(0,212,255,0.06)', border: '1px solid rgba(0,212,255,0.15)', borderRadius: 8 }}>
          <div style={{ fontSize: 12, color: 'var(--cyan)', fontWeight: 600, marginBottom: 4 }}>⬡ AI Competitive Insight</div>
          <div style={{ fontSize: 13, lineHeight: 1.65 }}>
            Your product leads in sentiment and rating, but trails NexaStore in market share and SKU range. Primary growth lever: expand SKU depth to capture NexaStore's budget-conscious segment without sacrificing premium positioning.
          </div>
        </div>
      </div>
    </div>
  );
}
