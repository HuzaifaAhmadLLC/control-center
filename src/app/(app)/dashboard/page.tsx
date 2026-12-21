'use client';

import Link from 'next/link';
import { useData, useUser } from '@/lib/use-store';

export default function DashboardPage() {
  const data = useData();
  const user = useUser();
  const isOwner = user?.role === 'Owner';
  const working = data.agents.filter(a => a.workingState === 'Working').length;
  const review = data.agents.filter(a => a.workingState === 'Reviewing').length;
  const blockers = data.projects.filter(p => p.health === 'Blocked').length;
  const pendingApprovals = data.approvals.filter(a => a.status === 'Pending').length;
  const activeWork = data.workItems.filter(w => w.status !== 'Completed').length;
  const totalTasks = data.projects.reduce((sum, p) => sum + (p.tasksTotal || 0), 0);
  const doneTasks = data.projects.reduce((sum, p) => sum + (p.tasksDone || 0), 0);
  const avgProgress = data.projects.length
    ? Math.round(data.projects.reduce((sum, p) => sum + (p.progress || 0), 0) / data.projects.length)
    : 0;

  const stats = [
    { label: 'Active Projects', value: data.projects.filter(p => p.status !== 'Completed').length, note: `${data.projects.length} total projects`, href: '/projects', color: 'orange' },
    { label: 'Working Agents', value: working, note: `${data.agents.length} agents in office`, href: '/agents', color: 'emerald' },
    { label: 'Tasks Completed', value: `${doneTasks}/${totalTasks}`, note: `${avgProgress}% average progress`, href: '/reports', color: 'blue' },
    { label: 'Awaiting Approval', value: pendingApprovals, note: blockers ? `${blockers} blocked project` : 'Pipeline moving', href: '/approvals', color: 'violet' },
    { label: 'Live Work Queue', value: activeWork, note: 'Prompts waiting / in progress', href: '/work', color: 'blue' },
  ];

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="text-xs font-bold uppercase tracking-widest text-orange-600">{isOwner ? 'Owner control room' : 'Team operations room'}</div>
          <h1 className="text-2xl font-bold">Agency Development Dashboard</h1>
          <p className="text-slate-500 mt-1">All projects, agents and delivery gates in one workspace. Welcome, {user?.name || user?.username}.</p>
        </div>
        <Link href="/projects" className="btn btn-primary">+ Start Project</Link>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
        {stats.map(s => (
          <Link key={s.label} href={s.href} className="card p-5 hover:shadow-md transition-shadow">
            <div className="stat-label">{s.label}</div>
            <div className="stat-value">{s.value}</div>
            <div className="text-xs text-slate-500 mt-2">{s.note}</div>
          </Link>
        ))}
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-[1.35fr_1fr] gap-6">
        <div className="card">
          <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
            <div><h2 className="font-semibold">Project Pipeline</h2><p className="text-xs text-slate-500 mt-1">Multi-agent delivery status by website</p></div>
            <Link href="/projects" className="text-sm text-orange-600 hover:underline font-medium">All projects →</Link>
          </div>
          <div className="p-5 space-y-4">
            {data.projects.map(p => (
              <div key={p.id}>
                <div className="flex items-center justify-between gap-3 text-sm">
                  <div className="min-w-0"><div className="font-semibold truncate">{p.name}</div><div className="text-xs text-slate-500">{p.business} · {p.niche} · {p.pipelineStage}</div></div>
                  <span className={`badge shrink-0 ${p.health === 'Blocked' ? 'bg-red-50 text-red-700' : p.health === 'Needs Review' ? 'bg-amber-50 text-amber-700' : 'bg-emerald-50 text-emerald-700'}`}>{p.health}</span>
                </div>
                <div className="mt-2 h-2 rounded-full bg-slate-100 overflow-hidden"><div className="h-full bg-orange-500 rounded-full" style={{ width: `${p.progress || 0}%` }} /></div>
                <div className="flex justify-between text-[11px] text-slate-500 mt-1"><span>{p.tasksDone || 0}/{p.tasksTotal || 0} tasks · {p.agentIds.length} agents</span><span>{p.progress || 0}%</span></div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
            <div><h2 className="font-semibold">Agent Office</h2><p className="text-xs text-slate-500 mt-1">Live OpenCode worker activity</p></div>
            <Link href="/agents" className="text-sm text-orange-600 hover:underline font-medium">Open office →</Link>
          </div>
          <div className="p-5 space-y-3">
            {data.agents.slice(0, 6).map(a => (
              <div key={a.id} className="flex items-center gap-3 border border-slate-100 rounded-lg p-3">
                <div className={`office-light ${a.workingState === 'Working' ? 'on' : a.workingState === 'Blocked' ? 'danger' : 'idle'}`} />
                <div className="min-w-0 flex-1"><div className="font-semibold text-sm truncate">{a.name}</div><div className="text-xs text-slate-500 truncate">{a.currentTask}</div></div>
                <div className="text-right text-[11px] text-slate-500">{a.workingState}<br /><span className="font-semibold">{a.progress}%</span></div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        <div className="card xl:col-span-2">
          <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between"><h2 className="font-semibold">Recent Reports</h2><Link href="/reports" className="text-sm text-orange-600 hover:underline">View reports →</Link></div>
          <div className="p-5 space-y-3">
            {data.reports.map(r => (
              <div key={r.id} className="flex items-start gap-3 border border-slate-100 rounded-lg p-3">
                <span className="badge bg-slate-100 shrink-0">{r.type}</span>
                <div className="min-w-0"><div className="font-semibold text-sm">{r.title}</div><div className="text-xs text-slate-500 mt-1">{r.summary}</div></div>
                <span className="text-[11px] text-slate-500 ml-auto">{r.status}</span>
              </div>
            ))}
          </div>
        </div>
        <div className="card">
          <div className="px-5 py-4 border-b border-slate-200"><h2 className="font-semibold">Delivery Gates</h2></div>
          <div className="p-5 space-y-3 text-sm">
            <div className="flex justify-between"><span className="text-slate-500">Agents working</span><strong className="text-emerald-600">{working}</strong></div>
            <div className="flex justify-between"><span className="text-slate-500">Agents reviewing</span><strong>{review}</strong></div>
            <div className="flex justify-between"><span className="text-slate-500">Pending approvals</span><strong className="text-violet-600">{pendingApprovals}</strong></div>
            <div className="flex justify-between"><span className="text-slate-500">Blockers</span><strong className={blockers ? 'text-red-600' : 'text-emerald-600'}>{blockers}</strong></div>
            <Link href="/approvals" className="btn btn-dark w-full mt-2">Open Approval Gate</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
