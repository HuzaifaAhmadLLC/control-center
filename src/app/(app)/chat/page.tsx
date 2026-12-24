'use client';

import { useState } from 'react';
import { addActivity, currentUser, update, uid, type WorkItem } from '@/lib/store';
import { useData } from '@/lib/use-store';

export default function ProjectChatPage() {
  const data = useData();
  const [projectId, setProjectId] = useState(data.projects[0]?.id || '');
  const [message, setMessage] = useState('');
  const [idea, setIdea] = useState('');
  const [notice, setNotice] = useState<{ kind: 'success' | 'warning'; text: string } | null>(null);
  const project = data.projects.find(p => p.id === projectId) || data.projects[0];
  const messages = data.chat.filter(m => m.projectId === project?.id);

  async function queueWorkItem(workItem: object) {
    try {
      const response = await fetch('/api/work', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(workItem),
      });
      if (response.status === 403) {
        setNotice({ kind: 'warning', text: 'This hosted page cannot send coding tasks to your PC. Open the Control Center locally on the same machine as the OpenCode worker.' });
        return;
      }
      if (response.status === 503) {
        setNotice({ kind: 'warning', text: 'The queue could not save this task durably. Start the local Control Center worker or configure persistent storage before submitting.' });
        return;
      }
      if (!response.ok) throw new Error('Work queue API rejected the prompt.');

      const statusResponse = await fetch('/api/worker', { cache: 'no-store' });
      const worker = statusResponse.ok ? await statusResponse.json() as { online?: boolean } : null;
      setNotice(worker?.online
        ? { kind: 'success', text: 'Prompt reached the local queue. The connected OpenCode worker can pick it up.' }
        : { kind: 'warning', text: 'Prompt was accepted by this app, but no local worker is connected here. It will not run until OpenCode worker is started on the same machine.' });
    } catch {
      setNotice({ kind: 'warning', text: 'Saved in this browser only. The work queue API is unavailable, so the bot cannot see this prompt yet.' });
    }
  }

  async function send() {
    if (!message.trim() || !project) return;
    const actor = currentUser()?.username || 'owner';
    const now = new Date().toISOString();
    const workItem: WorkItem = { id: uid('work'), projectId: project.id, type: 'project-task', prompt: message.trim(), status: 'Queued', progress: 0, currentStep: 'Waiting for local OpenCode worker', assignedAgentIds: project.agentIds, assignedAgentProfiles: project.agentIds.flatMap(id => { const agent = data.agents.find(item => item.id === id); return agent ? [{ id: agent.id, name: agent.name, specialty: agent.specialty, systemPrompt: agent.systemPrompt || '', expectedOutputs: agent.expectedOutputs || [], qualityStandards: agent.qualityStandards || [], handoffRules: agent.handoffRules || [] }] : []; }), output: 'Saved locally; waiting for a connected OpenCode worker.', filesChanged: [], workspacePath: project.workspacePath || `projects/${project.slug}`, createdAt: now, updatedAt: now };
    update(d => {
      d.chat.push({ id: uid('msg'), projectId: project.id, at: now, sender: actor, senderType: 'owner', text: message.trim() });
      d.workItems.unshift(workItem);
      const target = d.projects.find(p => p.id === project.id);
      if (target) { target.status = 'In Progress'; target.pipelineStage = 'Prompt queued'; target.updatedAt = now; }
    });
    addActivity(actor, 'project_message_sent', 'project', `${project.name}: ${message.trim().slice(0, 80)}`);
    setMessage('');
    await queueWorkItem(workItem);
  }

  async function createProjectFromIdea() {
    if (!idea.trim()) return;
    const now = new Date().toISOString();
    const title = idea.trim().split(/\r?\n/)[0].slice(0, 80) || 'New Website Project';
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '-' + Date.now().toString().slice(-4);
    const id = `p${Date.now().toString(36)}`;
    const workItem: WorkItem = { id: uid('work'), projectId: id, type: 'project-task', prompt: idea.trim(), status: 'Queued', progress: 0, currentStep: 'Waiting for local OpenCode worker', assignedAgentIds: [], output: 'Saved locally; waiting for a connected OpenCode worker.', filesChanged: [], workspacePath: `projects/${slug}`, createdAt: now, updatedAt: now };
    update(d => {
      workItem.assignedAgentIds = d.agents.map(a => a.id);
      workItem.assignedAgentProfiles = d.agents.map(agent => ({ id: agent.id, name: agent.name, specialty: agent.specialty, systemPrompt: agent.systemPrompt || '', expectedOutputs: agent.expectedOutputs || [], qualityStandards: agent.qualityStandards || [], handoffRules: agent.handoffRules || [] }));
      d.projects.unshift({
        id, name: title, slug, type: 'Website', status: 'Planning', phase: 'Idea Intake',
        description: idea.trim(), storeId: null, agentIds: d.agents.map(a => a.id),
        createdAt: now, updatedAt: now, business: 'New Client Project', niche: 'To be researched',
        client: 'To be confirmed', priority: 'Medium', progress: 0, tasksTotal: 0, tasksDone: 0,
        health: 'Needs Review', approvalStatus: 'Not Started', pipelineStage: 'Idea Intake',
        previewUrl: `http://127.0.0.1:3010/preview/${slug}`, localUrl: `http://127.0.0.1:3010/preview/${slug}`,
        deploymentStatus: 'Local Testing', workspacePath: `projects/${slug}`,
      });
      d.chat.unshift({ id: uid('msg'), projectId: id, at: now, sender: currentUser()?.username || 'owner', senderType: 'owner', text: `New local project created from idea: ${idea.trim()}` });
      d.workItems.unshift(workItem);
    });
    addActivity(currentUser()?.username || 'owner', 'project_created_from_idea', 'project', title);
    setProjectId(id);
    setIdea('');
    await queueWorkItem(workItem);
  }

  return (
    <div className="space-y-6">
      <div><div className="text-xs font-bold uppercase tracking-widest text-orange-600">Local OpenCode task queue</div><h1 className="text-2xl font-bold">Project Chat</h1><p className="text-slate-500 mt-1">Submit a project brief or maintenance task. The local OpenCode worker edits the selected workspace when it is connected.</p></div>
      {notice && <div role="status" aria-live="polite" className={`rounded-xl border p-4 text-sm ${notice.kind === 'success' ? 'border-emerald-200 bg-emerald-50 text-emerald-800' : 'border-amber-200 bg-amber-50 text-amber-900'}`}>{notice.text}</div>}
      <div className="card p-5 border-orange-200 bg-orange-50/40">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div><h2 className="font-semibold">New project brief → coding task</h2><p className="text-sm text-slate-600 mt-1">This creates a local project record and queues your brief for OpenCode. It is not processed unless the local worker is connected.</p></div>
          <span className="badge bg-white text-orange-700 border border-orange-200">Deploys still require approval</span>
        </div>
        <textarea className="input mt-4 bg-white" rows={3} value={idea} onChange={e => setIdea(e.target.value)} placeholder="Example: I need a premium online learning website for Pakistan with courses, subscriptions and a student dashboard…" />
        <div className="flex justify-end mt-3"><button className="btn btn-primary" onClick={() => void createProjectFromIdea()} disabled={!idea.trim()}>Create project &amp; queue brief</button></div>
      </div>
      <div className="grid lg:grid-cols-[280px_1fr] gap-6 items-start">
        <div className="card p-4"><div className="label">Select project</div><div className="space-y-2">{data.projects.map(p => <button key={p.id} onClick={() => setProjectId(p.id)} className={`w-full text-left rounded-lg p-3 text-sm ${project?.id === p.id ? 'bg-orange-50 border border-orange-200' : 'hover:bg-slate-50 border border-transparent'}`}><div className="font-semibold">{p.name}</div><div className="text-xs text-slate-500 mt-1">{p.type} · {p.niche}</div></button>)}</div><div className="mt-5 rounded-lg bg-slate-50 p-3 text-xs text-slate-600"><strong>Project context</strong><div className="mt-2">Agents: {project?.agentIds.length || 0}</div><div>Stage: {project?.pipelineStage}</div><div>Source files: workspace-linked</div></div></div>
        <div className="card overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200"><h2 className="font-semibold">{project?.name || 'Project conversation'}</h2><p className="text-xs text-slate-500 mt-1">Agent updates, source decisions and delivery notes</p></div>
          <div className="p-5 min-h-[360px] space-y-4 bg-slate-50/60">
            {messages.map(m => <div key={m.id} className={`flex ${m.senderType === 'owner' ? 'justify-end' : 'justify-start'}`}><div className={`max-w-[80%] rounded-xl px-4 py-3 ${m.senderType === 'owner' ? 'bg-orange-600 text-white' : 'bg-white border border-slate-200'}`}><div className={`text-[10px] font-bold uppercase tracking-wide ${m.senderType === 'owner' ? 'text-orange-100' : 'text-slate-500'}`}>{m.sender} · {m.senderType}</div><div className="text-sm mt-1">{m.text}</div><div className={`text-[10px] mt-2 ${m.senderType === 'owner' ? 'text-orange-100' : 'text-slate-400'}`}>{new Date(m.at).toLocaleString('en-PK')}</div></div></div>)}
            {messages.length === 0 && <div className="text-center text-sm text-slate-500 py-12">No messages yet. Start the project conversation.</div>}
          </div>
          <div className="p-4 border-t border-slate-200 flex gap-3"><input className="input" value={message} onChange={e => setMessage(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') void send(); }} placeholder="Describe the website change you want…" /><button className="btn btn-primary" onClick={() => void send()}>Queue task</button></div>
        </div>
      </div>
    </div>
  );
}
