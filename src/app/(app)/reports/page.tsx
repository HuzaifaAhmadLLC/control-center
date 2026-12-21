'use client';

import { useState } from 'react';
import { addActivity, currentUser, update, uid } from '@/lib/store';
import { useData } from '@/lib/use-store';

export default function ReportsPage() {
  const data = useData();
  const [type, setType] = useState('all');
  const list = data.reports.filter(r => type === 'all' || r.type === type);
  const runs = data.activity.filter(a => a.action.includes('test') || a.action.includes('bug') || a.action.includes('pipeline'));

  function addReport() {
    const project = data.projects[0];
    if (!project) return;
    update(d => d.reports.unshift({ id: uid('rpt'), projectId: project.id, at: new Date().toISOString(), author: currentUser()?.username || 'owner', type: 'Progress', title: `${project.name} progress update`, summary: 'Manual progress report created from the agency control room.', status: 'Open' }));
    addActivity(currentUser()?.username || 'owner', 'report_created', 'project', project.name);
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4"><div><div className="text-xs font-bold uppercase tracking-widest text-orange-600">Evidence & history</div><h1 className="text-2xl font-bold">Reports &amp; History</h1><p className="text-slate-500 mt-1">Agent reports, QA runs, bug history and project delivery evidence.</p></div><div className="flex gap-2"><select className="input max-w-[160px]" value={type} onChange={e => setType(e.target.value)}><option value="all">All reports</option><option>Progress</option><option>QA</option><option>Bug</option><option>Final</option></select><button className="btn btn-primary" onClick={addReport}>+ New Report</button></div></div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4"><div className="card p-4"><div className="stat-label">Reports</div><div className="stat-value">{data.reports.length}</div></div><div className="card p-4"><div className="stat-label">QA Reports</div><div className="stat-value">{data.reports.filter(r => r.type === 'QA' || r.type === 'Final').length}</div></div><div className="card p-4"><div className="stat-label">Bug Reports</div><div className="stat-value">{data.reports.filter(r => r.type === 'Bug').length}</div></div><div className="card p-4"><div className="stat-label">Pipeline Events</div><div className="stat-value">{runs.length}</div></div></div>
      <div className="card overflow-hidden"><table className="table"><thead><tr><th>Report</th><th>Project</th><th>Author Agent</th><th>Type</th><th>Status</th><th>When</th></tr></thead><tbody>{list.map(r => <tr key={r.id}><td><div className="font-semibold">{r.title}</div><div className="text-xs text-slate-500 mt-1">{r.summary}</div></td><td>{data.projects.find(p => p.id === r.projectId)?.name || '—'}</td><td className="font-mono text-xs">{r.author}</td><td><span className="badge bg-slate-100">{r.type}</span></td><td><span className={`badge ${r.status === 'Approved' ? 'bg-emerald-50 text-emerald-700' : r.status === 'Resolved' ? 'bg-blue-50 text-blue-700' : 'bg-amber-50 text-amber-700'}`}>{r.status}</span></td><td className="text-xs text-slate-500">{new Date(r.at).toLocaleString('en-PK')}</td></tr>)}{list.length === 0 && <tr><td colSpan={6} className="text-center py-8 text-slate-500">No reports found.</td></tr>}</tbody></table></div>
      <div className="card"><div className="px-5 py-4 border-b border-slate-200"><h2 className="font-semibold">Recent pipeline history</h2></div><div className="p-5 space-y-3">{runs.slice(0, 10).map(a => <div key={a.id} className="flex gap-3 text-sm"><span className="text-xs text-slate-400 whitespace-nowrap">{new Date(a.at).toLocaleString('en-PK')}</span><span><strong>{a.actor}</strong> · {a.detail}</span></div>)}</div></div>
    </div>
  );
}
