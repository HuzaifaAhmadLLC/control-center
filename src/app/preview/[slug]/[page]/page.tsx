'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import GrowthForgeInnerPage from '@/components/growthforge/InnerPage';
import { useData } from '@/lib/use-store';

export default function LocalProjectInnerPage() {
  const params = useParams<{ slug: string; page: string }>();
  const data = useData();
  const project = data.projects.find(item => item.slug === params.slug);

  if (!project) return <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-white"><div className="text-center"><h1 className="text-2xl font-bold">Project preview not found</h1><Link href="/dashboard" className="mt-3 inline-block text-orange-400 hover:underline">Back to Control Center</Link></div></main>;
  if (project.slug === 'growthforge-marketing-agency') return <GrowthForgeInnerPage page={params.page} />;
  return <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 text-white"><div className="text-center"><h1 className="text-2xl font-bold">{project.name}</h1><Link href="/dashboard" className="mt-6 inline-block text-orange-400 hover:underline">Back to Control Center</Link></div></main>;
}
