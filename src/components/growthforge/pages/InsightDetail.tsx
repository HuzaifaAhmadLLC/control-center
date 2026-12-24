'use client';

import { ArrowLeft, ArrowUpRight, Check, Clock } from 'lucide-react';
import Link from 'next/link';
import { getInsightConnection } from '../connections';
import { BASE, getService, getWorkProject } from '../content';
import { getInsight, insights, type Insight } from '../insights-content';
import { ServiceCard, WorkCard } from '../Related';
import { ButtonLink, CtaBand, Eyebrow, InsightCard, PageHero, Reveal, SectionIntro } from '../ui';

export default function InsightDetail({ insight }: { insight: Insight }) {
  const connection = getInsightConnection(insight.slug);
  const relatedService = getService(connection.service);
  const relatedWork = getWorkProject(connection.work);
  const connected = connection.related
    .map(slug => getInsight(slug))
    .filter((item): item is Insight => Boolean(item));
  const related = (connected.length > 0 ? connected : insights.filter(item => item.slug !== insight.slug)).slice(0, 3);

  return (
    <>
      <PageHero
        compact
        align="left"
        eyebrow={`${insight.category} · ${insight.readTime}`}
        title={insight.title}
        description={insight.excerpt}
        breadcrumb={[
          { label: 'Home', href: BASE },
          { label: 'Insights', href: `${BASE}/insights` },
          { label: insight.category },
        ]}
      />

      <section className="mx-auto max-w-6xl px-6 pb-14 pt-10">
        <Reveal>
          <div className="flex flex-wrap items-center justify-between gap-4 border-y border-white/10 py-5 text-sm text-gray-400">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
              <span className="font-semibold text-white">{insight.author}</span>
              <span aria-hidden="true" className="hidden h-1 w-1 rounded-full bg-gray-600 sm:block" />
              <span>{insight.date}</span>
              <span aria-hidden="true" className="hidden h-1 w-1 rounded-full bg-gray-600 sm:block" />
              <span className="inline-flex items-center gap-1.5">
                <Clock size={14} className="text-[#00f0ff]" />
                {insight.readTime}
              </span>
            </div>
            <Link href={`${BASE}/insights`} className="group inline-flex items-center gap-2 text-sm font-bold text-gray-300 transition hover:text-white">
              <ArrowLeft size={15} className="transition group-hover:-translate-x-0.5" />
              All insights
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.08}>
          <figure className="relative m-0 mt-8 overflow-hidden rounded-[2rem] border border-white/10">
            <div className="aspect-[16/9] sm:aspect-[21/9]">
              <img
                src={insight.cover}
                alt=""
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover opacity-90"
              />
            </div>
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0c1128] via-[#0c1128]/20 to-transparent" />
            <figcaption className="absolute bottom-5 left-6 right-6 flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full border border-white/15 bg-[#0c1128]/70 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#00f0ff] backdrop-blur">{insight.category}</span>
              <span className="text-xs font-medium text-white/60">GrowthForge Insights</span>
            </figcaption>
          </figure>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-10 lg:grid-cols-[1fr_20rem] lg:gap-14">
          <article className="min-w-0">
            {insight.blocks.map((block, index) => {
              if (block.type === 'heading') {
                return (
                  <h2 key={index} className="mt-12 text-2xl font-black leading-tight tracking-tight text-white first:mt-0 sm:text-3xl">
                    {block.text}
                  </h2>
                );
              }
              if (block.type === 'list') {
                return (
                  <ul key={index} className="mt-5 space-y-3">
                    {block.items.map(item => (
                      <li key={item} className="flex gap-3 text-base leading-relaxed text-gray-300 sm:text-lg">
                        <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#00f0ff]/10">
                          <Check size={12} className="text-[#00f0ff]" strokeWidth={3} />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                );
              }
              if (block.type === 'quote') {
                return (
                  <blockquote key={index} className="my-9 rounded-3xl border border-[#00f0ff]/20 bg-gradient-to-br from-[#15235c] to-[#0d1230] p-7 sm:p-9">
                    <p className="text-xl font-bold leading-snug tracking-tight text-white sm:text-2xl">&ldquo;{block.text}&rdquo;</p>
                  </blockquote>
                );
              }
              return (
                <p key={index} className="mt-5 text-base leading-[1.85] text-gray-300 first:mt-0 sm:text-lg">
                  {block.text}
                </p>
              );
            })}

            <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8">
              <p className="text-sm text-gray-500">Written by <span className="font-semibold text-gray-300">{insight.author}</span></p>
              <Link href={`${BASE}/insights`} className="group inline-flex items-center gap-2 text-sm font-bold text-gray-300 transition hover:text-white">
                <ArrowLeft size={15} className="transition group-hover:-translate-x-0.5" />
                Back to all insights
              </Link>
            </div>
          </article>

          <aside className="space-y-5 lg:sticky lg:top-32 lg:self-start">
            {insight.takeaways.length > 0 && (
              <Reveal>
                <div className="rounded-3xl border border-white/10 bg-white/[.04] p-6 sm:p-7">
                  <Eyebrow>Key takeaways</Eyebrow>
                  <ul className="mt-5 space-y-4">
                    {insight.takeaways.map(takeaway => (
                      <li key={takeaway} className="flex gap-3 text-sm leading-relaxed text-gray-300">
                        <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#b026ff]" />
                        <span>{takeaway}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            )}
            <Reveal delay={0.08}>
              <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#17255a] via-[#111a44] to-[#0d1230] p-6 sm:p-7">
                <div aria-hidden="true" className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full bg-[#b026ff]/20 blur-3xl" />
                <div className="relative">
                  <Eyebrow tone="violet">Put this into practice</Eyebrow>
                  <h3 className="mt-4 text-2xl font-black leading-tight tracking-tight text-white">Want help applying this to your business?</h3>
                  <p className="mt-3 text-sm leading-relaxed text-gray-400">Bring us the context and we will turn the idea into a focused plan with clear next steps.</p>
                  {(relatedService || relatedWork) && (
                    <div className="mt-5 space-y-2.5 border-t border-white/10 pt-4">
                      {relatedService && (
                        <Link
                          href={`${BASE}/services/${relatedService.slug}`}
                          className="group flex items-center justify-between gap-3 text-sm font-semibold text-[#9fe8ff] transition hover:text-white"
                        >
                          <span>
                            <span className="block text-[10px] font-bold uppercase tracking-[.2em] text-gray-500">Related service</span>
                            {relatedService.title}
                          </span>
                          <ArrowUpRight size={15} className="shrink-0 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </Link>
                      )}
                      {relatedWork && (
                        <Link
                          href={`${BASE}/work/${relatedWork.slug}`}
                          className="group flex items-center justify-between gap-3 text-sm font-semibold text-[#9fe8ff] transition hover:text-white"
                        >
                          <span>
                            <span className="block text-[10px] font-bold uppercase tracking-[.2em] text-gray-500">Concept to explore</span>
                            {relatedWork.name} — {relatedWork.tagline}
                          </span>
                          <ArrowUpRight size={15} className="shrink-0 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </Link>
                      )}
                    </div>
                  )}
                  <div className="mt-6">
                    <ButtonLink href={`${BASE}/contact`} className="w-full">
                      Start a conversation
                    </ButtonLink>
                  </div>
                </div>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>

      {(relatedService || relatedWork) && (
        <section className="mx-auto max-w-6xl px-6 pb-24 sm:pb-28">
          <SectionIntro eyebrow="Where this shows up" title="From thinking to" accent="practice.">
            See how this point of view connects to the way we work with clients and the directions we explore.
          </SectionIntro>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {relatedService && <ServiceCard slug={relatedService.slug} />}
            {relatedWork && <WorkCard slug={relatedWork.slug} delay={0.06} />}
          </div>
        </section>
      )}

      <section className="border-y border-white/5 bg-white/[.02] py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div>
              <Eyebrow>Keep reading</Eyebrow>
              <h2 className="mt-4 text-3xl font-black tracking-tighter text-white sm:text-4xl">More notes worth your time.</h2>
            </div>
            <Link href={`${BASE}/insights`} className="group inline-flex items-center gap-2 text-sm font-bold text-gray-300 transition hover:text-white">
              All insights
              <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
          <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {related.map((item, index) => (
              <Reveal key={item.slug} delay={index * 0.06} className="h-full">
                <InsightCard insight={item} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Next step"
        title="Have a challenge this thinking could help with?"
        text="Share a short brief and we will come back with a useful point of view, a few honest questions and a clear next step."
      />
    </>
  );
}
