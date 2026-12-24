'use client';

import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import {
  ACCENTS,
  BASE,
  services,
  workProjects,
  type AccentKey,
  type Service,
  type WorkProject,
} from './content';
import { insights, type Insight } from './insights-content';
import { InsightCard, Reveal, SectionIntro, serviceIcons } from './ui';

function findService(slug: string): Service | undefined {
  return services.find(service => service.slug === slug);
}

function findWork(slug: string): WorkProject | undefined {
  return workProjects.find(project => project.slug === slug);
}

function findInsight(slug: string): Insight | undefined {
  return insights.find(insight => insight.slug === slug);
}

/** Compact service card used across related-content rails. */
export function ServiceCard({ slug, delay = 0 }: { slug: string; delay?: number }) {
  const service = findService(slug);
  if (!service) return null;
  const accent = ACCENTS[service.accent];
  const Icon = serviceIcons[service.icon];

  return (
    <Reveal delay={delay} className="h-full">
      <article
        className={`group relative flex h-full flex-col rounded-3xl border border-white/10 bg-white/[.04] p-6 transition duration-300 hover:-translate-y-1 hover:bg-white/[.06] sm:p-7 ${accent.border}`}
      >
        <div className="flex items-center justify-between">
          <span className={`flex h-11 w-11 items-center justify-center rounded-full ${accent.soft}`}>
            <Icon size={19} strokeWidth={1.6} className={accent.text} />
          </span>
          <span className="text-xs font-bold tracking-[.18em] text-gray-500">{service.number}</span>
        </div>
        <p className="mt-6 text-[10px] font-bold uppercase tracking-[.2em] text-gray-500">{service.eyebrow}</p>
        <h3 className="mt-2 text-xl font-bold tracking-tight text-white sm:text-2xl">
          <Link
            href={`${BASE}/services/${service.slug}`}
            className="rounded-sm outline-none after:absolute after:inset-0 focus-visible:underline"
          >
            {service.title}
          </Link>
        </h3>
        <p className="mt-2.5 flex-1 text-sm leading-relaxed text-gray-400">{service.short}</p>
        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-sm font-bold text-white">
          <span className="transition group-hover:text-[#9fe8ff]">Explore service</span>
          <ArrowUpRight
            size={16}
            className={`${accent.text} transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5`}
          />
        </div>
      </article>
    </Reveal>
  );
}

