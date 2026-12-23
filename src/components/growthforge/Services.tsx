'use client';

import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { ACCENTS, BASE, services } from './content';
import { Reveal, SectionIntro, serviceIcons } from './ui';

export default function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionIntro eyebrow="Capabilities" title="Built to move your business" accent="forward.">
            Strategy, design, web and growth working as one connected system. Start with the capability you need most, then let the rest compound.
          </SectionIntro>
          <Link
            href={`${BASE}/services`}
            className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-bold text-gray-200 transition hover:border-[#00f0ff] hover:text-[#00f0ff]"
          >
            Explore all services
            <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service, index) => {
            const Icon = serviceIcons[service.icon];
            const accent = ACCENTS[service.accent];
            return (
              <Reveal key={service.slug} delay={index * 0.05} className="h-full">
                <article
                  className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[.04] p-7 transition duration-300 hover:-translate-y-1 hover:bg-white/[.06] ${accent.border}`}
                >
                  <div aria-hidden="true" className={`pointer-events-none absolute -right-14 -top-14 h-44 w-44 rounded-full ${accent.glow} blur-3xl transition duration-500 group-hover:scale-125`} />
                  <div className="relative flex items-start justify-between">
                    <span className={`text-sm font-black ${accent.text}`}>{service.number}</span>
                    <span className={`flex h-12 w-12 items-center justify-center rounded-2xl border border-white/10 ${accent.soft} transition duration-300 group-hover:scale-110`}>
                      <Icon size={22} strokeWidth={1.6} className={accent.text} />
                    </span>
                  </div>
                  <p className="relative mt-8 text-[10px] font-bold uppercase tracking-[.2em] text-gray-500">{service.eyebrow}</p>
                  <h3 className="relative mt-2 text-2xl font-bold tracking-tight text-white">
                    <Link href={`${BASE}/services/${service.slug}`} className="outline-none after:absolute after:inset-0 focus-visible:underline">
                      {service.title}
                    </Link>
                  </h3>
                  <p className="relative mt-3 flex-1 text-sm leading-relaxed text-gray-400">{service.short}</p>
                  <div className="relative mt-7 flex items-center justify-between border-t border-white/10 pt-5">
                    <span className="text-sm font-bold text-white transition group-hover:text-[#00f0ff]">Explore service</span>
                    <span className={`flex h-9 w-9 items-center justify-center rounded-full border border-white/10 ${accent.soft}`}>
                      <ArrowUpRight size={16} className={`${accent.text} transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5`} />
                    </span>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
