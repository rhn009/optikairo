import React, { useState } from 'react';
import { SentimentPieChart } from '../components/Charts';

const EMOTIONS = [
  { emoji: '😍', label: 'Delighted', pct: 34, color: 'var(--green)' },
  { emoji: '😊', label: 'Satisfied',  pct: 29, color: 'var(--cyan)' },
  { emoji: '😐', label: 'Neutral',    pct: 20, color: 'var(--text2)' },
  { emoji: '😕', label: 'Frustrated', pct: 11, color: 'var(--amber)' },
  { emoji: '😡', label: 'Angry',      pct: 6,  color: 'var(--magenta)' },
];

const PIE_DATA = EMOTIONS.map(e => ({ name: e.label, value: e.pct }));

const WORDS = [
  { text: 'quality',          size: 22, color: 'var(--cyan)',    bg: 'rgba(0,212,255,0.12)' },
  { text: 'fast shipping',    size: 18, color: 'var(--green)',   bg: 'rgba(0,229,160,0.12)' },
  { text: 'affordable',       size: 15, color: 'var(--violet)',  bg: 'rgba(123,47,255,0.12)' },
  { text: 'durable',          size: 14, color: 'var(--cyan)',    bg: 'rgba(0,212,255,0.08)' },
  { text: 'value',            size: 19, color: 'var(--amber)',   bg: 'rgba(251,185,36,0.12)' },
  { text: 'great packaging',  size: 13, color: 'var(--green)',   bg: 'rgba(0,229,160,0.08)' },
  { text: 'delivery delay',   size: 14, color: 'var(--magenta)', bg: 'rgba(255,45,120,0.1)' },
  { text: 'easy setup',       size: 16, color: 'var(--violet)',  bg: 'rgba(123,47,255,0.1)' },
  { text: 'recommend',        size: 15, color: 'var(--cyan)',    bg: 'rgba(0,212,255,0.1)' },
  { text: 'competitive price',size: 12, color: 'var(--green)',   bg: 'rgba(0,229,160,0.08)' },
  { text: 'repeat purchase',  size: 13, color: 'var(--amber)',   bg: 'rgba(251,185,36,0.08)' },
  { text: 'poor manual',      size: 11, color: 'var(--magenta)', bg: 'rgba(255,45,120,0.08)' },
];

const REVIEWS = [
  { author: 'Sarah M.', ago: '2d ago', stars: 5, sentiment: 'Positive', sentClass: 'pill-green', text: "Absolutely love this product! The build quality is outstanding and shipping was faster than expected. Already recommended it to three friends. Will definitely be a repeat customer.", tags: ['quality', 'shipping', 'recommend'] },
  { author: 'James K.', ago: '4d ago', stars: 4, sentiment: 'Positive', sentClass: 'pill-cyan', text: "Great value for money. Setup took 10 minutes and everything worked perfectly out of the box. Only minor complaint is the manual could be clearer.", tags: ['value', 'easy setup'] },
  { author: 'Priya S.', ago: '6d ago', stars: 3, sentiment: 'Neutral', sentClass: 'pill-amber', text: "Product itself is good but my order was delayed by 5 days. Customer support eventually resolved the issue but the experience was frustrating.", tags: ['delivery delay', 'support'] },
  { author: 'Omar H.', ago: '8d ago', stars: 5, sentiment: 'Positive', sentClass: 'pill-green', text: "Exceeded my expectations in every way. Packaging is premium, product feels high-end, and performance is exactly as described. 10/10.", tags: ['packaging', 'quality'] },
];

export default function SentimentAnalysis() {
  const [filter, setFilter] = useState('All');
  const filtered = filter === 'All' ? REVIEWS : REVIEWS.filter(r => r.sentiment === filter);

  return (
    <div className="fade-in">
      <div className="mb-8">
        <h1 style={{ fontSize: 22, fontWeight: 700 }}>Sentiment Analysis</h1>
        <p style={{ color: 'var(--text2)', marginTop: 4, fontSize: 14 }}>Customer emotion mapping and review intelligence.</p>
      </div>

      {/* Emotion cards */}
      <div className="grid-5 mb-20">
        {EMOTIONS.map((e, i) => (
          <div key={i} className="card card-hover" style={{ textAlign: 'center', padding: '18px 12px' }}>
            <div style={{ fontSize: 38, marginBottom: 8 }}>{e.emoji}</div>
            <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 6 }}>{e.label}</div>
            <div style={{ fontSize: 26, fontWeight: 800, color: e.color }}>{e.pct}%</div>
            <div style={{ height: 3, background: 'var(--border)', borderRadius: 2, marginTop: 10, overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${e.pct * 2.5}%`, background: e.color, borderRadius: 2, transition: 'width 1s ease' }} />
            </div>
          </div>
        ))}
      </div>

      {/* Pie + Word Cloud */}
      <div className="grid-2 mb-20">
        <div className="card">
          <div className="section-title mb-16">Sentiment Distribution</div>
          <div style={{ height: 220 }}>
            <SentimentPieChart data={PIE_DATA} />
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 12, justifyContent: 'center' }}>
            {EMOTIONS.map((e, i) => (
              <span key={i} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 12, color: 'var(--text2)' }}>
                <span style={{ width: 10, height: 10, borderRadius: 2, background: e.color, display: 'inline-block' }} />
                {e.label} {e.pct}%
              </span>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="section-title mb-16">Trending Keywords</div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, padding: '4px 0' }}>
            {WORDS.map((w, i) => (
              <span key={i} className="word-tag" style={{
                background: w.bg, color: w.color,
                fontSize: w.size - 2, border: `1px solid ${w.bg}`,
              }}>{w.text}</span>
            ))}
          </div>
          <div style={{ marginTop: 16, padding: '10px 14px', background: 'var(--bg3)', borderRadius: 8, border: '1px solid var(--border)' }}>
            <div style={{ fontSize: 12, color: 'var(--text2)', marginBottom: 4 }}>Top Insight</div>
            <div style={{ fontSize: 13, lineHeight: 1.6 }}>
              "Quality" and "fast shipping" are the strongest purchase drivers. "Delivery delay" is the only recurring negative signal — addressable via carrier diversification.
            </div>
          </div>
        </div>
      </div>

      {/* Reviews */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
        <div className="section-title">Customer Reviews</div>
        <div style={{ display: 'flex', gap: 6 }}>
          {['All', 'Positive', 'Neutral', 'Negative'].map(f => (
            <button key={f} onClick={() => setFilter(f)} style={{
              fontSize: 12, padding: '5px 14px', borderRadius: 20,
              background: filter === f ? 'var(--grad1)' : 'var(--bg3)',
              border: `1px solid ${filter === f ? 'transparent' : 'var(--border2)'}`,
              color: filter === f ? '#fff' : 'var(--text2)', cursor: 'pointer',
              transition: 'all 0.2s',
            }}>{f}</button>
          ))}
        </div>
      </div>

      {filtered.map((r, i) => (
        <div key={i} className="review-card">
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
            <div className="stars">{'★'.repeat(r.stars)}{'☆'.repeat(5 - r.stars)}</div>
            <span className={`pill ${r.sentClass}`}>{r.sentiment}</span>
            <span style={{ marginLeft: 'auto', fontSize: 12, color: 'var(--text2)' }}>{r.author} · {r.ago}</span>
          </div>
          <div style={{ fontSize: 13, lineHeight: 1.65, marginBottom: 10 }}>{r.text}</div>
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            {r.tags.map((t, j) => <span key={j} className="tag">{t}</span>)}
          </div>
        </div>
      ))}
    </div>
  );
}
