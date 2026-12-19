'use client';
import { useState, type FormEvent } from 'react';
import Link from 'next/link';
import { ArrowLeft, Send, Shield } from 'lucide-react';

type Message = { role: 'user' | 'assistant'; content: string };
export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([{ role: 'assistant', content: 'Hi, I can explain account-safety basics and CyberShield’s recovery guidance. Please don’t share passwords, one-time codes, recovery codes, or other private details.' }]);
  const [input, setInput] = useState(''); const [busy, setBusy] = useState(false); const [error, setError] = useState('');
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); const content = input.trim(); if (!content || busy) return;
    const next: Message[] = [...messages, { role: 'user', content }]; setMessages(next); setInput(''); setBusy(true); setError('');
    try { const response = await fetch('/api/chat', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ messages: next }) }); const data = await response.json() as { answer?: string; error?: string }; if (!response.ok) throw new Error(data.error || 'The assistant could not answer.'); setMessages([...next, { role: 'assistant', content: data.answer || 'No response was returned.' }]); }
    catch (e) { setError(e instanceof Error ? e.message : 'The assistant could not answer.'); }
    finally { setBusy(false); }
  }
  return <div className="page-shell narrow-shell"><div className="breadcrumbs"><Link href="/">Home</Link><span>/</span><span>Ask CyberShield</span></div><div className="page-intro"><span className="eyebrow">AI ACCOUNT-SAFETY GUIDE</span><h1>Ask a security<br /><span>question.</span></h1><p>Get general education about account security and CyberShield’s guidance. The assistant cannot inspect your accounts or confirm whether they were compromised.</p></div><section className="chat-panel" aria-label="CyberShield AI chat"><div className="chat-messages" aria-live="polite">{messages.map((message, index) => <article className={`chat-message ${message.role === 'user' ? 'chat-user' : ''}`} key={`${index}-${message.role}`}><span className="chat-avatar">{message.role === 'assistant' ? <Shield size={16} /> : 'You'}</span><p>{message.content}</p></article>)}{busy && <p className="chat-status" role="status">Thinking…</p>}</div>{error && <p className="form-error" role="alert">{error}</p>}<form className="chat-form" onSubmit={submit}><label className="sr-only" htmlFor="chat-input">Your question</label><input id="chat-input" value={input} onChange={(e) => setInput(e.target.value)} maxLength={2500} placeholder="Ask about account safety…" disabled={busy} /><button className="button button-primary" disabled={busy || !input.trim()} aria-label="Send message"><Send size={16} /> Send</button></form><p className="chat-disclaimer">Avoid sharing personal information and secrets. Responses can be wrong; confirm important steps with the service’s official help center.</p></section><Link href="/recovery" className="back-link"><ArrowLeft size={14} /> Read account recovery guidance</Link></div>;
}
