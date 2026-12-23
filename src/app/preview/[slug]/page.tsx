'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import GrowthForgeApp from '@/components/growthforge/App';
import { useData } from '@/lib/use-store';

export default function LocalProjectPreviewPage() {
  const params = useParams<{ slug: string }>();
  const data = useData();
  const project = data.projects.find(p => p.slug === params.slug);

  if (!project) return <main className="min-h-screen flex items-center justify-center bg-slate-950 text-white"><div className="text-center"><h1 className="text-2xl font-bold">Project preview not found</h1><Link href="/dashboard" className="text-orange-400 hover:underline mt-3 inline-block">Back to Control Center</Link></div></main>;
  if (project.slug === 'growthforge-marketing-agency') return <GrowthForgeApp />;
  return <main className="min-h-screen flex items-center justify-center bg-slate-950 text-white"><div className="max-w-xl text-center px-6"><span className="badge bg-orange-500/20 text-orange-300">LOCAL ONLY · {project.pipelineStage || project.phase}</span><h1 className="text-4xl font-bold mt-6">{project.name}</h1><p className="text-slate-300 mt-4">{project.description}</p><Link href="/dashboard" className="btn btn-primary mt-8">Back to Agency Dashboard</Link></div></main>;
}
