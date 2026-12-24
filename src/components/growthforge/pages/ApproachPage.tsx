'use client';

import { ArrowUpRight, FileCheck2 } from 'lucide-react';
import Link from 'next/link';
import { approachPhases, BASE, generalFaqs, principles, workingRhythm } from '../content';
import { ExploreGrid } from '../Related';
import { ButtonLink, CtaBand, Eyebrow, FaqList, PageHero, Reveal, SectionIntro } from '../ui';

export default function ApproachPage() {
  return (
    <>
      <PageHero
        eyebrow="How we work / 003"
        title="Less theatre."
        accent="More traction."
        gradient="from-cyan-300 to-blue-500"
        description="A clear, collaborative process that turns a business question into a sharper position, a better experience and a measurable next move."
        breadcrumb={[{ label: 'Home', href: BASE }, { label: 'Approach' }]}
      >
        <ButtonLink href={`${BASE}/contact`}>Start a project</ButtonLink>
        <ButtonLink href={`${BASE}/services`} variant="secondary">
          Explore services
        </ButtonLink>
      </PageHero>

      <section className="mx-auto max-w-6xl px-6 pb-24 sm:pb-32">
        <div className="grid gap-12 lg:grid-cols-[.72fr_1.28fr]">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <Eyebrow>The GrowthForge method</Eyebrow>
            <h2 className="mt-5 text-4xl font-black leading-[1.04] tracking-tighter text-white sm:text-5xl">
              Four phases. <span className="text-gray-500">One continuous line of thinking.</span>
            </h2>
            <p className="mt-5 max-w-md leading-relaxed text-gray-400">
              Every engagement follows the same disciplined arc, scaled to the scope of your project. You always know which phase we are in, what is being decided and what comes next.
            </p>
            <div className="mt-8 flex flex-wrap gap-2">
              {approachPhases.map(phase => (
                <span key={phase.number} className="rounded-full border border-white/10 bg-white/[.03] px-3 py-1.5 text-xs font-semibold text-gray-300">
                  <span className="mr-1.5 text-[#00f0ff]">{phase.number}</span>
                  {phase.title}
                </span>
              ))}
            </div>
            <div className="mt-9 hidden lg:block">
              <ButtonLink href={`${BASE}/contact`} variant="secondary">
                Talk through your project
              </ButtonLink>
            </div>
          </div>

          <ol className="space-y-5">
            {approachPhases.map((phase, index) => (
              <Reveal key={phase.number} delay={index * 0.05}>
                <li className="relative overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[.04] p-7 sm:p-9">
                  <div aria-hidden="true" className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#00f0ff]/[.06] blur-3xl" />
                  <div className="relative flex flex-wrap items-start justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#00f0ff]/25 bg-[#00f0ff]/[.07] text-xl font-black text-[#00f0ff]">{phase.number}</span>
                      <div>
                        <h3 className="text-3xl font-black tracking-tight text-white">{phase.title}</h3>
                        <p className="mt-1 text-sm font-medium text-gray-400">{phase.summary}</p>
                      </div>
                    </div>
                    <span className="rounded-full border border-white/10 bg-[#0c1128]/60 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-gray-400">{phase.weeks}</span>
                  </div>

                  <div className="relative mt-7 grid gap-6 border-t border-white/10 pt-6 sm:grid-cols-2">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[.22em] text-gray-500">What happens</p>
                      <ul className="mt-4 space-y-2.5">
                        {phase.activities.map(activity => (
                          <li key={activity} className="flex gap-3 text-sm leading-relaxed text-gray-300">
                            <span aria-hidden="true" className="mt-[9px] h-1 w-1 shrink-0 rounded-full bg-[#00f0ff]" />
                            <span>{activity}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-[#0c1128]/60 p-5">
                      <p className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-[.22em] text-gray-500">
                        <FileCheck2 size={14} className="text-[#00f0ff]" />
                        What you leave with
                      </p>
                      <ul className="mt-4 space-y-3">
                        {phase.deliverables.map(item => (
                          <li key={item} className="text-sm font-semibold leading-snug text-white">
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-y border-white/5 bg-white/[.02] py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <SectionIntro eyebrow="How we think" title="Four principles that" accent="shape every decision." tone="violet">
            They are not posters on a wall. They are the tests we apply when a project gets complicated, a deadline gets tight or a louder idea is not the better one.
          </SectionIntro>
          <div className="mt-12 grid gap-4 md:grid-cols-2">
            {principles.map((principle, index) => (
              <Reveal key={principle.number} delay={index * 0.06} className="h-full">
                <article className="flex h-full gap-5 rounded-3xl border border-white/10 bg-[#0c1128]/70 p-7 sm:p-8">
                  <span className="text-sm font-black text-[#b026ff]">{principle.number}</span>
                  <div>
                    <h3 className="text-2xl font-bold tracking-tight text-white">{principle.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-gray-400 sm:text-base">{principle.text}</p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 py-24 sm:py-28">
        <div className="grid gap-10 lg:grid-cols-[.9fr_1.1fr] lg:items-start">
          <SectionIntro eyebrow="Working together" title="Calm, visible" accent="and direct.">
            Great work rarely comes from drama. It comes from clear decisions, short feedback loops and senior people staying close to the work.
          </SectionIntro>
          <div className="grid gap-4 sm:grid-cols-2">
            {workingRhythm.map((item, index) => (
              <Reveal key={item.title} delay={index * 0.06} className="h-full">
                <article className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[.04] p-6">
                  <span className="text-[11px] font-black uppercase tracking-widest text-[#00f0ff]">0{index + 1}</span>
                  <h3 className="mt-5 text-lg font-bold tracking-tight text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-400">{item.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-3xl border border-white/10 bg-white/[.03] p-6 sm:p-7">
          <p className="max-w-xl text-sm leading-relaxed text-gray-400">
            Curious how engagements are scoped? See our sprint, project and growth-partner models on the services page.
          </p>
          <Link href={`${BASE}/services#engagement`} className="group inline-flex items-center gap-2 text-sm font-bold text-white transition hover:text-[#00f0ff]">
            Ways to work together
            <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_.9fr]">
          <div>
            <SectionIntro eyebrow="Common questions" title="Answers before" accent="you ask." />
            <div className="mt-8">
              <FaqList faqs={generalFaqs} />
            </div>
          </div>
          <Reveal className="lg:mt-24">
            <aside className="rounded-3xl border border-white/10 bg-gradient-to-br from-[#17255a] via-[#111a44] to-[#0d1230] p-7 sm:p-9">
              <Eyebrow tone="violet">Not sure where you fit?</Eyebrow>
              <h3 className="mt-4 text-3xl font-black leading-tight tracking-tight text-white">Tell us what is changing in your business.</h3>
              <p className="mt-4 text-sm leading-relaxed text-gray-400">
                We will suggest the right engagement model, the most useful starting phase and a realistic first milestone. No pressure and no jargon.
              </p>
              <div className="mt-7">
                <ButtonLink href={`${BASE}/contact`}>Start a conversation</ButtonLink>
              </div>
            </aside>
          </Reveal>
        </div>
      </section>

      <ExploreGrid
        className="border-t border-white/5 bg-white/[.02] py-24 sm:py-28"
        eyebrow="Keep exploring"
        title="See the method"
        accent="in motion."
        items={[
          {
            label: 'Services',
            title: 'Six connected disciplines',
            text: 'The capabilities we bring together to turn a clear position into a stronger experience and sustainable growth.',
            href: `${BASE}/services`,
            cta: 'Explore services',
            accent: 'cyan',
          },
          {
            label: 'Work',
            title: 'Concepts in practice',
            text: 'Illustrative directions that show how strategy, story and interaction come together in the work.',
            href: `${BASE}/work`,
            cta: 'View concept work',
            accent: 'violet',
          },
          {
            label: 'Insights',
            title: 'Thinking behind the method',
            text: 'Practical notes on positioning, digital experience and measurement from the team doing the work.',
            href: `${BASE}/insights`,
            cta: 'Read insights',
            accent: 'blue',
          },
          {
            label: 'Agency',
            title: 'Who you will work with',
            text: 'Meet the senior team, the values that keep us honest and the way we decide what work to take on.',
            href: `${BASE}/agency`,
            cta: 'Meet the agency',
            accent: 'emerald',
          },
        ]}
      />

      <CtaBand
        eyebrow="Next step"
        title="Let's make the next move a clear one."
        text="Share the context, the constraint and the ambition. We will reply with an honest point of view and a practical way to begin."
      />
    </>
  );
}
