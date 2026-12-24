'use client';

import { ArrowUpRight, X } from 'lucide-react';
import Link from 'next/link';
import { disciplineServiceLinks } from '../connections';
import { agencyValues, audienceSegments, BASE, disciplines, services, wontDo } from '../content';
import { ExploreGrid } from '../Related';
import { ButtonLink, CtaBand, Eyebrow, PageHero, Reveal, SectionIntro } from '../ui';

export default function AgencyPage() {
  return (
    <>
      <PageHero
        eyebrow="The agency / 004"
        title="Think further."
        accent="Move forward."
        gradient="from-blue-300 to-cyan-400"
        description="An independent, strategy-led partner for teams who want work with a point of view and a measurable reason to exist."
        breadcrumb={[{ label: 'Home', href: BASE }, { label: 'Agency' }]}
      >
        <ButtonLink href={`${BASE}/contact`}>Work with us</ButtonLink>
        <ButtonLink href={`${BASE}/approach`} variant="secondary">
          How we work
        </ButtonLink>
      </PageHero>

      <section className="mx-auto max-w-6xl px-6 pb-24 sm:pb-32">
        <div className="grid gap-12 lg:grid-cols-[1.05fr_.95fr] lg:items-start">
          <div>
            <Eyebrow>Who we are</Eyebrow>
            <h2 className="mt-5 text-4xl font-black leading-[1.04] tracking-tighter text-white sm:text-5xl lg:text-[3.4rem]">
              GrowthForge exists because good businesses lose to <span className="text-gray-500">clearer ones.</span>
            </h2>
            <div className="mt-7 space-y-5 text-base leading-relaxed text-gray-400 sm:text-lg">
              <p>
                We are a small, senior team of strategists, designers, writers and builders. We started GrowthForge after seeing too many capable businesses held back by a story that did not match the quality of their work.
              </p>
              <p>
                Our answer is simple: get the thinking right, then make it visible everywhere it matters. Positioning shapes the brand. The brand shapes the website. The website shapes what people believe and what they do next.
              </p>
              <p>
                We work as one connected team rather than a chain of handoffs. The people who shape the strategy stay close to the work, and you always know who is accountable for what.
              </p>
            </div>
          </div>

          <Reveal delay={0.1}>
            <aside className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#17255a] via-[#111a44] to-[#0d1230] p-8 sm:p-10">
              <div aria-hidden="true" className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(176,38,255,.28)_0%,rgba(176,38,255,0)_68%)]" />
              <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(0,240,255,.22)_0%,rgba(0,240,255,0)_68%)]" />
              <div className="relative">
                <p className="text-xs font-bold uppercase tracking-[.3em] text-[#00f0ff]">Our point of view</p>
                <blockquote className="mt-6 text-2xl font-bold leading-snug tracking-tight text-white sm:text-3xl">
                  &ldquo;Marketing is not louder. It is clearer. When people understand why you matter, choosing you becomes the obvious next step.&rdquo;
                </blockquote>
                <div className="mt-8 border-t border-white/10 pt-6">
                  <p className="text-sm font-semibold text-white">The GrowthForge team</p>
                  <p className="mt-1 text-sm text-gray-400">Strategy, design and growth under one roof</p>
                </div>
                <div className="mt-8 grid gap-3 sm:grid-cols-2">
                  {['Strategy-led', 'Senior-led delivery', 'Remote-first', 'Assets you own'].map(item => (
                    <div key={item} className="rounded-2xl border border-white/10 bg-white/[.04] px-4 py-3 text-sm font-semibold text-gray-200">
                      {item}
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-white/5 bg-white/[.02] py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <SectionIntro eyebrow="What we believe" title="Six values that" accent="keep us honest." tone="violet">
            These shape who we take on, how we run projects and the kind of work we are proud to put our name on.
          </SectionIntro>
          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {agencyValues.map((value, index) => (
              <Reveal key={value.number} delay={index * 0.05} className="h-full">
                <article className="flex h-full flex-col rounded-3xl border border-white/10 bg-[#0c1128]/70 p-7">
                  <span className="text-sm font-black text-[#b026ff]">{value.number}</span>
                  <h3 className="mt-10 text-xl font-bold tracking-tight text-white">{value.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-gray-400">{value.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24 sm:py-28">
        <SectionIntro eyebrow="What we do" title="Four disciplines." accent="One connected team.">
          Most projects draw on more than one discipline, which is exactly the point. Strategy, design, web and growth inform each other from day one.
        </SectionIntro>
        <div className="mt-12 space-y-4">
          {disciplines.map((discipline, index) => (
            <Reveal key={discipline.title} delay={index * 0.05}>
              <article className="grid gap-5 rounded-3xl border border-white/10 bg-white/[.04] p-7 transition hover:border-white/20 hover:bg-white/[.06] sm:grid-cols-[auto_1fr_auto] sm:items-center sm:p-8">
                <span className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#00f0ff]/25 bg-[#00f0ff]/[.07] text-sm font-black text-[#00f0ff]">
                  0{index + 1}
                </span>
                <div>
                  <h3 className="text-2xl font-bold tracking-tight text-white">{discipline.title}</h3>
                  <p className="mt-2 max-w-2xl text-sm leading-relaxed text-gray-400">{discipline.text}</p>
                </div>
                <div className="flex flex-col gap-3 sm:max-w-[17rem] sm:items-end">
                  <div className="flex flex-wrap gap-2 sm:justify-end">
                    {discipline.tags.map(tag => (
                      <span key={tag} className="rounded-full border border-white/10 bg-white/[.03] px-2.5 py-1 text-[11px] font-semibold text-gray-400">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <div className="flex flex-wrap gap-x-4 gap-y-1.5 sm:justify-end">
                    {(disciplineServiceLinks[discipline.title] ?? []).map(slug => {
                      const service = services.find(item => item.slug === slug);
                      if (!service) return null;
                      return (
                        <Link
                          key={slug}
                          href={`${BASE}/services/${slug}`}
                          className="group inline-flex items-center gap-1 rounded-sm text-xs font-bold text-[#9fe8ff] transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7ce7ff]/60"
                        >
                          {service.title}
                          <ArrowUpRight size={12} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24 sm:pb-28">
        <div className="grid gap-5 lg:grid-cols-[1.05fr_.95fr]">
          <Reveal className="h-full">
            <article className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[.04] p-7 sm:p-9">
              <Eyebrow>Who we work with</Eyebrow>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl">Ambitious teams with a real decision in front of them.</h2>
              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {audienceSegments.map(segment => (
                  <div key={segment.title} className="rounded-2xl border border-white/10 bg-[#0c1128]/60 p-5">
                    <h3 className="text-base font-bold text-white">{segment.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-400">{segment.text}</p>
                  </div>
                ))}
              </div>
            </article>
          </Reveal>
          <Reveal delay={0.08} className="h-full">
            <article className="flex h-full flex-col rounded-3xl border border-white/10 bg-gradient-to-br from-[#1a1f4d] to-[#0d1230] p-7 sm:p-9">
              <Eyebrow tone="violet">What you will not get from us</Eyebrow>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl">A few things we refuse to do.</h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-400">Honest partnership means being clear about the work we will not take on and the promises we will not make.</p>
              <ul className="mt-8 space-y-4">
                {wontDo.map(item => (
                  <li key={item} className="flex gap-3 border-b border-white/10 pb-4 text-sm leading-relaxed text-gray-200 last:border-b-0 last:pb-0 sm:text-base">
                    <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-rose-400/10">
                      <X size={12} className="text-rose-300" strokeWidth={3} />
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        </div>
      </section>

      <ExploreGrid
        className="border-t border-white/5 bg-white/[.02] py-24 sm:py-28"
        eyebrow="Keep exploring"
        title="Get to know"
        accent="the studio."
        items={[
          {
            label: 'Work',
            title: 'Concepts in practice',
            text: 'Illustrative directions that show how our disciplines come together around a clear idea.',
            href: `${BASE}/work`,
            cta: 'View concept work',
            accent: 'violet',
          },
          {
            label: 'Approach',
            title: 'How we run engagements',
            text: 'The four-phase method and working rhythm that keep projects calm, visible and on course.',
            href: `${BASE}/approach`,
            cta: 'Explore our approach',
            accent: 'cyan',
          },
          {
            label: 'Insights',
            title: 'What we are thinking about',
            text: 'Practical notes on positioning, experience and growth from the people doing the work.',
            href: `${BASE}/insights`,
            cta: 'Read insights',
            accent: 'blue',
          },
          {
            label: 'Contact',
            title: 'Start a conversation',
            text: 'Tell us what you are building and what is getting in the way. We will reply with a useful next step.',
            href: `${BASE}/contact`,
            cta: 'Start a project',
            accent: 'emerald',
          },
        ]}
      />

      <CtaBand
        eyebrow="Work with us"
        title="Let's find out if we are the right fit."
        text="Tell us what you are building and what is getting in the way. If we can help, we will show you how. If we are not the right partner, we will say so."
        primaryLabel="Start a conversation"
      />
    </>
  );
}
