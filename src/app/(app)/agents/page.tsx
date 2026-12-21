'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { addActivity, currentUser, uid, update, type Agent, type AgentStatus } from '@/lib/store';
import { useData, useUser } from '@/lib/use-store';

type FormState = { name: string; username: string; specialty: string; description: string; projectIds: string[]; status: AgentStatus };
const blank: FormState = { name: '', username: '', specialty: 'New Agent Role', description: '', projectIds: [], status: 'Active' };

export default function AgentsPage() {
  const data = useData();
  const user = useUser();
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [form, setForm] = useState<FormState | null>(null);
  const [editing, setEditing] = useState<string | null>(null);
  const [q, setQ] = useState('');
  const [selectedAgent, setSelectedAgent] = useState<Agent | null>(null);

  const isAdmin = !!user && ['Owner', 'Admin', 'Manager'].includes(user.role);
  useEffect(() => { setMounted(true); }, []);
  useEffect(() => { if (mounted && user && !isAdmin) router.replace('/dashboard'); }, [mounted, user, isAdmin, router]);
  if (!mounted || !isAdmin) return <div className="min-h-screen flex items-center justify-center text-slate-500">Loading…</div>;

  const agents = data.agents.filter(a => (a.name + ' ' + a.specialty + ' ' + (a.currentTask || '')).toLowerCase().includes(q.toLowerCase()));
  const working = data.agents.filter(a => a.workingState === 'Working').length;
  const reviewing = data.agents.filter(a => a.workingState === 'Reviewing').length;
  const idle = data.agents.filter(a => a.workingState === 'Idle').length;

  function toggleAgent(a: Agent) {
    const next = a.workingState === 'Working' ? 'Idle' : 'Working';
    update(d => { const target = d.agents.find(x => x.id === a.id); if (target) { target.workingState = next; target.lastActivity = new Date().toISOString(); } });
    addActivity(currentUser()?.username || 'admin', 'agent_state_changed', 'agent', `${a.name} → ${next}`);
  }

  function save() {
    if (!form || !form.name.trim()) { alert('Agent role name is required.'); return; }
    if (editing) {
      update(d => {
        const a = d.agents.find(x => x.id === editing);
        if (a) { a.name = form.name.trim(); a.username = form.username.trim(); a.specialty = form.specialty.trim(); a.description = form.description.trim(); a.projectIds = form.projectIds; a.status = form.status; }
      });
      addActivity(currentUser()?.username || 'admin', 'agent_updated', 'agent', form.name);
    } else {
      update(d => d.agents.push({
        id: uid('agent'), userId: '', name: form.name.trim(), username: form.username.trim() || form.name.toLowerCase().replace(/\s+/g, '-'),
        email: `${form.username || 'agent'}@agents.controlcenter.local`, phone: '', specialty: form.specialty.trim(),
        status: form.status, storeIds: [], projectIds: form.projectIds, tasks: 0, rating: 5, joinedAt: new Date().toISOString(),
        agentType: form.name.trim(), description: form.description.trim(), workingState: 'Idle', currentTask: 'Waiting for assignment',
        machine: 'OpenCode Worker — unassigned', progress: 0, stage: 'Ready', lastActivity: new Date().toISOString(), output: 'No output yet.',
      }));
      addActivity(currentUser()?.username || 'admin', 'agent_created', 'agent', form.name);
    }
    setForm(null); setEditing(null);
  }

  function edit(a: Agent) {
    setEditing(a.id);
    setForm({ name: a.name, username: a.username, specialty: a.specialty, description: a.description || '', projectIds: [...a.projectIds], status: a.status });
  }

  function toggleProject(id: string) {
    if (!form) return;
    setForm({ ...form, projectIds: form.projectIds.includes(id) ? form.projectIds.filter(x => x !== id) : [...form.projectIds, id] });
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-xs font-bold uppercase tracking-widest text-orange-600">OpenCode worker room</div>
          <h1 className="text-2xl font-bold">Agent Office</h1>
          <p className="text-slate-500 mt-1">Role-based AI agents working across every website project. These are software agents, not personal members.</p>
        </div>
        <div className="flex gap-2"><input className="input max-w-[240px]" placeholder="Search agent roles…" value={q} onChange={e => setQ(e.target.value)} />{user?.role !== 'Manager' && <button className="btn btn-primary" onClick={() => { setEditing(null); setForm({ ...blank }); }}>+ Add Agent Role</button>}</div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="card p-4"><div className="stat-label">Total Agents</div><div className="stat-value">{data.agents.length}</div><div className="text-xs text-slate-500 mt-1">Pipeline roles</div></div>
        <div className="card p-4"><div className="stat-label">Working</div><div className="stat-value text-emerald-600">{working}</div><div className="text-xs text-slate-500 mt-1">OpenCode workers online</div></div>
        <div className="card p-4"><div className="stat-label">Reviewing</div><div className="stat-value text-violet-600">{reviewing}</div><div className="text-xs text-slate-500 mt-1">Quality gates</div></div>
        <div className="card p-4"><div className="stat-label">Idle / Ready</div><div className="stat-value text-amber-600">{idle}</div><div className="text-xs text-slate-500 mt-1">Waiting for tasks</div></div>
      </div>

      <div className="rounded-2xl bg-slate-950 p-5 border border-slate-800">
        <div className="flex items-center justify-between mb-4 text-white"><div><h2 className="font-semibold">Live Office Floor</h2><p className="text-xs text-slate-400 mt-1">Each desk represents an OpenCode agent worker.</p></div><span className="badge bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">● {working} workers active</span></div>
        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-4">
          {agents.map(a => (
            <div key={a.id} className="monitor-card p-4 cursor-pointer hover:border-orange-400 transition-colors" onClick={() => setSelectedAgent(a)}>
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2"><span className={`office-light ${a.workingState === 'Working' ? 'on' : a.workingState === 'Blocked' ? 'danger' : 'idle'}`} /><div><div className="font-semibold text-sm">{a.name}</div><div className="text-[11px] text-slate-400">{a.specialty}</div></div></div>
                <span className="text-[10px] text-slate-400">{a.workingState || 'Idle'}</span>
              </div>
              <div className="mt-4 rounded-lg bg-slate-800/80 p-3"><div className="text-[10px] uppercase tracking-wide text-slate-500">Current task</div><div className="text-xs text-slate-200 mt-1 min-h-8">{a.currentTask || 'Waiting for assignment'}</div><div className="text-[10px] text-slate-500 mt-2">{a.machine || 'OpenCode Worker'}</div></div>
              <div className="mt-3"><div className="flex justify-between text-[10px] text-slate-400"><span>{a.stage || 'Ready'}</span><span>{a.progress || 0}%</span></div><div className="h-1.5 rounded-full bg-slate-700 mt-1"><div className="h-full bg-orange-500 rounded-full" style={{ width: `${a.progress || 0}%` }} /></div></div>
              <div className="flex gap-2 mt-4"><button className="btn btn-sm bg-white/10 text-white hover:bg-white/20" onClick={e => { e.stopPropagation(); toggleAgent(a); }}>{a.workingState === 'Working' ? 'Pause' : 'Run Agent'}</button><button className="btn btn-sm bg-white/10 text-slate-300 hover:bg-white/20" onClick={e => { e.stopPropagation(); edit(a); }}>Configure</button><button className="btn btn-sm bg-orange-500/20 text-orange-200 hover:bg-orange-500/30" onClick={e => { e.stopPropagation(); setSelectedAgent(a); }}>View JD</button></div>
            </div>
          ))}
        </div>
      </div>

      {form && (
        <div className="fixed inset-0 z-20 bg-slate-900/60 flex items-center justify-center p-4" onClick={() => { setForm(null); setEditing(null); }}>
          <div className="bg-white rounded-2xl w-full max-w-xl max-h-[90vh] overflow-auto p-6" onClick={e => e.stopPropagation()}>
            <h2 className="text-xl font-bold mb-5">{editing ? 'Configure Agent Role' : 'Add Agent Role'}</h2>
            <div className="grid sm:grid-cols-2 gap-4">
              <div><label className="label">Agent role name</label><input className="input" value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} placeholder="SEO Research Agent" /></div>
              <div><label className="label">System handle</label><input className="input" value={form.username} onChange={e => setForm({ ...form, username: e.target.value })} placeholder="seo-researcher" /></div>
              <div className="sm:col-span-2"><label className="label">Specialty</label><input className="input" value={form.specialty} onChange={e => setForm({ ...form, specialty: e.target.value })} /></div>
              <div className="sm:col-span-2"><label className="label">Agent instructions</label><textarea className="input" rows={4} value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} placeholder="Describe what this OpenCode agent must do…" /></div>
              <div className="sm:col-span-2"><div className="label">Assign projects</div><div className="border rounded-lg p-3 grid sm:grid-cols-2 gap-2">{data.projects.map(p => <label key={p.id} className="flex items-start gap-2 text-sm"><input type="checkbox" className="accent-orange-600 mt-1" checked={form.projectIds.includes(p.id)} onChange={() => toggleProject(p.id)} /><span>{p.name}</span></label>)}</div></div>
            </div>
            <div className="flex gap-2 justify-end mt-6"><button className="btn btn-outline" onClick={() => { setForm(null); setEditing(null); }}>Cancel</button><button className="btn btn-primary" onClick={save}>{editing ? 'Save Agent' : 'Create Agent'}</button></div>
          </div>
        </div>
      )}

      {selectedAgent && (
        <div className="fixed inset-0 z-20 bg-slate-900/70 flex items-center justify-center p-4" onClick={() => setSelectedAgent(null)}>
          <div className="bg-white rounded-2xl w-full max-w-3xl max-h-[92vh] overflow-auto p-6" onClick={e => e.stopPropagation()}>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="text-xs font-bold uppercase tracking-widest text-orange-600">Agent identity &amp; training profile</div>
                <h2 className="text-2xl font-bold mt-1">{selectedAgent.name}</h2>
                <p className="text-sm text-slate-500 mt-1">{selectedAgent.specialty} · <span className="font-mono">{selectedAgent.username}</span></p>
              </div>
              <div className="text-right"><span className="badge bg-emerald-50 text-emerald-700">{selectedAgent.trainingStatus || 'Fully Trained'}</span><div className="text-xs text-slate-500 mt-2">{selectedAgent.trainingProgress || 100}% readiness</div></div>
            </div>
            <div className="mt-5 rounded-xl bg-slate-950 text-slate-100 p-4">
              <div className="flex justify-between text-xs text-slate-400"><span>Principal expert readiness</span><strong className="text-emerald-300">{selectedAgent.trainingProgress || 100}%</strong></div>
              <div className="h-2 rounded-full bg-slate-700 mt-2"><div className="h-full bg-emerald-500 rounded-full" style={{ width: `${selectedAgent.trainingProgress || 100}%` }} /></div>
              <p className="text-xs text-slate-300 mt-3">{selectedAgent.experienceLevel || 'Principal expert operating standard'}</p>
            </div>
            <div className="mt-5"><h3 className="font-semibold">Job Description</h3><p className="text-sm text-slate-600 mt-2 leading-6">{selectedAgent.jobDescription || selectedAgent.description}</p></div>
            <div className="mt-5"><h3 className="font-semibold">What this agent is trained to do</h3><div className="flex flex-wrap gap-2 mt-3">{(selectedAgent.expertise || [selectedAgent.specialty]).map(item => <span key={item} className="badge bg-orange-50 text-orange-700">{item}</span>)}</div></div>
            <div className="grid md:grid-cols-2 gap-5 mt-6">
              <div className="rounded-xl border border-slate-200 p-4"><h3 className="font-semibold">Training modules</h3><ul className="mt-3 space-y-2 text-sm text-slate-600">{(selectedAgent.trainingModules || []).map(item => <li key={item} className="flex gap-2"><span className="text-emerald-600">✓</span>{item}</li>)}</ul></div>
              <div className="rounded-xl border border-slate-200 p-4"><h3 className="font-semibold">Expected outputs</h3><ul className="mt-3 space-y-2 text-sm text-slate-600">{(selectedAgent.expectedOutputs || []).map(item => <li key={item} className="flex gap-2"><span className="text-orange-600">→</span>{item}</li>)}</ul></div>
              <div className="rounded-xl border border-slate-200 p-4"><h3 className="font-semibold">Quality standards</h3><ul className="mt-3 space-y-2 text-sm text-slate-600">{(selectedAgent.qualityStandards || []).map(item => <li key={item} className="flex gap-2"><span className="text-blue-600">◆</span>{item}</li>)}</ul></div>
              <div className="rounded-xl border border-slate-200 p-4"><h3 className="font-semibold">Handoff rules</h3><ul className="mt-3 space-y-2 text-sm text-slate-600">{(selectedAgent.handoffRules || []).map(item => <li key={item} className="flex gap-2"><span className="text-violet-600">↗</span>{item}</li>)}</ul></div>
            </div>
            <div className="mt-5 rounded-xl bg-slate-50 p-4"><h3 className="font-semibold">Operating instruction</h3><p className="text-sm text-slate-600 mt-2 leading-6">{selectedAgent.systemPrompt}</p></div>
            <div className="mt-5 flex flex-wrap gap-3 text-sm"><span className="badge bg-slate-100">Current: {selectedAgent.currentTask}</span><span className="badge bg-slate-100">Stage: {selectedAgent.stage}</span><span className="badge bg-slate-100">Projects: {selectedAgent.projectIds.length}</span></div>
            <div className="flex justify-end mt-6"><button className="btn btn-outline" onClick={() => setSelectedAgent(null)}>Close Profile</button></div>
          </div>
        </div>
      )}
    </div>
  );
}
