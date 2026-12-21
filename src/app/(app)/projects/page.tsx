'use client';

import Link from 'next/link';
import { useState } from 'react';
import { addActivity, currentUser, update } from '@/lib/store';
import { useData } from '@/lib/use-store';

export default function ProjectsPage() {
  const data = useData();
  const user = data.users.find(u => u.id === data.session);
  const isAdmin = user && ['Owner', 'Admin'].includes(user.role);
  const visible = isAdmin ? data.projects : data.projects.filter(p => p.members.includes(user?.id || ''));
  const [form, setForm] = useState<{ name: string; type: string; description: string } | null>(null);

  const types = ['Ecommerce', 'Corporate', 'Portfolio', 'Landing Page', 'Blog', 'Other'];

  function create() {
    if (!form) return;
    if (!form.name.trim()) { alert('Project name is required.'); return; }
    const slug = form.name.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '-' + Date.now().toString().slice(-4);
    update(d => {
      d.projects.unshift({
        id: 'p' + Date.now().toString(36),
        name: form.name.trim(),
        slug,
        type: form.type,
        status: 'Active',
        phase: 'Planning',
        description: form.description,
        members: user ? [user.id] : [],
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      });
    });
    const u = currentUser();
    addActivity(u?.username || 'system', 'project_created', 'project', form.name);
    setForm(null);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><h1 className="text-2xl font-bold">Projects</h1><p className="text-slate-500 mt-1">Client website workspaces and their status.</p></div>
        <button className="btn btn-primary" onClick={() => setForm({ name: '', type: 'Ecommerce', description: '' })}>+ New Project</button>
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
        {visible.map(p => (
          <div key={p.id} className="card p-5 hover:shadow-md transition-shadow">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-bold text-lg">{p.name}</h2>
                <div className="text-xs text-slate-500 mt-1">{p.type} · {p.slug}</div>
              </div>
              <span className="badge bg-emerald-50 text-emerald-700">{p.status}</span>
            </div>
            <p className="text-sm text-slate-600 mt-3 line-clamp-2">{p.description || 'No description.'}</p>
            <div className="flex items-center gap-2 mt-4 text-xs text-slate-500 flex-wrap">
              <span className="badge bg-slate-100">Phase: {p.phase}</span>
              <span className="badge bg-slate-100">{p.members.length} member{p.members.length === 1 ? '' : 's'}</span>
            </div>
            <div className="flex gap-2 mt-5">
              <Link href="/storefront" className="btn btn-primary btn-sm">Open Store</Link>
              {isAdmin && <button className="btn btn-outline btn-sm" onClick={() => {
                if (!confirm(`Delete project "${p.name}"?`)) return;
                update(d => { d.projects = d.projects.filter(x => x.id !== p.id); });
                const u = currentUser();
                addActivity(u?.username || 'system', 'project_deleted', 'project', p.name);
              }}>Delete</button>}
            </div>
          </div>
        ))}
        {visible.length === 0 && <div className="card p-10 text-center text-slate-500 md:col-span-2 xl:col-span-3">No projects visible.</div>}
      </div>

      {form && (
        <div className="fixed inset-0 z-20 bg-slate-900/50 flex items-center justify-center p-4" onClick={() => setForm(null)}>
          <div className="bg-white rounded-2xl w-full max-w-md p-6" onClick={e => e.stopPropagation()}>
            <h2 className="text-xl font-bold mb-5">New Project</h2>
            <div className="space-y-4">
              <div><label className="label">Project name</label><input className="input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
              <div><label className="label">Type</label><select className="input" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>{types.map(t => <option key={t}>{t}</option>)}</select></div>
              <div><label className="label">Description</label><textarea className="input" rows={3} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} /></div>
            </div>
            <div className="flex gap-2 justify-end mt-6">
              <button className="btn btn-outline" onClick={() => setForm(null)}>Cancel</button>
              <button className="btn btn-primary" onClick={create}>Create Project</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
