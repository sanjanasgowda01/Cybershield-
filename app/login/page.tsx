'use client';
import { useEffect, useState, type FormEvent } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { createUserWithEmailAndPassword, GoogleAuthProvider, signInWithEmailAndPassword, signInWithPopup } from 'firebase/auth';
import { ArrowLeft, Shield } from 'lucide-react';
import { auth } from '../../src/lib/firebase';
import { useAuth } from '../../src/context/AuthContext';

export default function LoginPage() {
  const router = useRouter();
  const { configured, user, loading } = useAuth();
  const [mode, setMode] = useState<'login' | 'signup'>('login');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  useEffect(() => { if (user) router.replace('/account'); }, [user, router]);
  if (loading) return <div className="page-shell">Checking sign-in…</div>;
  if (user) return <div className="page-shell">Opening your account…</div>;
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError(''); setBusy(true);
    try {
      if (mode === 'signup') await createUserWithEmailAndPassword(auth!, email, password);
      else await signInWithEmailAndPassword(auth!, email, password);
      router.push('/account');
    } catch (e) { setError(e instanceof Error ? e.message : 'Sign-in failed. Please try again.'); }
    finally { setBusy(false); }
  }
  async function google() { setError(''); setBusy(true); try { await signInWithPopup(auth!, new GoogleAuthProvider()); router.push('/account'); } catch (e) { setError(e instanceof Error ? e.message : 'Google sign-in failed.'); } finally { setBusy(false); } }
  return <div className="page-shell narrow-shell"><div className="breadcrumbs"><Link href="/">Home</Link><span>/</span><span>Account</span></div><section className="auth-card mx-auto w-full"><div className="icon-box"><Shield size={22} /></div><span className="eyebrow">CYBERSHIELD ACCOUNT</span><h1>{mode === 'login' ? 'Welcome back.' : 'Create your account.'}</h1><p>Save your personal security action plans securely to your account.</p>{!configured ? <div className="form-error">Firebase is not configured yet. Add the Firebase values from `.env.example` to `.env.local` and enable Email/Password and Google sign-in in Firebase Console.</div> : null}<form onSubmit={submit}><label>Email address<input type="email" required autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} /></label><label>Password<input type="password" minLength={6} required autoComplete={mode === 'login' ? 'current-password' : 'new-password'} value={password} onChange={(e) => setPassword(e.target.value)} /></label>{error && <p className="form-error" role="alert">{error}</p>}<button className="button button-primary" disabled={!configured || busy}>{busy ? 'Please wait…' : mode === 'login' ? 'Sign in with email' : 'Create account'}</button></form><div className="auth-divider">or</div><button className="button button-secondary auth-google" disabled={!configured || busy} onClick={google}>Continue with Google</button><p className="auth-toggle">{mode === 'login' ? 'New to CyberShield?' : 'Already have an account?'} <button onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setError(''); }}>{mode === 'login' ? 'Create an account' : 'Sign in'}</button></p><Link href="/" className="back-link"><ArrowLeft size={14} /> Back to CyberShield</Link></section></div>;
}
