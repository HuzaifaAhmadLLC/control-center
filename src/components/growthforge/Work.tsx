'use client';

import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { useState } from 'react';
import { BASE, workProjects } from './content';
import { Reveal, SectionIntro } from './ui';

export default function Work() {
  const [active, setActive] = useState(0);

  return (
    <section id="work" className="gf-defer relative scroll-mt-24 border-y border-white/[.05] bg-white/[.015] py-24 sm:py-32">
      <div className="mx-auto max-w-[1320px] px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionIntro eyebrow="Selected concepts" title="Ideas in motion." accent="Built to be felt." tone="violet">
            Concept directions that show how strategy, story and interaction can work together. Each one is an
            illustrative exploration, clearly labelled, created to show how we think.
          </SectionIntro>
          <Link
            href={`${BASE}/work`}
            className="group hidden items-center gap-2 rounded-sm text-sm font-semibold text-slate-300 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7ce7ff]/60 sm:inline-flex"
          >
            View the work archive
            <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <Reveal className="mt-12">
          <div className="flex flex-col gap-3 md:h-[480px] md:flex-row">
            {workProjects.map((project, index) => {
              const isActive = active === index;
              return (
                <Link
                  key={project.slug}
                  href={`${BASE}/work/${project.slug}`}
                  onMouseEnter={() => setActive(index)}
                  onFocus={() => setActive(index)}
                  aria-label={`${project.name} — ${project.tagline} View this illustrative concept.`}
                  style={{ flexGrow: isActive ? 4 : 1 }}
                  className={`group relative h-[360px] w-full shrink-0 overflow-hidden rounded-2xl border bg-[#101738] outline-none transition-[flex-grow,border-color] duration-700 ease-[cubic-bezier(.22,1,.36,1)] focus-visible:ring-2 focus-visible:ring-[#7ce7ff]/60 md:h-auto md:min-h-0 md:min-w-0 md:flex-1 md:shrink md:basis-0 ${
                    isActive ? 'border-white/30' : 'border-white/10 hover:border-white/25'
                  }`}
                >
                  <img
                    src={project.image}
                    alt=""
                    aria-hidden="true"
                    loading="lazy"
                    decoding="async"
                    sizes="(min-width: 768px) 60vw, 100vw"
                    className={`absolute inset-0 h-full w-full object-cover transition duration-1000 ${
                      isActive
                        ? 'scale-105 opacity-90'
                        : 'scale-110 opacity-80 group-hover:opacity-90 md:opacity-55 md:group-hover:opacity-75'
                    }`}
                  />
                  <div
                    className={`absolute inset-0 bg-gradient-to-t ${project.gradient} via-transparent to-transparent mix-blend-multiply`}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#060a1c] via-[#060a1c]/50 to-[#060a1c]/10" />

                  <div className="absolute inset-x-0 top-0 flex items-center justify-between gap-2 p-5">
                    <span className="rounded-full border border-white/15 bg-[#0c1128]/65 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-white/80 backdrop-blur">
                      Concept
                    </span>
                    <span className="rounded-full border border-white/15 bg-[#0c1128]/65 p-2 text-white opacity-100 backdrop-blur transition md:opacity-0 md:group-hover:opacity-100">
                      <ArrowUpRight size={14} />
                    </span>
                  </div>

                  <div className="absolute inset-x-0 bottom-0 p-5 md:p-7">
                    <p className="text-[10px] font-bold uppercase tracking-[.22em] text-white/65 sm:text-xs">
                      {project.type}
                    </p>
                    <h3 className="mt-1.5 text-2xl font-black tracking-tight text-white sm:text-3xl">{project.name}</h3>
                    <div
                      className={`overflow-hidden transition-all duration-700 ease-[cubic-bezier(.22,1,.36,1)] ${
                        isActive ? 'max-h-72 opacity-100' : 'max-h-72 opacity-100 md:max-h-0 md:opacity-0'
                      }`}
                    >
                      <p className="mt-2 text-sm font-semibold text-white/90 sm:text-base">{project.tagline}</p>
                      <p className="mt-2 hidden max-w-md text-sm font-light leading-relaxed text-white/70 sm:block">
                        {project.summary}
                      </p>
                      <span className="mt-4 hidden items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#0c1128] transition group-hover:scale-105 sm:inline-flex">
                        View the concept
                        <ArrowUpRight size={14} />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </Reveal>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          <p className="max-w-2xl text-xs leading-relaxed text-gray-500">
            All projects shown here are illustrative concepts, not client engagements. Approved client case studies will
            be added as they become available.
          </p>
          <Link
            href={`${BASE}/work`}
            className="group inline-flex items-center gap-2 text-sm font-semibold text-slate-300 transition hover:text-white sm:hidden"
          >
            View the work archive
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
}
