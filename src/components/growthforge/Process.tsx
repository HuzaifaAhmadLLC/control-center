'use client';

import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { approachPhases, BASE } from './content';
import { ButtonLink, Eyebrow, Reveal } from './ui';

export default function Process() {
  return (
    <section id="process" className="relative overflow-hidden border-y border-white/5 bg-white/[.015] py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-20 h-96 w-96 rounded-full bg-[#00f0ff]/[.05] blur-[120px]" />
      <div className="relative mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-[.78fr_1.22fr]">
        <div className="lg:sticky lg:top-32 lg:self-start">
          <Eyebrow>How we work</Eyebrow>
          <h2 className="mt-5 text-5xl font-black leading-[1.0] tracking-tighter text-white sm:text-6xl lg:text-7xl">
            Clarity first.
            <br />
            <span className="text-gray-500">Momentum always.</span>
          </h2>
          <p className="mt-6 max-w-md leading-relaxed text-gray-400">
            No black-box retainers or random acts of marketing. Every engagement follows a clear four-phase rhythm that connects a business decision to a visible next step.
          </p>

          <div className="relative mt-10 h-40 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#111c4a] to-[#0c1128]">
            <div aria-hidden="true" className="absolute inset-0 gf-stars opacity-60" />
            <div aria-hidden="true" className="gf-spin-slow-reverse absolute left-1/2 top-1/2 h-40 w-40 rounded-full border border-[#00f0ff]/25 [transform:translate(-50%,-50%)_rotateX(64deg)]" />
            <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-32 w-32 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10 [transform:translate(-50%,-50%)_rotateX(64deg)_rotateZ(32deg)]" />
            <div aria-hidden="true" className="absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-[#00f0ff] to-[#b026ff] opacity-80 blur-2xl" />
            <div aria-hidden="true" className="gf-orb absolute left-1/2 top-1/2 h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full" />
            <span className="absolute bottom-4 left-5 text-[10px] font-bold uppercase tracking-[.3em] text-[#00f0ff]">GF / SYSTEM / 001</span>
            <span className="absolute bottom-4 right-5 text-[10px] font-bold uppercase tracking-[.3em] text-white/40">Discover → Deliver</span>
          </div>

          <div className="mt-8 hidden lg:block">
            <ButtonLink href={`${BASE}/approach`} variant="secondary">
              Explore our approach
            </ButtonLink>
          </div>
        </div>

        <div>
          <ol className="space-y-0">
            {approachPhases.map((phase, index) => (
              <Reveal key={phase.number} delay={index * 0.06}>
                <li className="group grid gap-4 border-b border-white/10 py-7 first:pt-0 sm:grid-cols-[auto_1fr] sm:gap-6">
                  <span className="text-sm font-black text-[#b026ff]">{phase.number}</span>
                  <div>
                    <div className="flex flex-wrap items-center gap-3">
                      <h3 className="text-2xl font-bold tracking-tight text-white transition group-hover:text-[#00f0ff] sm:text-3xl">{phase.title}</h3>
                      <span className="rounded-full border border-white/10 px-2.5 py-0.5 text-[11px] font-semibold text-gray-500">{phase.weeks}</span>
                    </div>
                    <p className="mt-2 max-w-xl leading-relaxed text-gray-400">{phase.summary}</p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {phase.deliverables.map(item => (
                        <span key={item} className="rounded-full border border-white/10 bg-white/[.03] px-3 py-1 text-xs font-medium text-gray-400">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </li>
              </Reveal>
            ))}
          </ol>
          <Link href={`${BASE}/approach`} className="group mt-7 inline-flex items-center gap-2 text-sm font-bold text-white transition hover:text-[#00f0ff] lg:hidden">
            Explore our full approach
            <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
