'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { addActivity, currentUser, doChangePassword, ROLES, update, type Role, type User } from '@/lib/store';
import { useData, useUser } from '@/lib/use-store';

const blank = { username: '', password: '', name: '', email: '', role: 'Viewer' as Role };

export default function UsersPage() {
  const data = useData();
  const user = useUser();
  const router = useRouter();
  const me = data.users.find(u => u.id === data.session);
  const [mounted, setMounted] = useState(false);
  const [form, setForm] = useState<{ username: string; password: string; name: string; email: string; role: Role } | null>(null);
  const [pwUser, setPwUser] = useState<User | null>(null);
  const [pw, setPw] = useState({ old: '', next: '' });
  const [msg, setMsg] = useState('');

  const isOwner = user?.role === 'Owner';
  useEffect(() => { setMounted(true); }, []);
  useEffect(() => { if (mounted && user && !isOwner) router.replace('/dashboard'); }, [mounted, user, isOwner, router]);

  if (!mounted || !isOwner) return <div className="min-h-screen flex items-center justify-center text-slate-500">Loading…</div>;

  function save() {
    if (!form) return;
    if (!form.username.trim() || form.password.length < 8) { setMsg('Username required and password must be 8+ characters.'); return; }
    if (data.users.some(u => u.username.toLowerCase() === form.username.toLowerCase())) { setMsg('Username already exists.'); return; }
    update(d => {
      d.users.push({
        id: 'u' + Date.now().toString(36),
        username: form.username.trim(),
        password: form.password,
        name: form.name.trim() || form.username,
        email: form.email.trim(),
        role: form.role,
        active: true,
        createdAt: new Date().toISOString(),
      });
    });
    const u = currentUser();
    addActivity(u?.username || 'system', 'user_created', 'user', `${form.username} (${form.role})`);
    setForm(null);
    setMsg('');
  }

  function toggle(u: User) {
    update(d => {
      const t = d.users.find(x => x.id === u.id);
      if (t) t.active = !t.active;
    });
    const actor = currentUser();
    addActivity(actor?.username || 'system', u.active ? 'user_disabled' : 'user_enabled', 'user', u.username);
  }

  function setRole(u: User, role: Role) {
    update(d => { const t = d.users.find(x => x.id === u.id); if (t) t.role = role; });
    const actor = currentUser();
    addActivity(actor?.username || 'system', 'user_role_changed', 'user', `${u.username} → ${role}`);
  }

  function resetPw() {
    if (!pwUser) return;
    if (pwUser.id !== me?.id) {
      if (pw.next.length < 8) {
        setMsg('New password must be at least 8 characters.');
        return;
      }
      update(d => {
        const target = d.users.find(u => u.id === pwUser.id);
        if (target) target.password = pw.next;
      });
      addActivity(me?.username || 'owner', 'member_password_set', 'user', `${pwUser.username} password set by owner`);
      setMsg('Member password updated.');
      setPwUser(null);
      setPw({ old: '', next: '' });
      return;
    }
    const res = doChangePassword(pwUser.id, pw.old, pw.next);
    setMsg(res.ok ? 'Password updated.' : (res.error || 'Failed.'));
    if (res.ok) { setPwUser(null); setPw({ old: '', next: '' }); }
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><h1 className="text-2xl font-bold">Members &amp; Access</h1><p className="text-slate-500 mt-1">Owner-only control for member accounts, roles and access.</p></div>
        <button className="btn btn-primary" onClick={() => setForm({ ...blank })}>+ Add User</button>
      </div>
      {msg && <div className="rounded-lg bg-blue-50 border border-blue-200 text-blue-700 text-sm px-4 py-3">{msg}</div>}

      <div className="card overflow-hidden">
        <table className="table">
          <thead><tr><th>User</th><th>Role</th><th>Status</th><th>Created</th><th>Actions</th></tr></thead>
          <tbody>
            {data.users.map(u => (
              <tr key={u.id}>
                <td><div className="font-semibold">{u.name}</div><div className="text-xs text-slate-500">@{u.username} · {u.email}</div></td>
                <td>
                  {u.id === me?.id && u.role === 'Owner' ? <span className="badge bg-slate-100">Owner</span> : (
                    <select className="input max-w-[140px] py-1.5 text-xs" value={u.role} onChange={e => setRole(u, e.target.value as Role)}>
                      {ROLES.map(r => <option key={r}>{r}</option>)}
                    </select>
                  )}
                </td>
                <td><span className={`badge ${u.active ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'}`}>{u.active ? 'Active' : 'Disabled'}</span></td>
                <td className="text-xs text-slate-500">{new Date(u.createdAt).toLocaleDateString('en-PK')}</td>
                <td>
                  <div className="flex gap-2 flex-wrap">
                    <button className="btn btn-outline btn-sm" onClick={() => { setPwUser(u); setPw({ old: '', next: '' }); }}>Reset Password</button>
                    {u.id !== me?.id && <button className="btn btn-danger btn-sm" onClick={() => toggle(u)}>{u.active ? 'Disable' : 'Enable'}</button>}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {form && (
        <div className="fixed inset-0 z-20 bg-slate-900/50 flex items-center justify-center p-4" onClick={() => setForm(null)}>
          <div className="bg-white rounded-2xl w-full max-w-md p-6" onClick={e => e.stopPropagation()}>
            <h2 className="text-xl font-bold mb-5">Add User</h2>
            <div className="space-y-4">
              <div><label className="label">Username</label><input className="input" value={form.username} onChange={e => setForm({ ...form, username: e.target.value })} /></div>
              <div><label className="label">Name</label><input className="input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
              <div><label className="label">Email</label><input className="input" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} /></div>
              <div><label className="label">Password (8+ characters)</label><input className="input" type="password" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} /></div>
              <div><label className="label">Role</label><select className="input" value={form.role} onChange={e => setForm({ ...form, role: e.target.value as Role })}>{ROLES.map(r => <option key={r}>{r}</option>)}</select></div>
            </div>
            <div className="flex gap-2 justify-end mt-6">
              <button className="btn btn-outline" onClick={() => setForm(null)}>Cancel</button>
              <button className="btn btn-primary" onClick={save}>Create User</button>
            </div>
          </div>
        </div>
      )}

      {pwUser && (
        <div className="fixed inset-0 z-20 bg-slate-900/50 flex items-center justify-center p-4" onClick={() => setPwUser(null)}>
          <div className="bg-white rounded-2xl w-full max-w-md p-6" onClick={e => e.stopPropagation()}>
            <h2 className="text-xl font-bold mb-1">Reset Password</h2>
            <p className="text-sm text-slate-500 mb-5">User: {pwUser.username}</p>
            <div className="space-y-4">
              {pwUser.id === me?.id && <div><label className="label">Current password</label><input className="input" type="password" value={pw.old} onChange={e => setPw({ ...pw, old: e.target.value })} /></div>}
              <div><label className="label">New password (8+ characters)</label><input className="input" type="password" value={pw.next} onChange={e => setPw({ ...pw, next: e.target.value })} /></div>
            </div>
            <div className="flex gap-2 justify-end mt-6">
              <button className="btn btn-outline" onClick={() => setPwUser(null)}>Cancel</button>
              <button className="btn btn-primary" onClick={resetPw}>Update Password</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
