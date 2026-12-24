'use client';

import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { approachPhases, BASE, engagementModels } from './content';
import { ButtonLink, Eyebrow, Reveal } from './ui';

export default function Process() {
  return (
    <section id="process" className="gf-defer relative scroll-mt-24 overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-24 h-[28rem] w-[28rem] rounded-full bg-[radial-gradient(circle,rgba(37,87,255,.16)_0%,rgba(37,87,255,0)_68%)]"
      />
      <div className="relative mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-[.82fr_1.18fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Eyebrow>How we work</Eyebrow>
          <h2 className="mt-5 text-5xl font-black leading-[1.0] tracking-tighter text-white sm:text-6xl lg:text-[4.1rem]">
            Clarity first.
            <br />
            <span className="gf-serif font-normal text-[#9fe8ff]">Momentum always.</span>
          </h2>
          <p className="mt-6 max-w-md leading-relaxed text-slate-400">
            No black-box retainers or random acts of marketing. Every engagement follows a clear four-phase rhythm that
            connects a business decision to a visible next step.
          </p>

          <div className="mt-9 rounded-2xl border border-white/[.08] bg-white/[.025] p-6">
            <p className="text-[10px] font-bold uppercase tracking-[.24em] text-gray-500">Ways to work together</p>
            <ul className="mt-3 divide-y divide-white/[.08]">
              {engagementModels.map(model => (
                <li key={model.title}>
                  <Link
                    href={`${BASE}/services#engagement`}
                    className="group flex items-baseline justify-between gap-4 rounded-sm py-3.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7ce7ff]/60"
                  >
                    <span>
                      <span className="block text-sm font-semibold text-white transition group-hover:text-[#9fe8ff]">
                        {model.title}
                      </span>
                      <span className="mt-0.5 block text-xs text-gray-500">{model.bestFor}</span>
                    </span>
                    <span className="shrink-0 text-[11px] font-semibold text-gray-400">{model.duration}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-6 hidden lg:block">
            <ButtonLink href={`${BASE}/approach`} variant="secondary">
              Explore our approach
            </ButtonLink>
          </div>
        </div>

        <div>
          <ol className="border-t border-white/[.08]">
            {approachPhases.map((phase, index) => (
              <Reveal key={phase.number} delay={index * 0.06}>
                <li className="group grid gap-4 border-b border-white/[.08] py-8 sm:grid-cols-[auto_1fr] sm:gap-7">
                  <span className="pt-1 text-xs font-bold tracking-[.18em] text-[#c9a6ff]">{phase.number}</span>
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-2xl font-bold tracking-tight text-white transition group-hover:text-[#9fe8ff] sm:text-3xl">
                        {phase.title}
                      </h3>
                      <span className="rounded-full border border-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-gray-500">
                        {phase.weeks}
                      </span>
                    </div>
                    <p className="mt-2 max-w-xl leading-relaxed text-slate-400">{phase.summary}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {phase.deliverables.map(item => (
                        <span
                          key={item}
                          className="rounded-full border border-white/10 bg-white/[.03] px-3 py-1 text-xs font-medium text-gray-400"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
            <Link
              href={`${BASE}/approach`}
              className="group inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-white transition hover:text-[#9fe8ff]"
            >
              Explore our full approach
              <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
            <Link
              href={`${BASE}/work`}
              className="group inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-slate-400 transition hover:text-white"
            >
              See the thinking in practice
              <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
