import React, { useState, useRef, useEffect } from 'react';

const SYSTEM_PROMPT = `You are Kai, an expert AI product analyst for Optikairo — a product success intelligence platform for e-commerce businesses.

The user's product metrics are:
- Success Probability: 87% (High Confidence 94%)
- Sentiment Score: 78/100 (Positive trend)
- Opportunity Score: 92/100 (High demand window)
- Risk Score: 22/100 (Low risk)
- Predicted Monthly Revenue: $2.4M (+18% above forecast)
- Competitor Threat Level: 43% (Medium risk)
- Market Fit: 88/100 | Demand Signal: 91/100

Key competitors: TechVault (28% share, $52.99 avg), NexaStore (35% share, $44.99 avg), Your product (22% share, $49.99 avg, highest rating 4.6★)

Give confident, actionable insights in 2–3 sentences. Be professional yet warm. Reference specific metrics when relevant. No markdown formatting — plain text only.`;

const SUGGESTIONS = [
  'How is my product performing?',
  'Should I change my pricing?',
  'What are my biggest risks?',
  'When should I launch?',
];

export default function ChatBot({ open, setOpen }) {
  const [messages, setMessages] = useState([
    { role: 'ai', text: "Hi! I'm Kai, your AI product analyst. Ask me anything about your product's performance, market position, or competitors." }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const messagesRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (messagesRef.current) {
      messagesRef.current.scrollTop = messagesRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const sendMessage = async (text) => {
    const q = (text || input).trim();
    if (!q || loading) return;
    setInput('');
    setShowSuggestions(false);
    setMessages(prev => [...prev, { role: 'user', text: q }]);
    setLoading(true);

    const history = messages
      .filter(m => m.role !== 'ai' || messages.indexOf(m) > 0)
      .map(m => ({ role: m.role === 'ai' ? 'assistant' : 'user', content: m.text }));

    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          system: SYSTEM_PROMPT,
          messages: [...history, { role: 'user', content: q }],
        }),
      });
      const data = await res.json();
      const reply = data.content?.find(c => c.type === 'text')?.text || "I couldn't process that. Please try again.";
      setMessages(prev => [...prev, { role: 'ai', text: reply }]);
    } catch {
      setMessages(prev => [...prev, { role: 'ai', text: 'Connection issue. Please check your network and try again.' }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ position: 'fixed', bottom: 24, right: 24, zIndex: 200, display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 12 }}>
      {/* Chat window */}
      {open && (
        <div style={{
          width: 360, background: 'var(--card)', border: '1px solid var(--border2)',
          borderRadius: 18, overflow: 'hidden', display: 'flex', flexDirection: 'column',
          boxShadow: '0 20px 60px rgba(0,0,0,0.6)',
          animation: 'slideUp 0.3s ease',
        }}>
          {/* Header */}
          <div style={{
            padding: '14px 16px', background: 'var(--bg1)',
            borderBottom: '1px solid var(--border)',
            display: 'flex', alignItems: 'center', gap: 10,
          }}>
            <div style={{
              width: 36, height: 36, borderRadius: '50%',
              background: 'var(--grad1)', display: 'flex', alignItems: 'center',
              justifyContent: 'center', fontSize: 16, flexShrink: 0,
            }}>⬡</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 600 }}>Kai — AI Analyst</div>
              <div style={{ fontSize: 11, color: 'var(--green)', display: 'flex', alignItems: 'center', gap: 4 }}>
                <span style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--green)', display: 'inline-block' }} />
                Online · Powered by Claude
              </div>
            </div>
            <button
              onClick={() => setOpen(false)}
              style={{ background: 'none', border: 'none', color: 'var(--text2)', cursor: 'pointer', fontSize: 18 }}
            >✕</button>
          </div>

          {/* Messages */}
          <div ref={messagesRef} style={{ flex: 1, overflowY: 'auto', padding: 16, display: 'flex', flexDirection: 'column', gap: 10, maxHeight: 320, minHeight: 120 }}>
            {messages.map((m, i) => (
              <div key={i} style={{
                maxWidth: '86%', padding: '10px 14px', borderRadius: 14,
                fontSize: 13, lineHeight: 1.6,
                alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
                background: m.role === 'user' ? 'var(--grad1)' : 'var(--bg3)',
                color: '#fff',
                borderBottomRightRadius: m.role === 'user' ? 4 : 14,
                borderBottomLeftRadius: m.role === 'ai' ? 4 : 14,
              }}>{m.text}</div>
            ))}
            {loading && (
              <div style={{
                alignSelf: 'flex-start', padding: '12px 16px',
                background: 'var(--bg3)', borderRadius: '14px 14px 14px 4px',
                display: 'flex', gap: 4, alignItems: 'center',
              }}>
                <span className="dot-anim" />
                <span className="dot-anim" />
                <span className="dot-anim" />
              </div>
            )}
          </div>

          {/* Suggestions */}
          {showSuggestions && (
            <div style={{ padding: '8px 12px', display: 'flex', flexWrap: 'wrap', gap: 6 }}>
              {SUGGESTIONS.map((s, i) => (
                <button key={i}
                  onClick={() => sendMessage(s)}
                  style={{
                    fontSize: 11, padding: '4px 10px', borderRadius: 20,
                    background: 'var(--bg3)', border: '1px solid var(--border2)',
                    color: 'var(--text2)', cursor: 'pointer', transition: 'all 0.2s',
                  }}
                  onMouseEnter={e => { e.currentTarget.style.borderColor = 'var(--cyan)'; e.currentTarget.style.color = 'var(--cyan)'; }}
                  onMouseLeave={e => { e.currentTarget.style.borderColor = 'var(--border2)'; e.currentTarget.style.color = 'var(--text2)'; }}
                >{s}</button>
              ))}
            </div>
          )}

          {/* Input */}
          <div style={{ padding: '12px 16px', borderTop: '1px solid var(--border)', display: 'flex', gap: 8, alignItems: 'center' }}>
            <input
              ref={inputRef}
              className="input"
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMessage()}
              placeholder="Ask Kai anything..."
              style={{ flex: 1 }}
            />
            <button
              onClick={() => sendMessage()}
              disabled={loading || !input.trim()}
              style={{
                width: 36, height: 36, borderRadius: 8, border: 'none',
                background: input.trim() ? 'var(--grad1)' : 'var(--bg3)',
                color: input.trim() ? '#fff' : 'var(--text3)',
                cursor: input.trim() ? 'pointer' : 'default',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: 16, transition: 'all 0.2s', flexShrink: 0,
              }}
            >→</button>
          </div>
        </div>
      )}

      {/* Bubble */}
      <button
        onClick={() => setOpen(o => !o)}
        className="glow-pulse"
        style={{
          width: 52, height: 52, borderRadius: '50%', border: 'none',
          background: 'var(--grad1)', color: '#fff',
          fontSize: 22, cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          transition: 'transform 0.2s', boxShadow: '0 4px 20px rgba(0,212,255,0.35)',
        }}
        onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.1)'}
        onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}
        title="Chat with Kai"
      >⬡</button>
    </div>
  );
}
