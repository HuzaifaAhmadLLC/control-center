'use client';

import { ArrowLeft, ArrowUpRight, Info } from 'lucide-react';
import Link from 'next/link';
import { getWorkConnection } from '../connections';
import { ACCENTS, BASE, services, workProjects, type WorkProject } from '../content';
import { RelatedInsights, RelatedServices } from '../Related';
import { ButtonLink, CheckList, CtaBand, Eyebrow, HeroMeta, PageHero, Reveal, SectionIntro } from '../ui';

export default function WorkDetail({ project }: { project: WorkProject }) {
  const accent = ACCENTS[project.accent];
  const connection = getWorkConnection(project.slug);
  const others = workProjects.filter(item => item.slug !== project.slug).slice(0, 2);

  const asideLinks: { label: string; href: string }[] = [];
  if (connection.services[0]) asideLinks.push({ label: 'Explore the lead service', href: `${BASE}/services/${connection.services[0]}` });
  if (connection.insights[0]) asideLinks.push({ label: 'Read the thinking behind it', href: `${BASE}/insights/${connection.insights[0]}` });

  return (
    <>
      <PageHero
        compact
        align="left"
        eyebrow={`${project.type} · Illustrative concept`}
        title={project.name}
        description={project.tagline}
        breadcrumb={[{ label: 'Home', href: BASE }, { label: 'Work', href: `${BASE}/work` }, { label: project.name }]}
        aside={
          <HeroMeta
            title="Concept snapshot"
            rows={[
              ['Format', project.type],
              ['Disciplines', project.services.join(' · ')],
              ['Status', 'Illustrative concept'],
            ]}
            links={asideLinks}
          />
        }
      >
        <ButtonLink href={`${BASE}/contact`}>Discuss a similar direction</ButtonLink>
        <ButtonLink href={`${BASE}/work`} variant="secondary">
          All concepts
        </ButtonLink>
      </PageHero>

      <section className="mx-auto max-w-6xl px-6 pb-14 pt-12">
        <Reveal>
          <figure className="relative m-0 overflow-hidden rounded-[2rem] border border-white/10">
            <div className="aspect-[16/10] sm:aspect-[21/9]">
              <img
                src={project.image}
                alt={`${project.name} illustrative concept visual`}
                width={640}
                height={520}
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
            <div className={`pointer-events-none absolute inset-0 bg-gradient-to-t ${project.gradient} via-transparent to-[#0c1128]/30 mix-blend-multiply`} />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0c1128]/85 via-[#0c1128]/10 to-[#0c1128]/20" />
            <figcaption className="absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-4 p-6 sm:p-8">
              <div>
                <span className="rounded-full border border-amber-300/30 bg-amber-300/10 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-amber-200 backdrop-blur">Illustrative concept</span>
                <p className="mt-3 max-w-xl text-sm text-white/85 sm:text-base">{project.summary}</p>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.services.map(name => {
                  const match = services.find(service => service.title === name);
                  return match ? (
                    <Link
                      key={name}
                      href={`${BASE}/services/${match.slug}`}
                      className="inline-flex items-center gap-1 rounded-full border border-white/20 bg-[#0c1128]/60 px-3 py-1 text-[11px] font-semibold text-white/85 backdrop-blur transition hover:border-[#7ce7ff]/70 hover:text-white"
                    >
                      {name}
                      <ArrowUpRight size={11} />
                    </Link>
                  ) : (
                    <span key={name} className="rounded-full border border-white/20 bg-[#0c1128]/60 px-3 py-1 text-[11px] font-semibold text-white/80 backdrop-blur">
                      {name}
                    </span>
                  );
                })}
              </div>
            </figcaption>
          </figure>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div className="grid gap-5 lg:grid-cols-2">
          <Reveal className="h-full">
            <article className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[.04] p-7 sm:p-9">
              <Eyebrow tone="violet">01 / The brief</Eyebrow>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-white">The challenge we set out to solve.</h2>
              <p className="mt-4 text-base leading-relaxed text-gray-300">{project.challenge}</p>
            </article>
          </Reveal>
          <Reveal delay={0.08} className="h-full">
            <article className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[.04] p-7 sm:p-9">
              <Eyebrow>02 / The idea</Eyebrow>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-white">One clear direction, carried through everything.</h2>
              <p className="mt-4 text-base leading-relaxed text-gray-300">{project.approach}</p>
            </article>
          </Reveal>
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-2">
          <Reveal className="h-full">
            <article className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[.04] p-7 sm:p-9">
              <Eyebrow>03 / The experience</Eyebrow>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-white">How the concept comes to life.</h2>
              <div className="mt-6 space-y-4">
                {project.experience.map((item, index) => (
                  <div key={item} className="flex gap-4 border-b border-white/10 pb-4 last:border-b-0 last:pb-0">
                    <span className={`text-sm font-black ${accent.text}`}>{String(index + 1).padStart(2, '0')}</span>
                    <p className="text-sm leading-relaxed text-gray-300">{item}</p>
                  </div>
                ))}
              </div>
            </article>
          </Reveal>
          <Reveal delay={0.08} className="h-full">
            <article className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[.04] p-7 sm:p-9">
              <Eyebrow tone="violet">04 / What it demonstrates</Eyebrow>
              <h2 className="mt-4 text-3xl font-black tracking-tight text-white">The thinking you can borrow.</h2>
              <div className="mt-6">
                <CheckList items={project.demonstrates} accent={project.accent} />
              </div>
              <div className="mt-7 flex gap-3 rounded-2xl border border-amber-200/15 bg-amber-200/[.04] p-4 text-xs leading-relaxed text-gray-400">
                <Info size={16} className="mt-0.5 shrink-0 text-amber-200" />
                <span>
                  This is a concept direction created to demonstrate GrowthForge&apos;s thinking. It does not represent a client engagement, result or endorsement.
                </span>
              </div>
              <div className="mt-6">
                <Link
                  href={`${BASE}/approach`}
                  className="group inline-flex items-center gap-2 text-sm font-bold text-gray-300 transition hover:text-white"
                >
                  See how we take ideas from brief to launch
                  <ArrowUpRight size={15} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>
            </article>
          </Reveal>
        </div>
      </section>

      <RelatedInsights
        slugs={connection.insights}
        eyebrow="Read the thinking"
        title="The ideas behind"
        accent="this direction."
        intro="Notes from our team that explore the strategy and craft decisions at work in this concept."
      />

      <RelatedServices
        slugs={connection.services}
        eyebrow="Built on"
        title="Services behind"
        accent="this direction."
        intro="The disciplines that typically combine to bring this kind of concept to life."
        className="pb-24 sm:pb-28"
      />

      <section className="border-y border-white/5 bg-white/[.02] py-24">
        <div className="mx-auto max-w-6xl px-6">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <SectionIntro eyebrow="More concepts" title="Keep exploring" accent="the archive." />
            <Link href={`${BASE}/work`} className="group inline-flex items-center gap-2 text-sm font-bold text-gray-300 transition hover:text-white">
              <ArrowLeft size={15} className="transition group-hover:-translate-x-0.5" />
              All concepts
            </Link>
          </div>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {others.map(item => {
              const itemAccent = ACCENTS[item.accent];
              return (
                <article key={item.slug} className="group relative flex overflow-hidden rounded-3xl border border-white/10 bg-[#0c1128]/70 transition hover:-translate-y-1 hover:border-white/25">
                  <div className="hidden w-40 shrink-0 overflow-hidden sm:block">
                    <img
                      src={item.image}
                      alt={`${item.name} illustrative concept visual`}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover opacity-80 transition duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500">{item.type} · Concept</span>
                    <h3 className="mt-2 text-2xl font-black tracking-tight text-white">
                      <Link href={`${BASE}/work/${item.slug}`} className="outline-none after:absolute after:inset-0 focus-visible:underline">
                        {item.name}
                      </Link>
                    </h3>
                    <p className={`mt-1 text-sm font-medium ${itemAccent.text}`}>{item.tagline}</p>
                    <span className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-bold text-white transition group-hover:text-[#00f0ff]">
                      View the concept <ArrowUpRight size={15} />
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
          <div className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/10 pt-6 text-sm">
            <Link href={`${BASE}/insights`} className="group inline-flex items-center gap-2 font-semibold text-gray-300 transition hover:text-white">
              Read all insights
              <ArrowUpRight size={15} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <Link href={`${BASE}/services`} className="group inline-flex items-center gap-2 font-semibold text-gray-300 transition hover:text-white">
              Explore all services
              <ArrowUpRight size={15} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <Link href={`${BASE}/agency`} className="group inline-flex items-center gap-2 font-semibold text-gray-300 transition hover:text-white">
              Meet the agency
              <ArrowUpRight size={15} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </section>

      <CtaBand
        eyebrow="Your concept"
        title="Want a direction this considered for your business?"
        text="Tell us about the product, service or idea you want people to understand and choose. We will help you find the sharpest way to bring it to life."
      />
    </>
  );
}
