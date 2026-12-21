'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { addActivity, currentUser, uid, update, type Agent, type AgentStatus } from '@/lib/store';
import { useData, useUser } from '@/lib/use-store';

type FormState = {
  name: string; username: string; email: string; phone: string; password: string;
  specialty: string; storeIds: string[]; projectIds: string[]; status: AgentStatus;
};

const blank: FormState = {
  name: '', username: '', email: '', phone: '', password: 'Agent@123',
  specialty: 'Store Operations', storeIds: [], projectIds: [], status: 'Active',
};

export default function AgentsPage() {
  const data = useData();
  const user = useUser();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [form, setForm] = useState<FormState | null>(null);
  const [editId, setEditId] = useState<string | null>(null);
  const [q, setQ] = useState('');

  const isAdmin = !!user && ['Owner', 'Admin'].includes(user.role);
  useEffect(() => { setMounted(true); }, []);
  useEffect(() => { if (mounted && user && !isAdmin) router.replace('/dashboard'); }, [mounted, user, isAdmin, router]);

  const list = data.agents.filter(a => (a.name + a.username + a.specialty).toLowerCase().includes(q.toLowerCase()));

  if (!mounted || !isAdmin) return <div className="min-h-screen flex items-center justify-center text-slate-500">Loading…</div>;

  function save() {
    if (!form) return;
    if (!form.name.trim() || !form.username.trim()) { alert('Name and username are required.'); return; }
    if (!editId && data.users.some(u => u.username.toLowerCase() === form.username.toLowerCase())) {
      alert('Username already exists.'); return;
    }
    const actor = currentUser()?.username || 'system';
    if (editId) {
      update(d => {
        const a = d.agents.find(x => x.id === editId);
        if (a) {
          a.name = form.name.trim(); a.email = form.email.trim(); a.phone = form.phone.trim();
          a.specialty = form.specialty.trim(); a.status = form.status;
          a.storeIds = form.storeIds; a.projectIds = form.projectIds;
        }
        const u = d.users.find(x => x.username.toLowerCase() === form.username.toLowerCase());
        if (u) { u.name = form.name.trim(); u.email = form.email.trim(); }
      });
      addActivity(actor, 'agent_updated', 'agent', form.name);
    } else {
      const userId = uid('u');
      const agentId = uid('a');
      update(d => {
        d.users.push({
          id: userId, username: form.username.trim(), password: form.password || 'Agent@123',
          role: 'Agent', name: form.name.trim(), email: form.email.trim(), active: true,
          createdAt: new Date().toISOString(),
        });
        d.agents.push({
          id: agentId, userId, name: form.name.trim(), username: form.username.trim(),
          email: form.email.trim(), phone: form.phone.trim(), specialty: form.specialty.trim(),
          status: form.status, storeIds: form.storeIds, projectIds: form.projectIds,
          tasks: 0, rating: 5, joinedAt: new Date().toISOString(),
        });
      });
      addActivity(actor, 'agent_created', 'agent', `${form.name} (@${form.username})`);
    }
    setForm(null); setEditId(null);
  }

  function toggleStatus(a: Agent) {
    const next: AgentStatus = a.status === 'Active' ? 'Inactive' : 'Active';
    update(d => {
      const t = d.agents.find(x => x.id === a.id);
      if (t) t.status = next;
      const u = d.users.find(x => x.id === a.userId);
      if (u) u.active = next === 'Active';
    });
    addActivity(currentUser()?.username || 'system', 'agent_status_changed', 'agent', `${a.name} → ${next}`);
  }

  function startEdit(a: Agent) {
    setEditId(a.id);
    setForm({
      name: a.name, username: a.username, email: a.email, phone: a.phone, password: '',
      specialty: a.specialty, storeIds: [...a.storeIds], projectIds: [...a.projectIds], status: a.status,
    });
  }

  function toggleInList(field: 'storeIds' | 'projectIds', id: string) {
    if (!form) return;
    const arr = form[field];
    setForm({ ...form, [field]: arr.includes(id) ? arr.filter(x => x !== id) : [...arr, id] });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">Agents</h1>
          <p className="text-slate-500 mt-1">Team members handling your stores and projects.</p>
        </div>
        <div className="flex gap-2">
          <input className="input max-w-[220px]" placeholder="Search agents…" value={q} onChange={e => setQ(e.target.value)} />
          <button className="btn btn-primary" onClick={() => { setEditId(null); setForm({ ...blank }); }}>+ Add Agent</button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
        {list.map(a => (
          <div key={a.id} className="card p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start gap-3">
              <div className="w-11 h-11 rounded-full bg-orange-100 text-orange-700 flex items-center justify-center font-bold">{a.name.slice(0, 2).toUpperCase()}</div>
              <div className="flex-1 min-w-0">
                <div className="font-bold leading-tight">{a.name}</div>
                <div className="text-xs text-slate-500">@{a.username} · {a.specialty}</div>
              </div>
              <span className={`badge ${a.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : 'bg-slate-100 text-slate-600'}`}>{a.status}</span>
            </div>
            <div className="grid grid-cols-3 gap-2 mt-4 text-center">
              <div className="bg-slate-50 rounded-lg p-2"><div className="text-sm font-bold">{a.storeIds.length}</div><div className="text-[10px] text-slate-500 uppercase">Stores</div></div>
              <div className="bg-slate-50 rounded-lg p-2"><div className="text-sm font-bold">{a.projectIds.length}</div><div className="text-[10px] text-slate-500 uppercase">Projects</div></div>
              <div className="bg-slate-50 rounded-lg p-2"><div className="text-sm font-bold">★ {a.rating}</div><div className="text-[10px] text-slate-500 uppercase">Rating</div></div>
            </div>
            <div className="mt-4 text-xs text-slate-500">
              <div><strong>Phone:</strong> {a.phone || '—'}</div>
              <div className="mt-1"><strong>Stores:</strong> {a.storeIds.map(id => data.stores.find(s => s.id === id)?.name).filter(Boolean).join(', ') || 'None'}</div>
              <div className="mt-1"><strong>Projects:</strong> {a.projectIds.map(id => data.projects.find(p => p.id === id)?.name).filter(Boolean).join(', ') || 'None'}</div>
            </div>
            <div className="flex gap-2 mt-4">
              <button className="btn btn-outline btn-sm" onClick={() => startEdit(a)}>Edit</button>
              <button className="btn btn-outline btn-sm" onClick={() => toggleStatus(a)}>{a.status === 'Active' ? 'Deactivate' : 'Activate'}</button>
            </div>
          </div>
        ))}
        {list.length === 0 && <div className="card p-10 text-center text-slate-500 md:col-span-2 xl:col-span-3">No agents found.</div>}
      </div>

      {form && (
        <div className="fixed inset-0 z-20 bg-slate-900/50 flex items-center justify-center p-4" onClick={() => { setForm(null); setEditId(null); }}>
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-auto p-6" onClick={e => e.stopPropagation()}>
            <h2 className="text-xl font-bold mb-5">{editId ? 'Edit Agent' : 'Add Agent'}</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div><label className="label">Full name</label><input className="input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
              <div><label className="label">Username</label><input className="input" value={form.username} onChange={e => setForm({ ...form, username: e.target.value })} disabled={!!editId} /></div>
              <div><label className="label">Email</label><input className="input" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} /></div>
              <div><label className="label">Phone</label><input className="input" value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} /></div>
              <div><label className="label">Specialty</label><input className="input" value={form.specialty} onChange={e => setForm({ ...form, specialty: e.target.value })} /></div>
              {!editId && <div><label className="label">Login password</label><input className="input" value={form.password} onChange={e => setForm({ ...form, password: e.target.value })} /></div>}
              <div><label className="label">Status</label>
                <select className="input" value={form.status} onChange={e => setForm({ ...form, status: e.target.value as AgentStatus })}>
                  <option>Active</option><option>On Leave</option><option>Inactive</option>
                </select>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-4 mt-5">
              <div>
                <div className="label">Assign Stores</div>
                <div className="border rounded-lg p-3 space-y-1 max-h-40 overflow-auto">
                  {data.stores.map(s => (
                    <label key={s.id} className="flex items-center gap-2 text-sm">
                      <input type="checkbox" className="accent-orange-600" checked={form.storeIds.includes(s.id)} onChange={() => toggleInList('storeIds', s.id)} />
                      {s.name}
                    </label>
                  ))}
                  {data.stores.length === 0 && <div className="text-xs text-slate-500">No stores yet.</div>}
                </div>
              </div>
              <div>
                <div className="label">Assign Projects</div>
                <div className="border rounded-lg p-3 space-y-1 max-h-40 overflow-auto">
                  {data.projects.map(p => (
                    <label key={p.id} className="flex items-center gap-2 text-sm">
                      <input type="checkbox" className="accent-orange-600" checked={form.projectIds.includes(p.id)} onChange={() => toggleInList('projectIds', p.id)} />
                      {p.name}
                    </label>
                  ))}
                  {data.projects.length === 0 && <div className="text-xs text-slate-500">No projects yet.</div>}
                </div>
              </div>
            </div>
            <div className="flex gap-2 justify-end mt-6">
              <button className="btn btn-outline" onClick={() => { setForm(null); setEditId(null); }}>Cancel</button>
              <button className="btn btn-primary" onClick={save}>{editId ? 'Save Changes' : 'Create Agent'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
