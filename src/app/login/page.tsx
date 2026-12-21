'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { doLogin } from '@/lib/store';
import { useUser } from '@/lib/use-store';

export default function LoginPage() {
  const router = useRouter();
  const user = useUser();
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (user) router.replace('/dashboard');
  }, [user, router]);

  function submit(e: React.FormEvent) {
    e.preventDefault();
    setError('');
    setBusy(true);
    const res = doLogin(username, password);
    setBusy(false);
    if (!res.ok) { setError(res.error || 'Login failed.'); return; }
    router.replace('/dashboard');
    router.refresh();
  }

  return (
    <main className="login-bg">
      <div className="w-full max-w-md">
        <div className="mb-8 text-center">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-orange-600 text-white font-extrabold text-lg mb-4">CC</div>
          <h1 className="text-3xl font-bold text-white">Control Center</h1>
          <p className="text-slate-400 mt-2 text-sm">RC Rush Pakistan — Team Workspace &amp; Store Management</p>
        </div>
        <div className="bg-white rounded-2xl shadow-2xl p-7">
          <h2 className="text-xl font-bold mb-1">Welcome back</h2>
          <p className="text-sm text-slate-500 mb-6">Sign in to manage your store and team.</p>
          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="label">Username</label>
              <input className="input" value={username} onChange={e => setUsername(e.target.value)} placeholder="owner" autoComplete="username" required />
            </div>
            <div>
              <label className="label">Password</label>
              <input className="input" type="password" value={password} onChange={e => setPassword(e.target.value)} placeholder="••••••••" autoComplete="current-password" required />
            </div>
            {error && <div className="rounded-lg bg-red-50 border border-red-200 text-red-700 text-sm px-3 py-2">{error}</div>}
            <button className="btn btn-primary w-full" disabled={busy}>{busy ? 'Signing in…' : 'Sign in'}</button>
          </form>
        </div>
        <p className="text-xs text-slate-500 mt-5 text-center">Owner: <span className="text-slate-300">owner</span> · Admin: <span className="text-slate-300">admin</span></p>
      </div>
    </main>
  );
}
