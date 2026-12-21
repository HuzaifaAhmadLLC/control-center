'use client';

import { useState } from 'react';
import { addActivity, currentUser, doChangePassword } from '@/lib/store';
import { useData } from '@/lib/use-store';

export default function SettingsPage() {
  const data = useData();
  const me = data.users.find(u => u.id === data.session);
  const [pw, setPw] = useState({ old: '', next: '' });
  const [pwMsg, setPwMsg] = useState('');

  function changePw() {
    if (!me) return;
    const res = doChangePassword(me.id, pw.old, pw.next);
    setPwMsg(res.ok ? 'Password updated successfully.' : (res.error || 'Failed.'));
    if (res.ok) {
      addActivity(currentUser()?.username || 'system', 'password_updated', 'user', `${me.username} updated account password`);
      setPw({ old: '', next: '' });
    }
  }

  return (
    <div className="space-y-6 max-w-4xl">
      <div><div className="text-xs font-bold uppercase tracking-wide text-orange-600">Agency workspace configuration</div><h1 className="text-2xl font-bold">Settings</h1><p className="text-slate-500 mt-1">Project delivery policy, local preview mode and account security.</p></div>
      <div className="card p-6">
        <h2 className="font-semibold mb-1">Project deployment policy</h2>
        <p className="text-sm text-slate-500 mb-5">Every new project stays local until all agents complete testing and the Owner approves the final release.</p>
        <div className="grid sm:grid-cols-3 gap-3">
          <div className="rounded-xl border border-amber-200 bg-amber-50 p-4"><div className="text-xs uppercase font-bold text-amber-700">Current mode</div><div className="font-bold mt-2 text-amber-900">Local only</div></div>
          <div className="rounded-xl border border-slate-200 p-4"><div className="text-xs uppercase font-bold text-slate-500">Projects</div><div className="font-bold mt-2">{data.projects.length} workspaces</div></div>
          <div className="rounded-xl border border-slate-200 p-4"><div className="text-xs uppercase font-bold text-slate-500">Agent pipeline</div><div className="font-bold mt-2">{data.agents.length} trained roles</div></div>
        </div>
        <div className="mt-5 rounded-lg bg-slate-50 p-4 text-sm text-slate-600">Vercel live URLs are added only after the Approval Gate changes a project to <strong>Approved</strong>. Local preview links remain available from each project.</div>
      </div>
      <div className="card p-6">
        <h2 className="font-semibold mb-1">Change My Password</h2>
        <p className="text-sm text-slate-500 mb-5">Signed in as {me?.username} ({me?.role})</p>
        <div className="grid sm:grid-cols-2 gap-4 max-w-xl">
          <div><label className="label">Current password</label><input className="input" type="password" value={pw.old} onChange={e => setPw({ ...pw, old: e.target.value })} /></div>
          <div><label className="label">New password (8+ characters)</label><input className="input" type="password" value={pw.next} onChange={e => setPw({ ...pw, next: e.target.value })} /></div>
        </div>
        <div className="mt-5 flex items-center gap-3"><button className="btn btn-dark" onClick={changePw}>Update Password</button>{pwMsg && <span className={`text-sm ${pwMsg.includes('updated') ? 'text-emerald-600' : 'text-red-600'}`}>{pwMsg}</span>}</div>
      </div>
    </div>
  );
}
