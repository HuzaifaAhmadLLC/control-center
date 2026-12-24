import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getService, getWorkProject, services, workProjects } from '@/components/growthforge/content';
import { getInsight, insights } from '@/components/growthforge/insights-content';
import GrowthForgeInnerPage from '@/components/growthforge/InnerPage';
import { GROWTHFORGE_SLUG } from '@/components/growthforge/routes';
import LocalProjectPreview from '@/components/preview/LocalProjectPreview';

const GF_SLUG = GROWTHFORGE_SLUG;

// Prerender every service, concept-work and insight detail page as static HTML.
export function generateStaticParams() {
  return [
    ...services.map(service => ({ slug: GF_SLUG, page: 'services', detail: service.slug })),
    ...workProjects.map(project => ({ slug: GF_SLUG, page: 'work', detail: project.slug })),
    ...insights.map(insight => ({ slug: GF_SLUG, page: 'insights', detail: insight.slug })),
  ];
}

type Params = { slug: string; page: string; detail: string };

type DetailMeta = { title: string; description: string; image?: string };

function resolveDetailMeta(page: string, detail: string): DetailMeta | null {
  if (page === 'services') {
    const service = getService(detail);
    if (!service) return null;
    return {
      title: `${service.title} — Services | GrowthForge`,
      description: service.description,
    };
  }
  if (page === 'work') {
    const project = getWorkProject(detail);
    if (!project) return null;
    return {
      title: `${project.name} — Illustrative Concept | GrowthForge`,
      description: `${project.tagline} ${project.summary} An illustrative concept direction by GrowthForge — not a client engagement.`,
      image: project.image,
    };
  }
  if (page === 'insights') {
    const insight = getInsight(detail);
    if (!insight) return null;
    return {
      title: `${insight.title} | GrowthForge Insights`,
      description: insight.excerpt,
      image: insight.cover,
    };
  }
  return null;
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug, page, detail } = await params;
  if (slug !== GF_SLUG) return {};
  const meta = resolveDetailMeta(page, detail);
  if (!meta) return {};
  return {
    title: meta.title,
    description: meta.description,
    openGraph: {
      title: meta.title,
      description: meta.description,
      type: 'article',
      ...(meta.image ? { images: [{ url: meta.image }] } : {}),
    },
  };
}

export default async function PreviewDetailPage({ params }: { params: Promise<Params> }) {
  const { slug, page, detail } = await params;
  if (slug !== GF_SLUG) return <LocalProjectPreview slug={slug} />;

  const valid = page === 'services' || page === 'work' || page === 'insights';
  if (!valid || !resolveDetailMeta(page, detail)) notFound();

  return <GrowthForgeInnerPage page={page} detail={detail} />;
}
