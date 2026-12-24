import type { Metadata } from 'next';
import GrowthForgeApp from '@/components/growthforge/App';
import { GROWTHFORGE_SLUG } from '@/components/growthforge/routes';
import LocalProjectPreview from '@/components/preview/LocalProjectPreview';

const GF_SLUG = GROWTHFORGE_SLUG;

// Prerender the GrowthForge home at build time so Vercel can serve static HTML
// from the edge. Other project slugs still render on demand.
export function generateStaticParams() {
  return [{ slug: GF_SLUG }];
}

export const metadata: Metadata = {
  title: 'GrowthForge — Strategy, Design & Growth',
  description:
    'GrowthForge is a strategy-led digital agency helping ambitious teams sharpen their story, elevate their digital presence and grow what comes next. Explore brand strategy, web experience, SEO, paid growth and analytics services.',
  openGraph: {
    title: 'GrowthForge — Build the Reality.',
    description: 'Strategy, design and growth for ambitious teams. Imagine the future. Then build the reality.',
    type: 'website',
    images: [{ url: '/growthforge/hero-city.jpg', width: 2752, height: 1536, alt: 'GrowthForge — Build the Reality.' }],
  },
};

export default async function PreviewPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  if (slug === GF_SLUG) return <GrowthForgeApp />;
  return <LocalProjectPreview slug={slug} />;
}
