'use client';

import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { ACCENTS, BASE, services } from './content';
import { Reveal, SectionIntro, serviceIcons } from './ui';

export default function Services() {
  return (
    <section id="services" className="gf-defer relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionIntro eyebrow="What we do" title="Six disciplines." accent="One connected team.">
            Start with the capability you need now, then let the rest compound. Every engagement is scoped around a real
            business question, not a template.
          </SectionIntro>
          <Link
            href={`${BASE}/services`}
            className="group hidden items-center gap-2 rounded-sm text-sm font-semibold text-slate-300 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7ce7ff]/60 sm:inline-flex"
          >
            All services
            <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-14 border-t border-white/[.08]">
          {services.map((service, index) => {
            const Icon = serviceIcons[service.icon];
            const accent = ACCENTS[service.accent];
            return (
              <Reveal key={service.slug} delay={index * 0.04}>
                <Link
                  href={`${BASE}/services/${service.slug}`}
                  className="group grid gap-4 border-b border-white/[.08] py-7 outline-none transition-colors hover:bg-white/[.02] focus-visible:bg-white/[.03] md:grid-cols-[3rem_minmax(0,1.05fr)_minmax(0,1.1fr)_2.75rem] md:items-center md:gap-8 md:px-3"
                >
                  <div className="flex items-center justify-between md:block">
                    <span className="text-xs font-bold tracking-[.18em] text-gray-500">{service.number}</span>
                    <span
                      className={`flex h-10 w-10 items-center justify-center rounded-full border border-white/10 md:hidden ${accent.soft}`}
                    >
                      <Icon size={17} strokeWidth={1.6} className={accent.text} />
                    </span>
                  </div>

                  <div className="flex items-center gap-4">
                    <span
                      className={`hidden h-11 w-11 shrink-0 items-center justify-center rounded-full border border-white/10 md:flex ${accent.soft}`}
                    >
                      <Icon size={19} strokeWidth={1.6} className={accent.text} />
                    </span>
                    <div>
                      <h3 className="text-2xl font-bold tracking-tight text-white transition group-hover:text-[#9fe8ff] sm:text-[1.7rem]">
                        {service.title}
                      </h3>
                      <p className="mt-1 text-[11px] font-medium uppercase tracking-[.17em] text-gray-500">
                        {service.eyebrow}
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="text-sm leading-relaxed text-slate-400">{service.short}</p>
                    <p className="mt-2.5 text-xs text-gray-500">
                      <span className="text-gray-400">Typical timeline:</span> {service.timeline}
                    </p>
                  </div>

                  <span className="hidden h-10 w-10 items-center justify-center justify-self-end rounded-full border border-white/15 text-slate-300 transition group-hover:border-[#7ce7ff]/70 group-hover:bg-[#7ce7ff] group-hover:text-[#080d20] md:flex">
                    <ArrowUpRight size={16} />
                  </span>
                </Link>
              </Reveal>
            );
          })}
        </div>

        <Link
          href={`${BASE}/services`}
          className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-300 transition hover:text-white sm:hidden"
        >
          Explore all services
          <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </section>
  );
}
