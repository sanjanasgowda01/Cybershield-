'use client';

import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { ArrowLeft, Send, Shield } from 'lucide-react';

type Message = { role: 'user' | 'assistant'; content: string };

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'assistant',
      content: 'Hi, I can explain account-safety basics and CyberShield’s recovery guidance. Please don’t share passwords, one-time codes, recovery codes, or other private details.',
    },
  ]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const [failedMessage, setFailedMessage] = useState('');

  async function send(content: string, appendUser = true) {
    const message = content.trim();
    if (!message || busy) return;

    const next: Message[] = appendUser ? [...messages, { role: 'user', content: message }] : messages;
    if (appendUser) {
      setMessages(next);
      setInput('');
    }
    setBusy(true);
    setError('');
    setFailedMessage('');

    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 30000);
    try {
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: next }),
        signal: controller.signal,
      });
      const data = await response.json().catch(() => ({})) as { answer?: string; error?: string };
      if (!response.ok) throw new Error(data.error || 'The assistant could not answer.');
      if (!data.answer?.trim()) throw new Error('The assistant returned no answer. Please try again.');
      setMessages([...next, { role: 'assistant', content: data.answer.trim() }]);
    } catch (caught) {
      const timedOut = caught instanceof DOMException && caught.name === 'AbortError';
      setError(timedOut ? 'The request took too long. Please try again.' : caught instanceof Error ? caught.message : 'The assistant could not answer.');
      setFailedMessage(message);
    } finally {
      window.clearTimeout(timeout);
      setBusy(false);
    }
  }

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void send(input);
  }

  return (
    <div className="page-shell narrow-shell">
      <div className="breadcrumbs"><Link href="/">Home</Link><span>/</span><span>Ask CyberShield</span></div>
      <div className="page-intro">
        <span className="eyebrow">AI ACCOUNT-SAFETY GUIDE</span>
        <h1>Ask a security<br /><span>question.</span></h1>
        <p>Get general education aligned with CyberShield’s Safety Guides. The assistant cannot inspect your accounts or confirm whether they were compromised.</p>
      </div>
      <section className="chat-panel" aria-label="CyberShield AI chat">
        <div className="chat-messages" aria-live="polite" aria-busy={busy}>
          {messages.map((message, index) => (
            <article className={`chat-message ${message.role === 'user' ? 'chat-user' : ''}`} key={`${index}-${message.role}`}>
              <span className="chat-avatar">{message.role === 'assistant' ? <Shield size={16} /> : 'You'}</span>
              <p>{message.content}</p>
            </article>
          ))}
          {busy && (
            <article className="chat-message" role="status">
              <span className="chat-avatar"><Shield size={16} /></span>
              <p className="chat-status">CyberShield is thinking…</p>
            </article>
          )}
        </div>
        {error && (
          <div className="chat-error" role="alert">
            <p>{error}</p>
            <button type="button" className="text-button" onClick={() => void send(failedMessage, false)} disabled={busy}>Try again</button>
          </div>
        )}
        <form className="chat-form" onSubmit={submit}>
          <label className="sr-only" htmlFor="chat-input">Your question</label>
          <input id="chat-input" value={input} onChange={(event) => setInput(event.target.value)} maxLength={2500} placeholder="Ask about account safety…" disabled={busy} />
          <button className="button button-primary" disabled={busy || !input.trim()} aria-label="Send message"><Send size={16} /> Send</button>
        </form>
        <p className="chat-disclaimer">Avoid sharing personal information and secrets. Responses can be wrong; confirm important steps with the service’s official help center.</p>
      </section>
      <Link href="/recovery" className="back-link"><ArrowLeft size={14} /> Read account recovery guidance</Link>
    </div>
  );
}
