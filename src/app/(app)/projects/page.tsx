'use client';

import { useState } from 'react';
import { addActivity, currentUser, update, type Project, type ProjectStatus } from '@/lib/store';
import { useData, useUser } from '@/lib/use-store';

const STATUSES: ProjectStatus[] = ['Active', 'In Progress', 'Planning', 'Completed', 'On Hold'];
const types = ['Ecommerce', 'Corporate', 'Portfolio', 'Landing Page', 'Blog', 'Other'];

type FormState = {
  name: string; type: string; status: ProjectStatus; phase: string;
  description: string; storeId: string; agentIds: string[];
};

const blank: FormState = { name: '', type: 'Ecommerce', status: 'Planning', phase: 'Planning', description: '', storeId: '', agentIds: [] };

export default function ProjectsPage() {
  const data = useData();
  const user = useUser();
  const isAdmin = user && ['Owner', 'Admin'].includes(user.role);
  const myAgent = data.agents.find(a => a.userId === user?.id);
  const visible = isAdmin ? data.projects : data.projects.filter(p => myAgent?.projectIds.includes(p.id));
  const [form, setForm] = useState<FormState | null>(null);
  const [editId, setEditId] = useState<string | null>(null);
  const [q, setQ] = useState('');

  const list = visible.filter(p => (p.name + p.type + p.description).toLowerCase().includes(q.toLowerCase()));

  function save() {
    if (!form) return;
    if (!form.name.trim()) { alert('Project name is required.'); return; }
    const now = new Date().toISOString();
    const slug = form.name.toLowerCase().trim().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '-' + Date.now().toString().slice(-4);
    if (editId) {
      update(d => {
        const p = d.projects.find(x => x.id === editId);
        if (p) {
          p.name = form.name.trim(); p.type = form.type; p.status = form.status; p.phase = form.phase.trim();
          p.description = form.description.trim(); p.storeId = form.storeId || null; p.agentIds = form.agentIds;
          p.updatedAt = now;
        }
      });
      addActivity(currentUser()?.username || 'system', 'project_updated', 'project', form.name);
    } else {
      update(d => {
        d.projects.unshift({
          id: 'p' + Date.now().toString(36), name: form.name.trim(), slug, type: form.type,
          status: form.status, phase: form.phase.trim() || 'Planning', description: form.description.trim(),
          storeId: form.storeId || null, agentIds: form.agentIds, createdAt: now, updatedAt: now,
        });
      });
      addActivity(currentUser()?.username || 'system', 'project_created', 'project', form.name);
    }
    setForm(null); setEditId(null);
  }

  function startEdit(p: Project) {
    setEditId(p.id);
    setForm({
      name: p.name, type: p.type, status: p.status, phase: p.phase, description: p.description,
      storeId: p.storeId || '', agentIds: [...p.agentIds],
    });
  }

  function remove(p: Project) {
    if (!confirm(`Delete project "${p.name}"?`)) return;
    update(d => { d.projects = d.projects.filter(x => x.id !== p.id); });
    addActivity(currentUser()?.username || 'system', 'project_deleted', 'project', p.name);
  }

  function toggleAgent(id: string) {
    if (!form) return;
    setForm({ ...form, agentIds: form.agentIds.includes(id) ? form.agentIds.filter(x => x !== id) : [...form.agentIds, id] });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold">All Websites &amp; Projects</h1>
          <p className="text-slate-500 mt-1">Every business website in the agency pipeline, with agents, stages, testing and approval status.</p>
        </div>
        <div className="flex gap-2">
          <input className="input max-w-[220px]" placeholder="Search projects…" value={q} onChange={e => setQ(e.target.value)} />
          {isAdmin && <button className="btn btn-primary" onClick={() => { setEditId(null); setForm({ ...blank }); }}>+ New Project</button>}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="card p-4"><div className="stat-label">Total Projects</div><div className="stat-value">{data.projects.length}</div><div className="text-xs text-slate-500 mt-1">Across business niches</div></div>
        <div className="card p-4"><div className="stat-label">In Development</div><div className="stat-value">{data.projects.filter(p => p.status === 'In Progress').length}</div><div className="text-xs text-slate-500 mt-1">Agents actively building</div></div>
        <div className="card p-4"><div className="stat-label">Testing</div><div className="stat-value">{data.projects.filter(p => p.approvalStatus === 'Testing').length}</div><div className="text-xs text-slate-500 mt-1">QA pipeline</div></div>
        <div className="card p-4"><div className="stat-label">Needs Approval</div><div className="stat-value">{data.projects.filter(p => p.approvalStatus === 'Awaiting Approval').length + data.projects.filter(p => p.approvalStatus === 'Testing').length}</div><div className="text-xs text-slate-500 mt-1">Owner / manager gate</div></div>
      </div>

      <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
        {list.map(p => {
          const store = data.stores.find(s => s.id === p.storeId);
          return (
            <div key={p.id} className="card p-5 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-bold text-lg">{p.name}</h2>
                  <div className="text-xs text-slate-500 mt-1">{p.type} · {p.business || 'Agency project'} · {p.niche || 'General'}</div>
                </div>
                <span className={`badge ${p.status === 'Active' ? 'bg-emerald-50 text-emerald-700' : p.status === 'In Progress' ? 'bg-blue-50 text-blue-700' : p.status === 'Completed' ? 'bg-slate-100 text-slate-700' : 'bg-amber-50 text-amber-700'}`}>{p.status}</span>
              </div>
              <p className="text-sm text-slate-600 mt-3 line-clamp-2">{p.description || 'No description.'}</p>
              <div className="flex flex-wrap gap-2 mt-4 text-xs">
                <span className="badge bg-slate-100">Phase: {p.phase}</span>
                {store && <span className="badge bg-orange-50 text-orange-700">Store: {store.name}</span>}
                <span className="badge bg-slate-100">{p.agentIds.length} agent{p.agentIds.length === 1 ? '' : 's'}</span>
                {p.approvalStatus && <span className="badge bg-violet-50 text-violet-700">{p.approvalStatus}</span>}
              </div>
              <div className="mt-3 text-xs text-slate-500">
                <strong>Agents:</strong> {p.agentIds.map(id => data.agents.find(a => a.id === id)?.name).filter(Boolean).join(', ') || 'Unassigned'}
              </div>
              <div className="mt-3">
                <div className="flex justify-between text-[11px] text-slate-500"><span>{p.pipelineStage || p.phase}</span><span>{p.progress || 0}% · {p.tasksDone || 0}/{p.tasksTotal || 0} tasks</span></div>
                <div className="h-2 rounded-full bg-slate-100 mt-1 overflow-hidden"><div className="h-full rounded-full bg-orange-500" style={{ width: `${p.progress || 0}%` }} /></div>
              </div>
              {isAdmin && (
                <div className="flex gap-2 mt-4">
                  <button className="btn btn-outline btn-sm" onClick={() => startEdit(p)}>Edit</button>
                  <button className="btn btn-danger btn-sm" onClick={() => remove(p)}>Delete</button>
                </div>
              )}
            </div>
          );
        })}
        {list.length === 0 && <div className="card p-10 text-center text-slate-500 md:col-span-2 xl:col-span-3">No projects found.</div>}
      </div>

      {form && (
        <div className="fixed inset-0 z-20 bg-slate-900/50 flex items-center justify-center p-4" onClick={() => { setForm(null); setEditId(null); }}>
          <div className="bg-white rounded-2xl w-full max-w-xl max-h-[90vh] overflow-auto p-6" onClick={e => e.stopPropagation()}>
            <h2 className="text-xl font-bold mb-5">{editId ? 'Edit Project' : 'New Project'}</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="sm:col-span-2"><label className="label">Project name</label><input className="input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} /></div>
              <div><label className="label">Type</label><select className="input" value={form.type} onChange={e => setForm({ ...form, type: e.target.value })}>{types.map(t => <option key={t}>{t}</option>)}</select></div>
              <div><label className="label">Status</label><select className="input" value={form.status} onChange={e => setForm({ ...form, status: e.target.value as ProjectStatus })}>{STATUSES.map(s => <option key={s}>{s}</option>)}</select></div>
              <div><label className="label">Phase</label><input className="input" value={form.phase} onChange={e => setForm({ ...form, phase: e.target.value })} /></div>
              <div><label className="label">Linked store</label>
                <select className="input" value={form.storeId} onChange={e => setForm({ ...form, storeId: e.target.value })}>
                  <option value="">None</option>
                  {data.stores.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
                </select>
              </div>
              <div className="sm:col-span-2"><label className="label">Description</label><textarea className="input" rows={3} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} /></div>
              <div className="sm:col-span-2">
                <div className="label">Assigned agents</div>
                <div className="border rounded-lg p-3 grid sm:grid-cols-2 gap-1">
                  {data.agents.map(a => (
                    <label key={a.id} className="flex items-center gap-2 text-sm">
                      <input type="checkbox" className="accent-orange-600" checked={form.agentIds.includes(a.id)} onChange={() => toggleAgent(a.id)} />
                      {a.name}
                    </label>
                  ))}
                  {data.agents.length === 0 && <div className="text-xs text-slate-500">No agents yet.</div>}
                </div>
              </div>
            </div>
            <div className="flex gap-2 justify-end mt-6">
              <button className="btn btn-outline" onClick={() => { setForm(null); setEditId(null); }}>Cancel</button>
              <button className="btn btn-primary" onClick={save}>{editId ? 'Save Changes' : 'Create Project'}</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
