'use client';

import { ArrowUpRight, Clock, Mail, MessageSquareText, ShieldCheck } from 'lucide-react';
import { BASE, CONTACT_EMAIL, generalFaqs } from '../content';
import { ContactForm } from '../Footer';
import { ExploreGrid } from '../Related';
import { Eyebrow, FaqList, PageHero, Reveal, SectionIntro } from '../ui';

const nextSteps = [
  { number: '01', title: 'We read your brief', text: 'A senior member of the team reviews what you shared and researches your business before replying.' },
  { number: '02', title: 'A focused first conversation', text: 'If there looks like a fit, we schedule a short call to explore the goal, the constraints and the opportunity.' },
  { number: '03', title: 'A clear written proposal', text: 'You receive scope, milestones, team and investment in writing before any work begins. No surprises.' },
];

const include = [
  'What you are building, launching or trying to change',
  'The problem you want marketing to solve',
  'Any deadline, budget range or existing team constraints',
  'Links to your current website, product or profiles',
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Start here / 006"
        title="Let's make"
        accent="something real."
        description="Tell us what you are building, where you are stuck or what you want to make impossible to ignore. The first conversation is on us."
        breadcrumb={[{ label: 'Home', href: BASE }, { label: 'Contact' }]}
      />

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <div className="grid gap-6 lg:grid-cols-[.85fr_1.15fr] lg:gap-10">
          <div className="space-y-5">
            <Reveal>
              <div className="rounded-3xl border border-white/10 bg-white/[.04] p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#00f0ff]/10">
                  <Mail size={19} className="text-[#00f0ff]" />
                </span>
                <h2 className="mt-6 text-xl font-bold tracking-tight text-white">Prefer email?</h2>
                <p className="mt-2 text-sm leading-relaxed text-gray-400">Write to us directly with a few lines about your project and we will take it from there.</p>
                <a href={`mailto:${CONTACT_EMAIL}`} className="group mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#00f0ff] transition hover:text-white">
                  {CONTACT_EMAIL}
                  <ArrowUpRight size={15} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <div className="rounded-3xl border border-white/10 bg-white/[.04] p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#b026ff]/10">
                  <Clock size={19} className="text-[#b026ff]" />
                </span>
                <h2 className="mt-6 text-xl font-bold tracking-tight text-white">What happens next</h2>
                <ol className="mt-5 space-y-4">
                  {nextSteps.map(step => (
                    <li key={step.number} className="flex gap-4 border-b border-white/10 pb-4 last:border-b-0 last:pb-0">
                      <span className="text-xs font-black text-[#00f0ff]">{step.number}</span>
                      <div>
                        <h3 className="text-sm font-bold text-white">{step.title}</h3>
                        <p className="mt-1 text-sm leading-relaxed text-gray-400">{step.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </Reveal>

            <Reveal delay={0.12}>
              <div className="rounded-3xl border border-white/10 bg-white/[.04] p-7">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-emerald-400/10">
                  <MessageSquareText size={19} className="text-emerald-300" />
                </span>
                <h2 className="mt-6 text-xl font-bold tracking-tight text-white">Helpful things to include</h2>
                <ul className="mt-5 space-y-3">
                  {include.map(item => (
                    <li key={item} className="flex gap-3 text-sm leading-relaxed text-gray-300">
                      <span aria-hidden="true" className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-300" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
                <p className="mt-5 flex items-start gap-2 border-t border-white/10 pt-4 text-xs leading-relaxed text-gray-500">
                  <ShieldCheck size={15} className="mt-0.5 shrink-0 text-gray-400" />
                  <span>
                    Your details are used only to understand your project and respond. Read our{' '}
                    <a href={`${BASE}/privacy`} className="font-semibold text-gray-300 underline decoration-white/20 underline-offset-2 hover:text-white">
                      privacy policy
                    </a>
                    .
                  </span>
                </p>
              </div>
            </Reveal>
          </div>

          <Reveal delay={0.08}>
            <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-white/[.08] to-white/[.02] p-7 sm:p-10">
              <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-[radial-gradient(circle,rgba(176,38,255,.22)_0%,rgba(176,38,255,0)_68%)]" />
              <div className="relative">
                <Eyebrow tone="violet">Project brief</Eyebrow>
                <h2 className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl">Tell us what you are working on.</h2>
                <p className="mt-3 max-w-lg text-sm leading-relaxed text-gray-400">
                  A few sentences are enough to get started. The more context you share, the more useful our first reply will be.
                </p>
                <div className="mt-8">
                  <ContactForm variant="full" />
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      <section className="border-y border-white/5 bg-white/[.02] py-24">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-[.8fr_1.2fr]">
          <SectionIntro eyebrow="Before you write" title="Quick answers to" accent="common questions.">
            A few things people usually want to know before the first conversation. Still unsure? Ask us directly.
          </SectionIntro>
          <FaqList faqs={generalFaqs.slice(0, 4)} />
        </div>
      </section>

      <ExploreGrid
        eyebrow="While you are here"
        title="Get a feel for how"
        accent="we think."
        items={[
          {
            label: 'Services',
            title: 'Six connected disciplines',
            text: 'See the capabilities we bring together and the engagement models we use to scope them.',
            href: `${BASE}/services`,
            cta: 'Explore services',
            accent: 'cyan',
          },
          {
            label: 'Work',
            title: 'Concepts in practice',
            text: 'Illustrative directions that show how strategy, story and interaction come together.',
            href: `${BASE}/work`,
            cta: 'View concept work',
            accent: 'violet',
          },
          {
            label: 'Insights',
            title: 'Notes from the team',
            text: 'Practical thinking on positioning, digital experience and growth. No gated PDFs.',
            href: `${BASE}/insights`,
            cta: 'Read insights',
            accent: 'blue',
          },
          {
            label: 'Approach',
            title: 'How we run engagements',
            text: 'The four-phase method that keeps projects calm, visible and tied to a real decision.',
            href: `${BASE}/approach`,
            cta: 'Explore our approach',
            accent: 'emerald',
          },
        ]}
      />
    </>
  );
}
