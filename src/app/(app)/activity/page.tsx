'use client';

import { useState } from 'react';
import { formatPKR } from '@/lib/store';
import { useData } from '@/lib/use-store';

export default function ActivityPage() {
  const data = useData();
  const [q, setQ] = useState('');
  const list = data.activity.filter(a =>
    (a.action + ' ' + a.actor + ' ' + a.entity + ' ' + a.detail).toLowerCase().includes(q.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><h1 className="text-2xl font-bold">Activity Log</h1><p className="text-slate-500 mt-1">Actions across the workspace and store.</p></div>
        <input className="input max-w-xs" placeholder="Filter activity…" value={q} onChange={e => setQ(e.target.value)} />
      </div>
      <div className="card overflow-hidden">
        <table className="table">
          <thead><tr><th>When</th><th>Actor</th><th>Action</th><th>Entity</th><th>Details</th></tr></thead>
          <tbody>
            {list.map(a => (
              <tr key={a.id}>
                <td className="text-xs text-slate-500 whitespace-nowrap">{new Date(a.at).toLocaleString('en-PK')}</td>
                <td className="font-medium">{a.actor}</td>
                <td><span className="badge bg-slate-100">{a.action}</span></td>
                <td>{a.entity}</td>
                <td className="text-slate-600">{a.detail}</td>
              </tr>
            ))}
            {list.length === 0 && <tr><td colSpan={5} className="text-center text-slate-500 py-8">No activity recorded.</td></tr>}
          </tbody>
        </table>
      </div>
    </div>
  );
}
