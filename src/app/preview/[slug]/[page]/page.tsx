import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import GrowthForgeInnerPage from '@/components/growthforge/InnerPage';
import { GROWTHFORGE_PAGES, GROWTHFORGE_SLUG, isGrowthForgePage, type GrowthForgePage } from '@/components/growthforge/routes';
import LocalProjectPreview from '@/components/preview/LocalProjectPreview';

const GF_SLUG = GROWTHFORGE_SLUG;

// Prerender all GrowthForge inner pages at build time; other slugs stay dynamic.
export function generateStaticParams() {
  return GROWTHFORGE_PAGES.map(page => ({ slug: GF_SLUG, page }));
}

const PAGE_META: Record<GrowthForgePage, { title: string; description: string }> = {
  services: {
    title: 'Services — Strategy, Design & Growth | GrowthForge',
    description:
      'Six connected capabilities: brand strategy, web and digital experience, SEO and content, paid growth, social presence and analytics. Explore what each service includes, how it runs and who it is for.',
  },
  work: {
    title: 'Work — Illustrative Concepts | GrowthForge',
    description:
      'Explore GrowthForge concept directions across creative technology, travel, AI, automotive and digital identity. Illustrative explorations of strategy, story and interaction.',
  },
  approach: {
    title: 'Approach — Less Theatre, More Traction | GrowthForge',
    description:
      'A clear four-phase process — Discover, Define, Design and Deliver — that turns a business question into a sharper position, a better experience and a measurable next move.',
  },
  agency: {
    title: 'Agency — Think Further, Move Forward | GrowthForge',
    description:
      'GrowthForge is a small, senior, strategy-led digital agency. Learn what we believe, the disciplines we bring together, who we work with and what we refuse to do.',
  },
  insights: {
    title: 'Insights — Useful Thinking, No Filler | GrowthForge',
    description:
      'Practical notes on positioning, digital experience, content, paid growth, measurement and brand consistency from the GrowthForge team.',
  },
  contact: {
    title: 'Contact — Start a Project | GrowthForge',
    description:
      'Tell us what you are building, launching or trying to change. Share a short brief and the GrowthForge team will reply with a useful point of view and a clear next step.',
  },
  privacy: {
    title: 'Privacy Policy | GrowthForge',
    description: 'How GrowthForge collects, uses and protects the information you share with us.',
  },
  terms: {
    title: 'Terms of Service | GrowthForge',
    description: 'The principles that govern use of the GrowthForge website and how we work with clients.',
  },
};

export async function generateMetadata({ params }: { params: Promise<{ slug: string; page: string }> }): Promise<Metadata> {
  const { slug, page } = await params;
  if (slug !== GF_SLUG || !isGrowthForgePage(page)) return {};
  const meta = PAGE_META[page];
  return {
    title: meta.title,
    description: meta.description,
    openGraph: { title: meta.title, description: meta.description, type: 'website' },
  };
}

export default async function PreviewInnerPage({ params }: { params: Promise<{ slug: string; page: string }> }) {
  const { slug, page } = await params;
  if (slug !== GF_SLUG) return <LocalProjectPreview slug={slug} />;
  if (!isGrowthForgePage(page)) notFound();
  return <GrowthForgeInnerPage page={page} />;
}
