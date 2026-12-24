'use client';

import { ArrowLeft, Target } from 'lucide-react';
import Link from 'next/link';
import { getServiceConnection } from '../connections';
import { ACCENTS, BASE, type Service } from '../content';
import { RelatedInsights, RelatedServices, RelatedWork } from '../Related';
import {
  ButtonLink,
  CheckList,
  CtaBand,
  Eyebrow,
  FaqList,
  HeroMeta,
  PageHero,
  Reveal,
  SectionIntro,
  TextLink,
  serviceIcons,
} from '../ui';

const anchors = [
  { label: 'What’s included', href: '#included' },
  { label: 'Who it’s for', href: '#fit' },
  { label: 'How it runs', href: '#process' },
  { label: 'FAQs', href: '#faqs' },
];

export default function ServiceDetail({ service }: { service: Service }) {
  const accent = ACCENTS[service.accent];
  const Icon = serviceIcons[service.icon];
  const connection = getServiceConnection(service.slug);
  const words = service.title.split(' ');
  const first = words[0];
  const rest = words.slice(1).join(' ');

  const asideLinks: { label: string; href: string }[] = [];
  if (connection.work[0]) asideLinks.push({ label: 'See a related concept', href: `${BASE}/work/${connection.work[0]}` });
  if (connection.insights[0]) asideLinks.push({ label: 'Read a related note', href: `${BASE}/insights/${connection.insights[0]}` });

  return (
    <>
      <PageHero
        compact
        align="left"
        eyebrow={service.eyebrow}
        title={rest ? first : service.title}
        accent={rest || undefined}
        gradient={accent.gradient}
        description={service.description}
        breadcrumb={[{ label: 'Home', href: BASE }, { label: 'Services', href: `${BASE}/services` }, { label: service.title }]}
        aside={
          <HeroMeta
            title="At a glance"
            rows={[
              ['Timeline', service.timeline],
              ['Core team', service.team],
              ['Engagement', 'Sprint, project or growth partner'],
            ]}
            links={asideLinks}
          />
        }
      >
        <ButtonLink href={`${BASE}/contact`}>Discuss this service</ButtonLink>
        <ButtonLink href={`${BASE}/services`} variant="secondary">
          All services
        </ButtonLink>
      </PageHero>

      <section className="mx-auto max-w-6xl px-6 pb-4 pt-10">
        <nav aria-label="On this page" className="flex flex-wrap gap-2">
          {anchors.map(anchor => (
            <a
              key={anchor.href}
              href={anchor.href}
              className="rounded-full border border-white/10 bg-white/[.03] px-4 py-2 text-xs font-semibold text-gray-300 transition hover:border-white/25 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7ce7ff]/60"
            >
              {anchor.label}
            </a>
          ))}
        </nav>
      </section>

      <section id="included" className="mx-auto max-w-6xl scroll-mt-28 px-6 pb-24 pt-14 sm:pb-28">
        <div className="flex items-end justify-between gap-6">
          <SectionIntro eyebrow={`Service ${service.number}`} title="What’s included." accent="Nothing decorative.">
            A practical set of deliverables designed to move from thinking to something your team can actually use.
          </SectionIntro>
          <span className={`hidden h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-white/10 ${accent.soft} sm:flex`}>
            <Icon size={28} strokeWidth={1.4} className={accent.text} />
          </span>
        </div>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {service.deliverables.map((item, index) => (
            <Reveal key={item.title} delay={index * 0.05} className="h-full">
              <article className={`flex h-full gap-4 rounded-3xl border border-white/10 bg-white/[.04] p-6 transition ${accent.border} hover:bg-white/[.06] sm:p-7`}>
                <span className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-xs font-black ${accent.soft} ${accent.text}`}>
                  {String(index + 1).padStart(2, '0')}
                </span>
                <div>
                  <h3 className="text-lg font-bold tracking-tight text-white">{item.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-gray-400">{item.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section id="fit" className="scroll-mt-24 border-y border-white/5 bg-white/[.02] py-24 sm:py-28">
        <div className="mx-auto grid max-w-6xl gap-5 px-6 lg:grid-cols-2">
          <Reveal className="h-full">
            <article className="flex h-full flex-col rounded-3xl border border-white/10 bg-[#0c1128]/70 p-7 sm:p-9">
              <Eyebrow tone="violet">Who it&apos;s for</Eyebrow>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-white">Built for teams with a real decision to make.</h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-400">This service tends to create the most value when one or more of these sound familiar.</p>
              <div className="mt-7">
                <CheckList items={service.idealFor} accent={service.accent} />
              </div>
            </article>
          </Reveal>
          <Reveal delay={0.08} className="h-full">
            <article className="flex h-full flex-col rounded-3xl border border-white/10 bg-[#0c1128]/70 p-7 sm:p-9">
              <Eyebrow>What changes</Eyebrow>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-white">The outcome is clarity you can act on.</h2>
              <p className="mt-3 text-sm leading-relaxed text-gray-400">We do not promise overnight results. We do promise that the work gives your team better decisions to make.</p>
              <div className="mt-7 space-y-4">
                {service.outcomes.map((outcome, index) => (
                  <div key={outcome} className="flex gap-4 border-b border-white/10 pb-4 last:border-b-0 last:pb-0">
                    <span className={`text-sm font-black ${accent.text}`}>{String(index + 1).padStart(2, '0')}</span>
                    <p className="text-sm leading-relaxed text-gray-300">{outcome}</p>
                  </div>
                ))}
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      <section id="process" className="mx-auto max-w-6xl scroll-mt-28 px-6 py-24 sm:py-28">
        <SectionIntro eyebrow="How it runs" title="A calm, focused" accent="way of working.">
          No black boxes. You see the thinking as it develops, review each stage and always know what happens next.
        </SectionIntro>
        <div className="mt-12 grid gap-4 md:grid-cols-3">
          {service.process.map((step, index) => (
            <Reveal key={step.step} delay={index * 0.07} className="h-full">
              <article className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[.04] p-7">
                <span className={`text-5xl font-black leading-none ${accent.text}`}>{step.step}</span>
                <h3 className="mt-8 text-xl font-bold tracking-tight text-white">{step.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-400">{step.text}</p>
              </article>
            </Reveal>
          ))}
        </div>
        <div className="mt-8">
          <TextLink href={`${BASE}/approach`}>See the full four-phase approach</TextLink>
        </div>
      </section>

      <section id="faqs" className="mx-auto max-w-6xl scroll-mt-28 px-6 pb-24 sm:pb-28">
        <div className="grid gap-8 lg:grid-cols-[1.15fr_.85fr]">
          <div>
            <SectionIntro eyebrow="Good to know" title="Questions about" accent="this service." />
            <div className="mt-8">
              <FaqList faqs={service.faqs} />
            </div>
          </div>
          <div className="flex flex-col justify-between gap-6 rounded-3xl border border-white/10 bg-gradient-to-br from-[#17255a] via-[#111a44] to-[#0d1230] p-7 sm:p-9 lg:mt-2">
            <div>
              <span className={`inline-flex h-12 w-12 items-center justify-center rounded-full ${accent.soft}`}>
                <Target size={22} strokeWidth={1.5} className={accent.text} />
              </span>
              <h3 className="mt-6 text-2xl font-black tracking-tight text-white">Let&apos;s talk about your situation.</h3>
              <p className="mt-3 text-sm leading-relaxed text-gray-400">
                Bring the context, the constraint or the ambition. We will tell you honestly whether {service.title.toLowerCase()} is the right next move, and what we would do first.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <ButtonLink href={`${BASE}/contact`}>Start a conversation</ButtonLink>
            </div>
          </div>
        </div>
      </section>

      <RelatedServices
        slugs={connection.pairsWith}
        eyebrow="Keep exploring"
        title="Often paired with"
        accent="these services."
        intro={`${service.title} rarely works alone. These disciplines tend to make it stronger, depending on what you are trying to change.`}
      />

      <RelatedWork
        slugs={connection.work}
        eyebrow="In practice"
        title="Concept work that shows"
        accent="this thinking."
        intro={`Illustrative directions that bring ${service.title.toLowerCase()} to life alongside related disciplines. Each is clearly labelled as a concept exploration, not a client engagement.`}
      />

      <RelatedInsights
        slugs={connection.insights}
        eyebrow="Related reading"
        title="Go deeper on"
        accent="the thinking."
        intro="Practical notes from our team that connect directly to the questions this service solves."
        className="border-t border-white/5 bg-white/[.02] py-24 sm:py-28"
      />

      <section className="mx-auto max-w-6xl px-6 pb-10">
        <Link href={`${BASE}/services`} className="group inline-flex items-center gap-2 text-sm font-bold text-gray-300 transition hover:text-white">
          <ArrowLeft size={15} className="transition group-hover:-translate-x-0.5" />
          All services
        </Link>
      </section>

      <CtaBand
        eyebrow="Next step"
        title={`Ready to move ${service.title.toLowerCase()} forward?`}
        text="Share a short brief and we will come back with a useful point of view, a few questions and a clear next step."
      />
    </>
  );
}