/** Compact concept-work card with the required illustrative-concept label. */
export function WorkCard({ slug, delay = 0 }: { slug: string; delay?: number }) {
  const project = findWork(slug);
  if (!project) return null;
  const accent = ACCENTS[project.accent];

  return (
    <Reveal delay={delay} className="h-full">
      <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[.04] transition duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[.06]">
        <div className="relative h-48 overflow-hidden sm:h-56">
          <img
            src={project.image}
            alt={`${project.name} illustrative concept visual`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover opacity-85 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
          />
          <div className={`absolute inset-0 bg-gradient-to-t ${project.gradient} via-transparent to-[#0c1128]/40 mix-blend-multiply`} />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c1128]/80 via-transparent to-transparent" />
          <div className="absolute left-4 top-4 flex flex-wrap gap-2">
            <span className="rounded-full border border-white/20 bg-[#0c1128]/70 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur">
              {project.type}
            </span>
            <span className="rounded-full border border-amber-300/30 bg-amber-300/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-widest text-amber-200 backdrop-blur">
              Concept
            </span>
          </div>
        </div>
        <div className="flex flex-1 flex-col p-6">
          <h3 className="text-2xl font-black tracking-tight text-white">
            <Link
              href={`${BASE}/work/${project.slug}`}
              className="rounded-sm outline-none after:absolute after:inset-0 focus-visible:underline"
            >
              {project.name}
            </Link>
          </h3>
          <p className={`mt-1.5 text-sm font-semibold ${accent.text}`}>{project.tagline}</p>
          <p className="mt-2.5 flex-1 text-sm leading-relaxed text-gray-400">{project.summary}</p>
          <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-sm font-bold text-white">
            <span className="transition group-hover:text-[#9fe8ff]">View the concept</span>
            <ArrowUpRight
              size={16}
              className={`${accent.text} transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5`}
            />
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export function RelatedServices({
  slugs,
  eyebrow = 'Keep exploring',
  title,
  accent,
  intro,
  tone = 'cyan',
  className = 'pb-24 sm:pb-28',
}: {
  slugs: string[];
  eyebrow?: string;
  title: string;
  accent?: string;
  intro?: string;
  tone?: 'cyan' | 'violet';
  className?: string;
}) {
  const items = slugs.map(findService).filter((item): item is Service => Boolean(item));
  if (items.length === 0) return null;

  return (
    <section className={className}>
      <div className="mx-auto max-w-6xl px-6">
        <SectionIntro eyebrow={eyebrow} title={title} accent={accent} tone={tone}>
          {intro}
        </SectionIntro>
        <div
          className={`mt-10 grid gap-4 ${
            items.length >= 3 ? 'md:grid-cols-2 lg:grid-cols-3' : items.length === 2 ? 'md:grid-cols-2' : ''
          }`}
        >
          {items.map((service, index) => (
            <ServiceCard key={service.slug} slug={service.slug} delay={index * 0.05} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function RelatedWork({
  slugs,
  eyebrow = 'Concept work',
  title,
  accent,
  intro,
  tone = 'violet',
  className = 'pb-24 sm:pb-28',
}: {
  slugs: string[];
  eyebrow?: string;
  title: string;
  accent?: string;
  intro?: string;
  tone?: 'cyan' | 'violet';
  className?: string;
}) {
  const items = slugs.map(findWork).filter((item): item is WorkProject => Boolean(item));
  if (items.length === 0) return null;

  return (
    <section className={className}>
      <div className="mx-auto max-w-6xl px-6">
        <SectionIntro eyebrow={eyebrow} title={title} accent={accent} tone={tone}>
          {intro}
        </SectionIntro>
        <div
          className={`mt-10 grid gap-5 ${
            items.length >= 3 ? 'md:grid-cols-2 lg:grid-cols-3' : items.length === 2 ? 'md:grid-cols-2' : ''
          }`}
        >
          {items.map((project, index) => (
            <WorkCard key={project.slug} slug={project.slug} delay={index * 0.06} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function RelatedInsights({
  slugs,
  eyebrow = 'Related reading',
  title,
  accent,
  intro,
  className = 'pb-24 sm:pb-28',
}: {
  slugs: string[];
  eyebrow?: string;
  title: string;
  accent?: string;
  intro?: string;
  className?: string;
}) {
  const items = slugs.map(findInsight).filter((item): item is Insight => Boolean(item));
  if (items.length === 0) return null;

  return (
    <section className={className}>
      <div className="mx-auto max-w-6xl px-6">
        <SectionIntro eyebrow={eyebrow} title={title} accent={accent}>
          {intro}
        </SectionIntro>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((insight, index) => (
            <Reveal key={insight.slug} delay={index * 0.06} className="h-full">
              <InsightCard insight={insight} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

export type ExploreItem = {
  label: string;
  title: string;
  text: string;
  href: string;
  cta: string;
  accent?: AccentKey;
};

/** Four-up "where to next" hub for cross-linking the main sections. */
export function ExploreGrid({
  items,
  eyebrow = 'Keep exploring',
  title = 'The rest of',
  accent = 'the story.',
  className = 'pb-24 sm:pb-28',
}: {
  items: ExploreItem[];
  eyebrow?: string;
  title?: string;
  accent?: string;
  className?: string;
}) {
  return (
    <section className={className}>
      <div className="mx-auto max-w-6xl px-6">
        <SectionIntro eyebrow={eyebrow} title={title} accent={accent} />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((item, index) => {
            const accent = ACCENTS[item.accent ?? 'cyan'];
            return (
              <Reveal key={item.href} delay={index * 0.05} className="h-full">
                <Link
                  href={item.href}
                  className={`group flex h-full flex-col rounded-3xl border border-white/10 bg-white/[.04] p-6 outline-none transition duration-300 hover:-translate-y-1 hover:bg-white/[.06] focus-visible:ring-2 focus-visible:ring-[#7ce7ff]/60 ${accent.border}`}
                >
                  <span className={`text-[10px] font-bold uppercase tracking-[.22em] ${accent.text}`}>{item.label}</span>
                  <h3 className="mt-4 text-xl font-bold tracking-tight text-white">{item.title}</h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-400">{item.text}</p>
                  <span className="mt-6 inline-flex items-center gap-2 border-t border-white/10 pt-4 text-sm font-bold text-white transition group-hover:text-[#9fe8ff]">
                    {item.cta}
                    <ArrowUpRight
                      size={15}
                      className={`${accent.text} transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5`}
                    />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
