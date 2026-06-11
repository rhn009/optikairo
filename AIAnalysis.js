import React, { useState, useRef } from 'react';

const PROCESS_STEPS = [
  { id: 1, label: 'Analyzing Market Trends...', sub: 'Parsing time-series and demand signals' },
  { id: 2, label: 'Evaluating Competitors...', sub: 'Cross-referencing market benchmarks' },
  { id: 3, label: 'Generating Predictions...', sub: 'Forecasting 30/60/90-day outcomes' },
  { id: 4, label: 'Calculating Success Probability...', sub: 'Synthesizing all intelligence signals' },
];

const AI_INSIGHTS = [
  { color: 'var(--cyan)', title: 'Market Opportunity', text: 'Strong upward demand trajectory detected in Q3–Q4. Peak window identified in the next 45–60 days. Recommend launching before competitor entry widens.' },
  { color: 'var(--violet)', title: 'Sentiment Signal', text: '78% positive review sentiment across comparable SKUs. Key drivers: product durability, fast shipping, and competitive pricing.' },
  { color: 'var(--green)', title: 'Price Point Verdict', text: 'Current pricing at $49.99 sits within optimal elasticity range. A 10–15% uplift is viable without material demand loss.' },
  { color: 'var(--magenta)', title: 'Risk Factor', text: 'Two direct competitors expanding SKU range. Monitor TechVault and NexaStore for price drops in the next 30 days.' },
];

const SYSTEM_PROMPT_ANALYSIS = `You are Kai, an expert AI product analyst for Optikairo. The user is asking about their e-commerce product.

Key data: Success probability 87%, sentiment score 78/100, competitor threat 43%, predicted revenue $2.4M/month, opportunity score 92/100, risk score 22/100. Main competitors: TechVault (28% share, $52.99), NexaStore (35% share, $44.99). Product price: $49.99, rating: 4.6★.

Give sharp, specific, actionable advice in 3–4 sentences. Be data-driven and confident. No markdown formatting.`;

