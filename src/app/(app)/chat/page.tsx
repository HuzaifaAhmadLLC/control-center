'use client';

import { useState } from 'react';
import { addActivity, currentUser, update, uid } from '@/lib/store';
import { useData } from '@/lib/use-store';

export default function ProjectChatPage() {
  const data = useData();
  const [projectId, setProjectId] = useState(data.projects[0]?.id || '');
  const [message, setMessage] = useState('');
  const [idea, setIdea] = useState('');
  const project = data.projects.find(p => p.id === projectId) || data.projects[0];
  const messages = data.chat.filter(m => m.projectId === project?.id);

  function send() {
    if (!message.trim() || !project) return;
    const actor = currentUser()?.username || 'owner';
    const now = new Date().toISOString();
    const workItem = { id: uid('work'), projectId: project.id, prompt: message.trim(), status: 'Queued' as const, progress: 0, currentStep: 'Waiting for local OpenCode worker', assignedAgentIds: project.agentIds, output: 'Prompt queued. The local worker will pick it up and report progress here.', filesChanged: [], workspacePath: project.workspacePath || `projects/${project.slug}`, createdAt: now, updatedAt: now };
    update(d => {
      d.chat.push({ id: uid('msg'), projectId: project.id, at: now, sender: actor, senderType: 'owner', text: message.trim() });
      d.workItems.unshift(workItem);
      const target = d.projects.find(p => p.id === project.id);
      if (target) { target.status = 'In Progress'; target.pipelineStage = 'Prompt queued'; target.updatedAt = now; }
    });
    void fetch('/api/work', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(workItem) }).catch(() => undefined);
    addActivity(actor, 'project_message_sent', 'project', `${project.name}: ${message.trim().slice(0, 80)}`);
    setMessage('');
  }

  function createProjectFromIdea() {
    if (!idea.trim()) return;
    const now = new Date().toISOString();
    const title = idea.trim().split(/\r?\n/)[0].slice(0, 80) || 'New Website Project';
    const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') + '-' + Date.now().toString().slice(-4);
    const id = `p${Date.now().toString(36)}`;
    const workItem = { id: uid('work'), projectId: id, prompt: idea.trim(), status: 'Queued' as const, progress: 0, currentStep: 'Waiting for local OpenCode worker', assignedAgentIds: [] as string[], output: 'New project brief queued for the local worker.', filesChanged: [], workspacePath: `projects/${slug}`, createdAt: now, updatedAt: now };
    update(d => {
      workItem.assignedAgentIds = d.agents.map(a => a.id);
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
      d.chat.unshift({ id: uid('msg'), projectId: id, at: now, sender: 'project-planner', senderType: 'agent', text: 'Idea received. The agent pipeline will first understand the brief, niche, concerns, scope and success criteria before planning work.' });
      d.workItems.unshift(workItem);
    });
    void fetch('/api/work', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(workItem) }).catch(() => undefined);
    addActivity(currentUser()?.username || 'owner', 'project_created_from_idea', 'project', title);
    setProjectId(id);
    setIdea('');
  }

  return (
    <div className="space-y-6">
      <div><div className="text-xs font-bold uppercase tracking-widest text-orange-600">ChatGPT project context</div><h1 className="text-2xl font-bold">Project Chat</h1><p className="text-slate-500 mt-1">Keep project source context, agent updates and decisions in one conversation.</p></div>
      <div className="card p-5 border-orange-200 bg-orange-50/40">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div><h2 className="font-semibold">New idea → Local project</h2><p className="text-sm text-slate-600 mt-1">Tell the built-in project assistant your idea. It will create a local project workspace and assign the full agent pipeline.</p></div>
          <span className="badge bg-white text-orange-700 border border-orange-200">No Vercel deploy before approval</span>
        </div>
        <textarea className="input mt-4 bg-white" rows={3} value={idea} onChange={e => setIdea(e.target.value)} placeholder="Example: I need a premium online learning website for Pakistan with courses, subscriptions and a student dashboard…" />
        <div className="flex justify-end mt-3"><button className="btn btn-primary" onClick={createProjectFromIdea} disabled={!idea.trim()}>Understand Idea &amp; Create Project</button></div>
      </div>
      <div className="grid lg:grid-cols-[280px_1fr] gap-6 items-start">
        <div className="card p-4"><div className="label">Select project</div><div className="space-y-2">{data.projects.map(p => <button key={p.id} onClick={() => setProjectId(p.id)} className={`w-full text-left rounded-lg p-3 text-sm ${project?.id === p.id ? 'bg-orange-50 border border-orange-200' : 'hover:bg-slate-50 border border-transparent'}`}><div className="font-semibold">{p.name}</div><div className="text-xs text-slate-500 mt-1">{p.type} · {p.niche}</div></button>)}</div><div className="mt-5 rounded-lg bg-slate-50 p-3 text-xs text-slate-600"><strong>Project context</strong><div className="mt-2">Agents: {project?.agentIds.length || 0}</div><div>Stage: {project?.pipelineStage}</div><div>Source files: workspace-linked</div></div></div>
        <div className="card overflow-hidden">
          <div className="px-5 py-4 border-b border-slate-200"><h2 className="font-semibold">{project?.name || 'Project conversation'}</h2><p className="text-xs text-slate-500 mt-1">Agent updates, source decisions and delivery notes</p></div>
          <div className="p-5 min-h-[360px] space-y-4 bg-slate-50/60">
            {messages.map(m => <div key={m.id} className={`flex ${m.senderType === 'owner' ? 'justify-end' : 'justify-start'}`}><div className={`max-w-[80%] rounded-xl px-4 py-3 ${m.senderType === 'owner' ? 'bg-orange-600 text-white' : 'bg-white border border-slate-200'}`}><div className={`text-[10px] font-bold uppercase tracking-wide ${m.senderType === 'owner' ? 'text-orange-100' : 'text-slate-500'}`}>{m.sender} · {m.senderType}</div><div className="text-sm mt-1">{m.text}</div><div className={`text-[10px] mt-2 ${m.senderType === 'owner' ? 'text-orange-100' : 'text-slate-400'}`}>{new Date(m.at).toLocaleString('en-PK')}</div></div></div>)}
            {messages.length === 0 && <div className="text-center text-sm text-slate-500 py-12">No messages yet. Start the project conversation.</div>}
          </div>
          <div className="p-4 border-t border-slate-200 flex gap-3"><input className="input" value={message} onChange={e => setMessage(e.target.value)} onKeyDown={e => { if (e.key === 'Enter') send(); }} placeholder="Send instruction or project note to the agents…" /><button className="btn btn-primary" onClick={send}>Send</button></div>
        </div>
      </div>
    </div>
  );
}
