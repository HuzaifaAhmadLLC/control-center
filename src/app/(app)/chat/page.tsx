'use client';

import { useState } from 'react';
import { addActivity, currentUser, update, uid } from '@/lib/store';
import { useData } from '@/lib/use-store';

export default function ProjectChatPage() {
  const data = useData();
  const [projectId, setProjectId] = useState(data.projects[0]?.id || '');
  const [message, setMessage] = useState('');
  const project = data.projects.find(p => p.id === projectId) || data.projects[0];
  const messages = data.chat.filter(m => m.projectId === project?.id);

  function send() {
    if (!message.trim() || !project) return;
    const actor = currentUser()?.username || 'owner';
    update(d => d.chat.push({ id: uid('msg'), projectId: project.id, at: new Date().toISOString(), sender: actor, senderType: 'owner', text: message.trim() }));
    addActivity(actor, 'project_message_sent', 'project', `${project.name}: ${message.trim().slice(0, 80)}`);
    setMessage('');
  }

  return (
    <div className="space-y-6">
      <div><div className="text-xs font-bold uppercase tracking-widest text-orange-600">ChatGPT project context</div><h1 className="text-2xl font-bold">Project Chat</h1><p className="text-slate-500 mt-1">Keep project source context, agent updates and decisions in one conversation.</p></div>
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
