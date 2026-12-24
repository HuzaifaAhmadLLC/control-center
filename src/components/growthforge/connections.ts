/**
 * Editorial connections between services, concept work and insights.
 * Used to build contextual internal links across the site.
 */

export type ServiceConnection = {
  pairsWith: string[];
  work: string[];
  insights: string[];
};

export const serviceConnections: Record<string, ServiceConnection> = {
  'brand-strategy': {
    pairsWith: ['web-digital', 'seo-content', 'social-presence'],
    work: ['pixzen', 'genova', 'agentify'],
    insights: ['positioning-before-promotion', 'brand-consistency-without-boredom'],
  },
  'web-digital': {
    pairsWith: ['brand-strategy', 'seo-content', 'analytics-growth'],
    work: ['pixzen', 'wander', 'agentify'],
    insights: ['website-that-explains-itself', 'positioning-before-promotion'],
  },
  'seo-content': {
    pairsWith: ['web-digital', 'brand-strategy', 'analytics-growth'],
    work: ['wander', 'agentify'],
    insights: ['content-system-that-compounds', 'website-that-explains-itself'],
  },
  'paid-growth': {
    pairsWith: ['web-digital', 'analytics-growth', 'brand-strategy'],
    work: ['future', 'agentify'],
    insights: ['paid-ads-after-product-market-fit', 'measure-what-moves-the-business'],
  },
  'social-presence': {
    pairsWith: ['brand-strategy', 'seo-content', 'paid-growth'],
    work: ['genova', 'future'],
    insights: ['brand-consistency-without-boredom', 'content-system-that-compounds'],
  },
  'analytics-growth': {
    pairsWith: ['paid-growth', 'web-digital', 'seo-content'],
    work: ['future', 'pixzen'],
    insights: ['measure-what-moves-the-business', 'paid-ads-after-product-market-fit'],
  },
};

export type WorkConnection = {
  services: string[];
  insights: string[];
};

export const workConnections: Record<string, WorkConnection> = {
  pixzen: {
    services: ['brand-strategy', 'web-digital'],
    insights: ['positioning-before-promotion', 'website-that-explains-itself'],
  },
  wander: {
    services: ['brand-strategy', 'web-digital', 'seo-content'],
    insights: ['website-that-explains-itself', 'content-system-that-compounds'],
  },
  agentify: {
    services: ['brand-strategy', 'web-digital'],
    insights: ['positioning-before-promotion', 'content-system-that-compounds'],
  },
  future: {
    services: ['paid-growth', 'social-presence'],
    insights: ['paid-ads-after-product-market-fit', 'brand-consistency-without-boredom'],
  },
  genova: {
    services: ['brand-strategy', 'social-presence'],
    insights: ['brand-consistency-without-boredom', 'positioning-before-promotion'],
  },
};

export type InsightConnection = {
  service: string;
  work: string;
  related: string[];
};

export const insightConnections: Record<string, InsightConnection> = {
  'positioning-before-promotion': {
    service: 'brand-strategy',
    work: 'pixzen',
    related: ['website-that-explains-itself', 'brand-consistency-without-boredom', 'paid-ads-after-product-market-fit'],
  },
  'website-that-explains-itself': {
    service: 'web-digital',
    work: 'wander',
    related: ['positioning-before-promotion', 'content-system-that-compounds', 'paid-ads-after-product-market-fit'],
  },
  'content-system-that-compounds': {
    service: 'seo-content',
    work: 'agentify',
    related: ['website-that-explains-itself', 'measure-what-moves-the-business', 'brand-consistency-without-boredom'],
  },
  'paid-ads-after-product-market-fit': {
    service: 'paid-growth',
    work: 'future',
    related: ['measure-what-moves-the-business', 'website-that-explains-itself', 'content-system-that-compounds'],
  },
  'measure-what-moves-the-business': {
    service: 'analytics-growth',
    work: 'pixzen',
    related: ['paid-ads-after-product-market-fit', 'website-that-explains-itself', 'content-system-that-compounds'],
  },
  'brand-consistency-without-boredom': {
    service: 'social-presence',
    work: 'genova',
    related: ['positioning-before-promotion', 'content-system-that-compounds', 'website-that-explains-itself'],
  },
};

export const disciplineServiceLinks: Record<string, string[]> = {
  'Strategy & Positioning': ['brand-strategy', 'analytics-growth'],
  'Brand & Design': ['brand-strategy', 'social-presence'],
  'Web & Product': ['web-digital'],
  'Growth & Analytics': ['seo-content', 'paid-growth', 'analytics-growth'],
};

export function getServiceConnection(slug: string): ServiceConnection {
  return serviceConnections[slug] ?? { pairsWith: [], work: [], insights: [] };
}

export function getWorkConnection(slug: string): WorkConnection {
  return workConnections[slug] ?? { services: [], insights: [] };
}

export function getInsightConnection(slug: string): InsightConnection {
  return insightConnections[slug] ?? { service: '', work: '', related: [] };
}
