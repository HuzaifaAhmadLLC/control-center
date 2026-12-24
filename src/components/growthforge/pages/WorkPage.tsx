'use client';

import { ArrowUpRight, Info } from 'lucide-react';
import Link from 'next/link';
import { ACCENTS, BASE, services, workProjects, type WorkProject } from '../content';
import { RelatedInsights, RelatedServices } from '../Related';
import { ButtonLink, CtaBand, PageHero, Reveal, SectionIntro } from '../ui';

function WorkArchiveCard({ project, featured = false, index }: { project: WorkProject; featured?: boolean; index: number }) {
  const accent = ACCENTS[project.accent];
  return (
    <Reveal delay={index * 0.06} className={featured ? 'lg:col-span-2' : 'h-full'}>
      <article className={`group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-white/[.04] transition duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[.06] ${featured ? 'lg:flex-row' : ''}`}>
        <div className={`relative overflow-hidden ${featured ? 'h-64 lg:h-auto lg:w-[56%]' : 'h-56 sm:h-64'}`}>
          <img
            src={project.image}
            alt={`${project.name} illustrative concept visual`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover opacity-85 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
          />
          <div className={`absolute inset-0 bg-gradient-to-t ${project.gradient} via-transparent to-[#0c1128]/40 mix-blend-multiply`} />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0c1128]/70 via-transparent to-transparent" />
          <div className="absolute left-5 top-5 flex items-center gap-2">
            <span className="rounded-full border border-white/20 bg-[#0c1128]/70 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white backdrop-blur">{project.type}</span>
            <span className="rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-amber-200 backdrop-blur">Concept</span>
          </div>
        </div>
        <div className={`flex flex-1 flex-col p-6 sm:p-8 ${featured ? 'lg:justify-center lg:p-10' : ''}`}>
          <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest text-gray-500">
            <span>Concept {String(index + 1).padStart(2, '0')}</span>
            <span aria-hidden="true" className="h-1 w-1 rounded-full bg-gray-600" />
            <span>{project.services[0]}</span>
          </div>
          <h3 className={`mt-3 font-black tracking-tight text-white ${featured ? 'text-4xl sm:text-5xl' : 'text-2xl sm:text-3xl'}`}>
            <Link href={`${BASE}/work/${project.slug}`} className="outline-none after:absolute after:inset-0 focus-visible:underline">
              {project.name}
            </Link>
          </h3>
          <p className={`mt-2 font-medium ${accent.text} ${featured ? 'text-lg' : 'text-sm'}`}>{project.tagline}</p>
          <p className="mt-3 text-sm leading-relaxed text-gray-400">{project.summary}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {project.services.map(service => (
              <span key={service} className="rounded-full border border-white/10 bg-white/[.03] px-2.5 py-1 text-[11px] font-semibold text-gray-400">
                {service}
              </span>
            ))}
          </div>
          <div className="mt-7 flex items-center justify-between border-t border-white/10 pt-5 text-sm font-bold text-white">
            <span className="transition group-hover:text-[#00f0ff]">View the concept</span>
            <span className={`flex h-9 w-9 items-center justify-center rounded-full border border-white/15 ${accent.soft}`}>
              <ArrowUpRight size={16} className={`${accent.text} transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5`} />
            </span>
          </div>
        </div>
      </article>
    </Reveal>
  );
}

