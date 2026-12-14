import { useEffect, useRef, useState } from 'react';
import { OPENAI_API_KEY, askOpenAI } from '../lib/openai.js';

const GREETING = {
  id: 0,
  role: 'assistant',
  text: "Hi! I'm Bella's assistant. Ask me about our bouquets, prices, delivery or opening hours.",
};

let nextId = 1;

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([GREETING]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);

  // What the API sees: real user/assistant turns only (no greeting, errors or "Typing…").
  const historyRef = useRef([]);
  const launcherRef = useRef(null);
  const inputRef = useRef(null);
  const logRef = useRef(null);
  const wasOpen = useRef(false);

  // Move focus into the panel when it opens, back to the launcher when it closes.
  useEffect(() => {
    if (open === wasOpen.current) return;
    wasOpen.current = open;
    (open ? inputRef : launcherRef).current?.focus();
  }, [open]);

  useEffect(() => {
    if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
  }, [messages]);

  useEffect(() => {
    if (!busy && open) inputRef.current?.focus();
  }, [busy, open]);

  const add = (role, text, extra = {}) => {
    const msg = { id: nextId++, role, text, ...extra };
    setMessages((m) => [...m, msg]);
    return msg.id;
  };

  async function handleSubmit(e) {
    e.preventDefault();
    const text = input.trim();
    if (!text || busy) return;

    add('user', text);
    setInput('');

    if (!OPENAI_API_KEY) {
      add('error', 'The assistant is not set up yet. Please add VITE_OPENAI_API_KEY to the .env file.');
      return;
    }

    historyRef.current.push({ role: 'user', content: text });
    setBusy(true);
    const pendingId = add('assistant', 'Typing…', { pending: true });

    try {
      const reply = await askOpenAI(historyRef.current);
      historyRef.current.push({ role: 'assistant', content: reply });
      setMessages((m) => m.map((msg) => (msg.id === pendingId ? { ...msg, text: reply, pending: false } : msg)));
    } catch (err) {
      historyRef.current.pop(); // drop the unanswered question so it isn't resent
      setMessages((m) => m.filter((msg) => msg.id !== pendingId));
      add('error', 'Sorry, something went wrong: ' + err.message);
      console.error(err);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="chat-widget">
      <section
        id="chat-panel"
        className="chat-panel"
        role="dialog"
        aria-labelledby="chat-title"
        hidden={!open}
        onKeyDown={(e) => { if (e.key === 'Escape') setOpen(false); }}
      >
        <header className="chat-header">
          <h2 id="chat-title">Ask Bella <span aria-hidden="true">✿</span></h2>
          <button type="button" className="chat-close" aria-label="Close assistant" onClick={() => setOpen(false)}>×</button>
        </header>
        <div ref={logRef} className="chat-log" aria-live="polite">
          {messages.map((m) => (
            <div key={m.id} className={`chat-msg chat-msg-${m.role}${m.pending ? ' is-pending' : ''}`}>
              {m.text}
            </div>
          ))}
        </div>
        <form className="chat-form" onSubmit={handleSubmit}>
          <label htmlFor="chat-input" className="visually-hidden">Your message</label>
          <input
            ref={inputRef}
            type="text"
            id="chat-input"
            autoComplete="off"
            maxLength={500}
            placeholder="Type your question…"
            value={input}
            onChange={(e) => setInput(e.target.value)}
          />
          <button type="submit" className="btn btn-primary" disabled={busy}>Send</button>
        </form>
        <p className="chat-note">AI answers may be inaccurate. Please don't share personal details.</p>
      </section>
      <button
        ref={launcherRef}
        type="button"
        className="chat-launcher"
        aria-controls="chat-panel"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span aria-hidden="true">💬</span> Ask Bella
      </button>
    </div>
  );
}