export default function AIAnalysis({ navigate }) {
  const [dragging, setDragging] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [progress, setProgress] = useState(0);
  const [stepStates, setStepStates] = useState({ 1: 'wait', 2: 'wait', 3: 'wait', 4: 'wait' });
  const [done, setDone] = useState(false);
  const [question, setQuestion] = useState('');
  const [chatResult, setChatResult] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const progressRef = useRef(null);

  const startAnalysis = () => {
    if (analyzing) return;
    setAnalyzing(true);
    setDone(false);
    setProgress(0);
    setStepStates({ 1: 'wait', 2: 'wait', 3: 'wait', 4: 'wait' });

    let prog = 0;
    const stepThresholds = [15, 40, 65, 88];
    const completedSteps = new Set();

    const timer = setInterval(() => {
      prog += 1.2;
      setProgress(Math.min(prog, 100));

      stepThresholds.forEach((threshold, idx) => {
        const stepId = idx + 1;
        if (prog >= threshold && !completedSteps.has(stepId)) {
          completedSteps.add(stepId);
          setStepStates(prev => {
            const next = { ...prev };
            if (stepId > 1) next[stepId - 1] = 'done';
            next[stepId] = 'active';
            return next;
          });
        }
      });

      if (prog >= 100) {
        clearInterval(timer);
        setStepStates({ 1: 'done', 2: 'done', 3: 'done', 4: 'done' });
        setDone(true);
      }
    }, 50);
  };

  const askAI = async (q) => {
    const query = (q || question).trim();
    if (!query || chatLoading) return;
    setQuestion('');
    setChatLoading(true);
    setChatResult(`<span style="color:var(--cyan)">You:</span> ${query}\n\nKai is thinking...`);
    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          system: SYSTEM_PROMPT_ANALYSIS,
          messages: [{ role: 'user', content: query }],
        }),
      });
      const data = await res.json();
      const reply = data.content?.find(c => c.type === 'text')?.text || 'Unable to analyze at this time.';
      setChatResult(`You: ${query}\n\n⬡ Kai: ${reply}`);
    } catch {
      setChatResult(`You: ${query}\n\nConnection error. Please try again.`);
    } finally {
      setChatLoading(false);
    }
  };

  const CHIPS = [
    'What are the biggest risks for this product?',
    'What pricing strategy do you recommend?',
    'Who are the competitors I should watch?',
    'When is the best time to launch?',
    'How can I improve my sentiment score?',
  ];

  return (
    <div className="fade-in">
      <div className="mb-8">
        <h1 style={{ fontSize: 22, fontWeight: 700 }}>AI Product Analysis</h1>
        <p style={{ color: 'var(--text2)', marginTop: 4, fontSize: 14 }}>Upload your dataset and let the AI generate deep product insights.</p>
      </div>

      <div className="grid-2 mb-20">
        {/* Upload + Progress */}
        <div>
          <div
            className="card"
            onDragOver={e => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={e => { e.preventDefault(); setDragging(false); startAnalysis(); }}
            style={{
              border: `2px dashed ${dragging ? 'var(--cyan)' : 'var(--border2)'}`,
              background: dragging ? 'rgba(0,212,255,0.05)' : 'var(--card)',
              textAlign: 'center', padding: '36px 24px',
              transition: 'all 0.3s', cursor: 'pointer',
            }}
            onClick={!analyzing ? startAnalysis : undefined}
          >
            <div style={{ fontSize: 44, marginBottom: 14 }}>📊</div>
            <div style={{ fontSize: 16, fontWeight: 600, marginBottom: 8 }}>Drop your dataset here</div>
            <div style={{ fontSize: 13, color: 'var(--text2)', marginBottom: 20 }}>Supports CSV, Excel, JSON · Max 50MB</div>
            <button className="btn btn-primary" style={{ fontSize: 14 }} onClick={e => { e.stopPropagation(); startAnalysis(); }}>
              Choose File or Analyze Demo
            </button>
          </div>

          {/* Processing panel */}
          {analyzing && (
            <div className="card" style={{ marginTop: 16 }}>
              <div style={{ marginBottom: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6, fontSize: 13 }}>
                  <span style={{ color: 'var(--text2)' }}>Analysis Progress</span>
                  <span style={{ color: 'var(--cyan)', fontWeight: 600 }}>{Math.floor(progress)}%</span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${progress}%`, background: 'var(--grad1)' }} />
                </div>
              </div>

              {PROCESS_STEPS.map(step => {
                const state = stepStates[step.id];
                const dotColor = state === 'done' ? 'var(--green)' : state === 'active' ? 'var(--cyan)' : 'var(--text3)';
                const statusText = state === 'done' ? '✓ Done' : state === 'active' ? 'Running' : 'Queued';
                const statusColor = state === 'done' ? 'var(--green)' : state === 'active' ? 'var(--cyan)' : 'var(--text3)';
                return (
                  <div key={step.id} style={{
                    display: 'flex', alignItems: 'center', gap: 12,
                    padding: '11px 14px', background: 'var(--card2)',
                    borderRadius: 10, border: '1px solid var(--border)', marginBottom: 8,
                  }}>
                    <div style={{
                      width: 10, height: 10, borderRadius: '50%',
                      background: dotColor, flexShrink: 0,
                      animation: state === 'active' ? 'processPulse 1s ease-in-out infinite' : 'none',
                    }} />
                    <div style={{ flex: 1 }}>
                      <div style={{ fontSize: 13, fontWeight: 500 }}>{step.label}</div>
                      <div style={{ fontSize: 11, color: 'var(--text2)' }}>{step.sub}</div>
                    </div>
                    <span style={{ fontSize: 11, color: statusColor, fontWeight: 500 }}>{statusText}</span>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        {/* AI Results */}
        {done ? (
          <div style={{
            background: 'linear-gradient(135deg,rgba(0,212,255,0.07),rgba(123,47,255,0.07))',
            border: '1px solid rgba(0,212,255,0.2)', borderRadius: 'var(--radius-lg)',
            padding: 20, animation: 'slideUp 0.5s ease',
          }}>
            <div style={{
              fontSize: 15, fontWeight: 700, marginBottom: 16,
              background: 'var(--grad1)', WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent', backgroundClip: 'text',
            }}>⬡ AI Analysis Complete</div>

            {AI_INSIGHTS.map((ins, i) => (
              <div key={i} style={{
                padding: '10px 14px',
                background: 'var(--card2)',
                borderLeft: `3px solid ${ins.color}`,
                borderRadius: '0 8px 8px 0',
                marginBottom: 10, fontSize: 13, lineHeight: 1.65,
              }}>
                <strong style={{ color: ins.color }}>{ins.title}:</strong> {ins.text}
              </div>
            ))}

            <div style={{ display: 'flex', gap: 10, marginTop: 16, flexWrap: 'wrap' }}>
              <button className="btn btn-primary" style={{ fontSize: 13 }} onClick={() => navigate('predictions')}>
                View Predictions →
              </button>
              <button className="btn btn-secondary" style={{ fontSize: 13 }}>
                Export Report
              </button>
            </div>
          </div>
        ) : (
          <div className="card" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: 300 }}>
            <div style={{ textAlign: 'center', color: 'var(--text3)' }}>
              <div style={{ fontSize: 48, marginBottom: 16, opacity: 0.4 }}>🧠</div>
              <div style={{ fontSize: 15, color: 'var(--text2)' }}>Upload a dataset or click<br />"Analyze Demo" to see AI results.</div>
            </div>
          </div>
        )}
      </div>

      {/* AI Chat Section */}
      <div className="card">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 16 }}>
          <div>
            <div className="section-title">Ask the AI Analyst</div>
            <div className="section-sub">Powered by Claude — ask anything about your product data</div>
          </div>
          <span className="badge badge-purple">Live AI</span>
        </div>

        <div style={{
          minHeight: 100, background: 'var(--card2)', border: '1px solid var(--border)',
          borderRadius: 10, padding: 16, marginBottom: 14,
          fontSize: 13, color: chatResult ? 'var(--text1)' : 'var(--text3)', lineHeight: 1.7,
          whiteSpace: 'pre-wrap', maxHeight: 200, overflowY: 'auto',
        }}>
          {chatLoading ? (
            <span>Kai is thinking<span className="dot-anim" /><span className="dot-anim" /><span className="dot-anim" /></span>
          ) : chatResult || 'Ask a question below to get AI-powered insights about your product, market, or competitors...'}
        </div>

        <div style={{ display: 'flex', gap: 8, marginBottom: 12 }}>
          <input
            className="input"
            value={question}
            onChange={e => setQuestion(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && askAI()}
            placeholder="e.g. What is the best price point for my product?"
            style={{ flex: 1 }}
          />
          <button
            className="btn btn-primary"
            onClick={() => askAI()}
            disabled={chatLoading || !question.trim()}
            style={{ padding: '10px 20px', opacity: (chatLoading || !question.trim()) ? 0.5 : 1 }}
          >
            {chatLoading ? '...' : 'Ask Kai →'}
          </button>
        </div>

        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {CHIPS.map((c, i) => (
            <button key={i}
              onClick={() => askAI(c)}
              style={{
                fontSize: 11, padding: '4px 12px', borderRadius: 20,
                background: 'var(--bg3)', border: '1px solid var(--border2)',
                color: 'var(--text2)', cursor: 'pointer', transition: 'all 0.2s',
              }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--cyan)'; e.currentTarget.style.color = 'var(--cyan)'; }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border2)'; e.currentTarget.style.color = 'var(--text2)'; }}
            >{c}</button>
          ))}
        </div>
      </div>
    </div>
  );
}
