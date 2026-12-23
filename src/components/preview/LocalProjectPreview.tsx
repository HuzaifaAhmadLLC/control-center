'use client';

import Link from 'next/link';
import { useData } from '@/lib/use-store';

export default function LocalProjectPreview({ slug }: { slug: string }) {
  const data = useData();
  const project = data.projects.find(p => p.slug === slug);

  if (!project) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-white">
        <div className="text-center">
          <h1 className="text-2xl font-bold">Project preview not found</h1>
          <p className="mt-3 max-w-md text-sm text-slate-400">This preview may only exist in your local Control Center workspace.</p>
          <Link href="/dashboard" className="mt-4 inline-block text-orange-400 hover:underline">
            Back to Control Center
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-white">
      <div className="max-w-xl text-center">
        <span className="badge bg-orange-500/20 text-orange-300">LOCAL ONLY · {project.pipelineStage || project.phase}</span>
        <h1 className="mt-6 text-4xl font-bold">{project.name}</h1>
        <p className="mt-4 text-slate-300">{project.description}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href={`/preview/${project.slug}`} className="btn btn-primary">
            Project home
          </Link>
          <Link href="/dashboard" className="btn">
            Back to Agency Dashboard
          </Link>
        </div>
      </div>
    </main>
  );
}
