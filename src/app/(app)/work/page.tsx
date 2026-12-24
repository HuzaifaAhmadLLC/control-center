'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { useData } from '@/lib/use-store';
import { useWorkerStatus } from '@/lib/use-worker-status';
import type { WorkItem } from '@/lib/store';

export default function WorkQueuePage() {
  const data = useData();
  const worker = useWorkerStatus();
  const [remoteItems, setRemoteItems] = useState<WorkItem[]>([]);
  const [remoteLoaded, setRemoteLoaded] = useState(false);

  useEffect(() => {
    let alive = true;
    const sync = async () => {
      try {
        const response = await fetch('/api/work', { cache: 'no-store' });
        if (!response.ok) return;
        const items = await response.json() as WorkItem[];
        if (alive) {
          setRemoteItems(items);
          setRemoteLoaded(true);
        }
      } catch {
        // Keep the local browser snapshot visible if the queue API is unreachable.
      }
    };
    void sync();
    const timer = window.setInterval(sync, 3000);
    return () => { alive = false; window.clearInterval(timer); };
  }, []);

  const items = remoteLoaded ? remoteItems : data.workItems;
  const active = items.filter(w => w.type !== 'growthforge-enquiry' && w.status !== 'Completed');
  const workerLabel = !worker.online
    ? 'Not connected'
    : worker.state === 'busy'
      ? 'Working'
      : worker.state === 'error'
        ? 'Needs attention'
        : worker.state === 'starting'
          ? 'Starting'
          : 'Ready';
  const workerTone = !worker.online || worker.state === 'error'
    ? 'bg-red-50 text-red-700 border-red-200'
    : worker.state === 'busy'
      ? 'bg-blue-50 text-blue-700 border-blue-200'
      : 'bg-emerald-50 text-emerald-700 border-emerald-200';

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><div className="text-xs font-bold uppercase tracking-widest text-orange-600">Local OpenCode bridge</div><h1 className="text-2xl font-bold">Live Work Queue</h1><p className="text-slate-500 mt-1">Project prompts run through one local OpenCode coding worker. Contact enquiries stay out of the coding queue.</p></div>
        <Link href="/chat" className="btn btn-primary">+ Send New Prompt</Link>
      </div>
      <div className={`rounded-2xl border p-5 ${worker.online ? 'border-emerald-200 bg-emerald-50' : 'border-amber-200 bg-amber-50'}`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className={worker.online ? 'font-semibold text-emerald-900' : 'font-semibold text-amber-900'}>OpenCode worker · local machine only</h2>
            <p className={`mt-1 text-sm ${worker.online ? 'text-emerald-800' : 'text-amber-800'}`}>
              {worker.online
                ? worker.state === 'error'
                  ? worker.error || worker.currentStep
                  : worker.currentStep
                : 'This page has no worker heartbeat. Vercel cannot reach a worker on your PC; run the Control Center locally on the same machine as OpenCode.'}
            </p>
          </div>
          <span className={`badge border ${workerTone}`}>{workerLabel} · {active.length} project tasks</span>
        </div>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <code className="rounded-lg bg-slate-900 px-4 py-3 text-xs text-emerald-300">npm run agency:start</code>
          <span className="text-xs text-slate-600">Starts the local app and worker in the background; requires OpenCode CLI installed and signed in.</span>
        </div>
      </div>
      <div className="space-y-4">
        {items.map(item => {
          const project = data.projects.find(p => p.id === item.projectId);
          const isEnquiry = item.type === 'growthforge-enquiry';
          return <div key={item.id} className="card p-5">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="min-w-0"><div className="text-xs uppercase tracking-wide text-slate-500">{isEnquiry ? 'Website enquiry · owner follow-up' : project?.name || 'Unknown project'} · {item.id}</div><h2 className="font-semibold text-lg mt-1">{item.prompt}</h2></div>
              <span className={`badge ${isEnquiry ? 'bg-violet-50 text-violet-700' : item.status === 'In Progress' ? 'bg-blue-50 text-blue-700' : item.status === 'Completed' ? 'bg-emerald-50 text-emerald-700' : item.status === 'Blocked' ? 'bg-red-50 text-red-700' : 'bg-amber-50 text-amber-700'}`}>{isEnquiry ? 'Needs triage' : item.status}</span>
            </div>
            <div className="mt-4 flex justify-between text-xs text-slate-500"><span>{item.currentStep}</span><strong>{item.progress}%</strong></div>
            <div className="h-2 rounded-full bg-slate-100 mt-2 overflow-hidden"><div className="h-full rounded-full bg-orange-500 transition-all" style={{ width: `${item.progress}%` }} /></div>
            <div className="grid sm:grid-cols-3 gap-3 mt-4 text-xs"><div className="rounded-lg bg-slate-50 p-3"><div className="text-slate-500">Assigned role profiles</div><strong>{item.assignedAgentIds.length}</strong></div><div className="rounded-lg bg-slate-50 p-3"><div className="text-slate-500">Files changed</div><strong>{item.filesChanged.length}</strong></div><div className="rounded-lg bg-slate-50 p-3"><div className="text-slate-500">Last update</div><strong>{new Date(item.updatedAt).toLocaleString('en-PK')}</strong></div></div>
            <div className="mt-4 rounded-lg border border-slate-100 p-3 text-sm text-slate-600">{item.output}</div>
          </div>;
        })}
        {items.length === 0 && <div className="card p-12 text-center"><div className="text-3xl">▶</div><h2 className="font-semibold mt-3">No work queued</h2><p className="text-sm text-slate-500 mt-1">Send a project idea or website task from Project Chat.</p><Link href="/chat" className="btn btn-primary mt-4">Open Project Chat</Link></div>}
      </div>
    </div>
  );
}
