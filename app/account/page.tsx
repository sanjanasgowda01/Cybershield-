'use client';
import { useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { onValue, push, ref, remove, update } from 'firebase/database';
import { useAuth } from '../../src/context/AuthContext';
import { database } from '../../src/lib/firebase';

type Plan = { id: string; title: string; steps: string; updatedAt: number; createdAt: number };
export default function AccountPage() {
  const { user, loading, configured } = useAuth(); const router = useRouter();
  const [plans, setPlans] = useState<Plan[]>([]); const [ready, setReady] = useState(false); const [error, setError] = useState('');
  const [title, setTitle] = useState(''); const [steps, setSteps] = useState(''); const [editing, setEditing] = useState<string | null>(null); const [busy, setBusy] = useState(false);
  useEffect(() => { if (!loading && !user) router.replace('/login'); }, [loading, user, router]);
  useEffect(() => {
    if (!user || !database) return undefined;
    const plansRef = ref(database, `users/${user.uid}/plans`);
    return onValue(plansRef, (snapshot) => { const raw = (snapshot.val() || {}) as Record<string, Omit<Plan, 'id'>>; setPlans(Object.entries(raw).map(([id, plan]) => ({ id, ...plan })).sort((a, b) => (b.updatedAt || 0) - (a.updatedAt || 0))); setReady(true); setError(''); }, () => { setError('Could not load your plans. Check your database rules and connection.'); setReady(true); });
  }, [user]);
  function startEdit(plan: Plan) { setEditing(plan.id); setTitle(plan.title); setSteps(plan.steps); }
  function resetForm() { setEditing(null); setTitle(''); setSteps(''); }
  async function save(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); if (!user || !database) return; setBusy(true); setError('');
    const value = { title: title.trim(), steps: steps.trim(), updatedAt: Date.now() };
    try { if (editing) await update(ref(database, `users/${user.uid}/plans/${editing}`), value); else await push(ref(database, `users/${user.uid}/plans`), { ...value, createdAt: Date.now() }); resetForm(); }
    catch { setError('Could not save this plan. Check your database rules and connection.'); }
    finally { setBusy(false); }
  }
  async function deletePlan(id: string) { if (!user || !database) return; setError(''); try { await remove(ref(database, `users/${user.uid}/plans/${id}`)); if (editing === id) resetForm(); } catch { setError('Could not delete this plan.'); } }
  if (loading || !user) return <div className="page-shell">Checking your sign-in…</div>;
  return <div className="page-shell narrow-shell"><div className="breadcrumbs"><Link href="/">Home</Link><span>/</span><span>My plans</span></div><div className="page-intro"><span className="eyebrow">PRIVATE TO YOUR ACCOUNT</span><h1>Your security<br /><span>action plans.</span></h1><p>Keep personal reminders for steps you want to take, such as enabling two-step verification or reviewing signed-in devices. Never save passwords, recovery codes, or one-time codes here.</p></div>{!configured ? <p className="form-error">Firebase is not configured. Set the environment values and enable Realtime Database before using this page.</p> : <div className="plan-layout"><form className="plan-form" onSubmit={save}><span className="eyebrow">{editing ? 'EDIT PLAN' : 'NEW PLAN'}</span><h2>{editing ? 'Update your plan' : 'Add an action plan'}</h2><label>Plan name<input required maxLength={80} value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Review my email account security" /></label><label>Steps<textarea required maxLength={1200} rows={6} value={steps} onChange={(e) => setSteps(e.target.value)} placeholder="1. Open the service’s official security page…" /></label><p className="plan-hint">Do not enter passwords, recovery codes, or other secrets.</p><div className="plan-form-actions"><button className="button button-primary" disabled={busy}>{busy ? 'Saving…' : editing ? 'Save changes' : 'Create plan'}</button>{editing && <button type="button" className="button button-secondary" onClick={resetForm}>Cancel</button>}</div></form><section className="plan-list"><div className="plan-list-heading"><div><span className="eyebrow">REALTIME DATABASE</span><h2>Saved plans</h2></div></div>{error && <p className="form-error" role="alert">{error}</p>}{!ready ? <p className="empty-state">Loading your plans…</p> : plans.length === 0 ? <p className="empty-state">No plans yet. Add a reminder to get started.</p> : plans.map((plan) => <article className="plan-card" key={plan.id}><h3>{plan.title}</h3><p>{plan.steps}</p><div><button className="text-button" onClick={() => startEdit(plan)}>Edit</button><button className="text-button plan-delete" onClick={() => deletePlan(plan.id)}>Delete</button></div></article>)}</section></div>}</div>;
}
