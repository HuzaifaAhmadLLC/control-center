'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useData } from '@/lib/use-store';

export default function LocalProjectPreviewPage() {
  const params = useParams<{ slug: string }>();
  const data = useData();
  const project = data.projects.find(p => p.slug === params.slug);

  if (!project) {
    return <main className="min-h-screen flex items-center justify-center bg-slate-950 text-white"><div className="text-center"><h1 className="text-2xl font-bold">Project preview not found</h1><Link href="/dashboard" className="text-orange-400 hover:underline mt-3 inline-block">Back to Control Center</Link></div></main>;
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <header className="border-b border-white/10 px-6 py-4 flex items-center justify-between gap-4">
        <div><div className="text-xs uppercase tracking-[.25em] text-orange-400">Local development preview</div><div className="font-bold mt-1">Project Workspace</div></div>
        <Link href="/dashboard" className="text-sm text-slate-300 hover:text-white">← Agency Control Center</Link>
      </header>
      <section className="max-w-5xl mx-auto px-6 py-20">
        <span className="badge bg-orange-500/20 text-orange-300 border border-orange-500/30">LOCAL ONLY · {project.pipelineStage || project.phase}</span>
        <h1 className="text-4xl md:text-6xl font-bold mt-6 max-w-4xl">{project.name}</h1>
        <p className="text-lg text-slate-300 mt-6 max-w-2xl">{project.description}</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-10">
          <div className="rounded-xl bg-white/5 border border-white/10 p-4"><div className="text-xs text-slate-400 uppercase">Business</div><div className="font-semibold mt-2">{project.business || 'New project'}</div></div>
          <div className="rounded-xl bg-white/5 border border-white/10 p-4"><div className="text-xs text-slate-400 uppercase">Niche</div><div className="font-semibold mt-2">{project.niche || 'Research pending'}</div></div>
          <div className="rounded-xl bg-white/5 border border-white/10 p-4"><div className="text-xs text-slate-400 uppercase">Progress</div><div className="font-semibold mt-2">{project.progress || 0}%</div></div>
          <div className="rounded-xl bg-white/5 border border-white/10 p-4"><div className="text-xs text-slate-400 uppercase">Agents</div><div className="font-semibold mt-2">{project.agentIds.length} assigned</div></div>
        </div>
        <div className="mt-12 rounded-2xl border border-orange-500/30 bg-orange-500/10 p-6">
          <h2 className="text-xl font-bold">Website is being built locally</h2>
          <p className="text-slate-300 mt-2">This project stays on local preview while the research, planning, development, testing and final approval pipeline runs. Vercel deployment is intentionally locked until the Owner approves the final QA.</p>
          <div className="flex flex-wrap gap-3 mt-5"><Link href={`/chat`} className="btn btn-primary">Tell Project ChatGPT an Update</Link><Link href="/projects" className="btn bg-white/10 text-white hover:bg-white/20">View Project Dashboard</Link></div>
        </div>
      </section>
    </main>
  );
}
