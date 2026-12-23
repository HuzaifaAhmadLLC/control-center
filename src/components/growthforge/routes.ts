export const GROWTHFORGE_SLUG = 'growthforge-marketing-agency';

export const GROWTHFORGE_PAGES = ['services', 'work', 'approach', 'agency', 'insights', 'contact', 'privacy', 'terms'] as const;

export type GrowthForgePage = (typeof GROWTHFORGE_PAGES)[number];

export function isGrowthForgePage(page: string): page is GrowthForgePage {
  return (GROWTHFORGE_PAGES as readonly string[]).includes(page);
}
