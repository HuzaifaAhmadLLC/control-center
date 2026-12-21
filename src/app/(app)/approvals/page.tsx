'use client';

import { addActivity, currentUser, update } from '@/lib/store';
import { useData } from '@/lib/use-store';

export default function ApprovalsPage() {
  const data = useData();
  function decide(id: string, status: 'Approved' | 'Changes Requested') {
    update(d => {
      const a = d.approvals.find(x => x.id === id);
      if (a) a.status = status;
      if (a) {
        const p = d.projects.find(x => x.id === a.projectId);
        if (p) { p.approvalStatus = status === 'Approved' ? 'Approved' : 'Testing'; p.health = status === 'Approved' ? 'Healthy' : 'Needs Review'; }
      }
    });
    addActivity(currentUser()?.username || 'owner', status === 'Approved' ? 'approval_granted' : 'changes_requested', 'approval', id);
  }
  const pending = data.approvals.filter(a => a.status === 'Pending');
  return (
    <div className="space-y-6">
      <div><div className="text-xs font-bold uppercase tracking-widest text-orange-600">Owner / manager gate</div><h1 className="text-2xl font-bold">Approvals</h1><p className="text-slate-500 mt-1">Final testing results must pass this gate before content or products are published.</p></div>
      <div className="grid grid-cols-3 gap-4"><div className="card p-4"><div className="stat-label">Pending</div><div className="stat-value text-violet-600">{pending.length}</div></div><div className="card p-4"><div className="stat-label">Approved</div><div className="stat-value text-emerald-600">{data.approvals.filter(a => a.status === 'Approved').length}</div></div><div className="card p-4"><div className="stat-label">Changes Requested</div><div className="stat-value text-amber-600">{data.approvals.filter(a => a.status === 'Changes Requested').length}</div></div></div>
      <div className="space-y-4">{data.approvals.map(a => { const p = data.projects.find(x => x.id === a.projectId); return <div key={a.id} className="card p-5"><div className="flex flex-wrap justify-between gap-4"><div><div className="text-xs font-bold uppercase text-slate-500">{a.stage} · {a.requestedBy}</div><h2 className="font-bold text-lg mt-1">{p?.name}</h2><p className="text-sm text-slate-600 mt-2">{a.note}</p></div><span className={`badge self-start ${a.status === 'Pending' ? 'bg-violet-50 text-violet-700' : a.status === 'Approved' ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>{a.status}</span></div>{a.status === 'Pending' && <div className="flex gap-2 mt-5"><button className="btn btn-primary btn-sm" onClick={() => decide(a.id, 'Approved')}>Approve &amp; Release</button><button className="btn btn-outline btn-sm" onClick={() => decide(a.id, 'Changes Requested')}>Request Changes</button></div>}</div>; })}</div>
    </div>
  );
}