export default function WorkPage() {
  return (
    <>
      <PageHero
        eyebrow="Selected work / 002"
        title="Ideas made"
        accent="real."
        gradient="from-purple-400 to-fuchsia-500"
        description="Concept directions that show how strategy, story and interaction can work together to turn ambitious ideas into something people can see, feel and choose."
        breadcrumb={[{ label: 'Home', href: BASE }, { label: 'Work' }]}
      >
        <ButtonLink href={`${BASE}/contact`}>Start a project</ButtonLink>
        <ButtonLink href={`${BASE}/approach`} variant="secondary">
          See our approach
        </ButtonLink>
      </PageHero>

      <section className="mx-auto max-w-6xl px-6 pb-10">
        <Reveal>
          <div className="flex flex-col gap-4 rounded-2xl border border-amber-200/15 bg-amber-200/[.04] p-5 sm:flex-row sm:items-start sm:gap-5 sm:p-6">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-amber-200/10 text-amber-200">
              <Info size={17} />
            </span>
            <div>
              <h2 className="text-sm font-bold uppercase tracking-[.2em] text-amber-100">A note on this work</h2>
              <p className="mt-2 max-w-3xl text-sm leading-relaxed text-gray-400">
                Everything in this archive is an illustrative concept created to demonstrate how we think and design. These are not client engagements and do not represent completed client results. Approved case studies and client proof will replace these explorations as they become available.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24 sm:pb-32">
        <div className="grid gap-5 lg:grid-cols-2">
          {workProjects.map((project, index) => (
            <WorkArchiveCard key={project.slug} project={project} featured={index === 0} index={index} />
          ))}
        </div>
      </section>

      <section className="border-y border-white/5 bg-white/[.02] py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-6">
          <SectionIntro eyebrow="What every concept has in common" title="A strong idea." accent="A useful reason to exist." tone="violet">
            Different industries, same discipline: start with a commercial question, choose a clear idea and make every design decision earn its place.
          </SectionIntro>
          <div className="mt-12 grid gap-4 md:grid-cols-3">
            {[
              ['01', 'Strategy that gives the work a reason', 'Every concept begins with a business problem and an audience. The visual direction follows the argument, not the other way around.'],
              ['02', 'Design that earns attention', 'Distinctive type, colour and motion create recognition, while clear hierarchy keeps the experience effortless to understand.'],
              ['03', 'Experience that moves people forward', 'Scroll, interaction and copy work together to guide attention towards one meaningful next step.'],
            ].map(([number, title, body], index) => (
              <Reveal key={number} delay={index * 0.07} className="h-full">
                <article className="flex h-full flex-col rounded-3xl border border-white/10 bg-[#0c1128]/70 p-7">
                  <span className="text-sm font-bold text-[#00f0ff]">{number}</span>
                  <h3 className="mt-10 text-xl font-bold tracking-tight text-white">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-gray-400">{body}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <RelatedServices
        slugs={services.map(service => service.slug)}
        eyebrow="Built from six disciplines"
        title="Every concept draws on"
        accent="the same system."
        intro="Each direction starts with a commercial question, then combines the capabilities needed to answer it. Explore the services behind the work."
      />

      <RelatedInsights
        slugs={['positioning-before-promotion', 'website-that-explains-itself', 'content-system-that-compounds']}
        eyebrow="From the journal"
        title="Read the thinking"
        accent="behind the work."
        intro="Practical notes on the strategy, story and interaction decisions that shape directions like these."
        className="border-y border-white/5 bg-white/[.02] py-24 sm:py-28"
      />

      <section className="mx-auto grid max-w-6xl gap-10 px-6 py-24 sm:py-28 lg:grid-cols-[1fr_.9fr] lg:items-center">
        <div>
          <SectionIntro eyebrow="Your project next?" title="Every real outcome starts with" accent="a clear concept.">
            Bring us the product, service or idea you want people to understand and choose. We will help you shape the story, design the experience and build the path to action.
          </SectionIntro>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={`${BASE}/contact`}>Start a conversation</ButtonLink>
            <ButtonLink href={`${BASE}/services`} variant="secondary">
              Explore services
            </ButtonLink>
          </div>
        </div>
        <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#16245a] to-[#0d1230] p-8">
          <div aria-hidden="true" className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#b026ff]/20 blur-3xl" />
          <p className="text-xs font-bold uppercase tracking-[.3em] text-[#b026ff]">Concept to launch</p>
          <ul className="mt-6 space-y-4">
            {['Clarify the customer and the real problem', 'Choose one idea worth building around', 'Design and build the experience properly', 'Launch, measure and keep improving'].map((step, index) => (
              <li key={step} className="flex items-center gap-4 border-b border-white/10 pb-4 text-sm text-gray-300 last:border-b-0 last:pb-0">
                <span className="text-xs font-black text-[#00f0ff]">0{index + 1}</span>
                {step}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand
        eyebrow="Your turn"
        title="Have a project that deserves this level of thought?"
        text="Tell us what you are building. We will reply with an honest point of view on the opportunity and the most useful place to start."
      />
    </>
  );
}
