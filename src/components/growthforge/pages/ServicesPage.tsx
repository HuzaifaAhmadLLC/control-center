'use client';

import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { ACCENTS, BASE, engagementModels, services } from '../content';
import { RelatedInsights, RelatedWork } from '../Related';
import { ButtonLink, CheckList, CtaBand, Eyebrow, PageHero, Reveal, SectionIntro, serviceIcons } from '../ui';

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services / 001"
        title="Make every"
        accent="move forward."
        description="A connected system of strategy, design and growth capabilities built around the next measurable move for your business."
        breadcrumb={[{ label: 'Home', href: BASE }, { label: 'Services' }]}
      >
        <ButtonLink href={`${BASE}/contact`}>Start a project</ButtonLink>
        <ButtonLink href={`${BASE}/approach`} variant="secondary">
          See how we work
        </ButtonLink>
      </PageHero>

      <section className="mx-auto max-w-6xl px-6 pb-24 sm:pb-32">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionIntro eyebrow="Capabilities" title="Six disciplines." accent="One connected system.">
            Start with the capability you need now, then let the system compound as your business gets clearer. Every engagement is scoped around a real business question.
          </SectionIntro>
          <Link href={`${BASE}/approach`} className="group hidden items-center gap-2 text-sm font-bold text-gray-300 transition hover:text-white sm:inline-flex">
            How we work
            <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-2">
          {services.map((service, index) => {
            const Icon = serviceIcons[service.icon];
            const accent = ACCENTS[service.accent];
            return (
              <Reveal key={service.slug} delay={index * 0.06}>
                <article className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[.04] p-7 transition duration-300 hover:-translate-y-1 hover:bg-white/[.06] sm:p-8 ${accent.border}`}>
                  <div aria-hidden="true" className={`pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full ${accent.glow} blur-3xl`} />
                  <div className="relative flex items-center justify-between">
                    <span className={`text-sm font-bold ${accent.text}`}>{service.number}</span>
                    <span className={`flex h-12 w-12 items-center justify-center rounded-full ${accent.soft}`}>
                      <Icon size={22} strokeWidth={1.6} className={accent.text} />
                    </span>
                  </div>
                  <p className="relative mt-8 text-[10px] font-bold uppercase tracking-[.2em] text-gray-500">{service.eyebrow}</p>
                  <h3 className="relative mt-2 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                    <Link href={`${BASE}/services/${service.slug}`} className="outline-none after:absolute after:inset-0 focus-visible:underline">
                      {service.title}
                    </Link>
                  </h3>
                  <p className="relative mt-3 text-sm leading-relaxed text-gray-400">{service.description}</p>
                  <ul className="relative mt-6 space-y-2 border-t border-white/10 pt-5">
                    {service.deliverables.slice(0, 3).map(item => (
                      <li key={item.title} className="flex items-start gap-2.5 text-sm text-gray-300">
                        <span className={`mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full border border-white/30 ${accent.soft}`} />
                        <span>{item.title}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="relative mt-auto flex flex-wrap items-center justify-between gap-3 pt-7">
                    <span className="inline-flex items-center gap-2 text-sm font-bold text-white transition group-hover:text-[#00f0ff]">
                      Explore {service.title}
                      <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                    </span>
                    <span className="rounded-full border border-white/10 px-3 py-1 text-[11px] font-semibold text-gray-500">{service.timeline}</span>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section id="engagement" className="scroll-mt-24 border-y border-white/5 bg-white/[.02] py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <SectionIntro eyebrow="Ways to work together" title="Right-sized for the" accent="decision in front of you." tone="violet">
            Some teams need a sharp sprint. Others need a full launch or a long-term growth partner. We scope the engagement around the outcome, not a one-size-fits-all package.
          </SectionIntro>
          <div className="mt-12 grid gap-4 lg:grid-cols-3">
            {engagementModels.map((model, index) => (
              <Reveal key={model.title} delay={index * 0.08} className="h-full">
                <article className="flex h-full flex-col rounded-3xl border border-white/10 bg-[#0c1128]/70 p-7 sm:p-8">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-2xl font-black tracking-tight text-white">{model.title}</h3>
                    <span className="rounded-full border border-[#00f0ff]/25 bg-[#00f0ff]/5 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-[#00f0ff]">{model.duration}</span>
                  </div>
                  <p className="mt-5 flex-1 text-sm leading-relaxed text-gray-400">{model.text}</p>
                  <p className="mt-6 border-t border-white/10 pt-5 text-xs font-semibold uppercase tracking-widest text-gray-500">
                    Best for <span className="text-gray-300">{model.bestFor}</span>
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
          <p className="mt-6 text-xs leading-relaxed text-gray-600">
            Every engagement is confirmed in a written proposal with scope, milestones, team and investment before work begins. Not sure which model fits?{' '}
            <Link href={`${BASE}/contact`} className="font-semibold text-gray-300 underline decoration-white/20 underline-offset-4 transition hover:text-[#00f0ff]">
              Tell us what you are working on
            </Link>
            .
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24 sm:py-28">
        <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-center">
          <div>
            <Eyebrow>The GrowthForge difference</Eyebrow>
            <h2 className="mt-5 text-4xl font-black leading-[1.05] tracking-tighter text-white sm:text-5xl">
              One sharp point of view. <span className="text-gray-500">Every touchpoint working together.</span>
            </h2>
            <p className="mt-5 max-w-lg leading-relaxed text-gray-400">
              Most businesses do not have a marketing problem. They have a clarity problem that shows up in marketing. We connect the dots between what you say, what you build and how you grow, so each decision makes the next one easier.
            </p>
            <div className="mt-8">
              <ButtonLink href={`${BASE}/approach`} variant="secondary">
                Explore our approach
              </ButtonLink>
            </div>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/[.04] p-7 sm:p-8">
            <CheckList
              items={[
                'Senior people stay close to the work from strategy through delivery.',
                'Strategy, design and growth are connected instead of handed between disconnected agencies.',
                'Every recommendation comes with a clear reason and a practical next step.',
                'You own the assets, files and knowledge when the engagement ends.',
              ]}
            />
          </div>
        </div>
      </section>

      <RelatedWork
        slugs={['pixzen', 'wander', 'future']}
        eyebrow="In practice"
        title="See how the disciplines"
        accent="show up in the work."
        intro="A few illustrative concept directions that show strategy, design and growth working together. Each one is clearly labelled as a concept exploration, not a client engagement."
      />

      <RelatedInsights
        slugs={['positioning-before-promotion', 'website-that-explains-itself', 'brand-consistency-without-boredom']}
        eyebrow="From the journal"
        title="Read the thinking"
        accent="behind the services."
        intro="Short, practical notes on the questions that come up most often before a team decides where to start."
        className="border-t border-white/5 bg-white/[.02] py-24 sm:py-28"
      />

      <CtaBand
        title="Not sure which service you need first?"
        text="Tell us where the business is today and what needs to change. We will help you identify the most useful starting point before you commit to anything."
      />
    </>
  );
}
