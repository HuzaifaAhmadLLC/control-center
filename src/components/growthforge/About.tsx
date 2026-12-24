'use client';

import { agencyValues, BASE } from './content';
import { ButtonLink, Eyebrow, Reveal } from './ui';

export default function About() {
  const highlights = agencyValues.slice(0, 3);

  return (
    <section id="agency" className="gf-defer relative scroll-mt-24 overflow-hidden border-b border-white/[.06] py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(168,85,247,.12)_0%,rgba(168,85,247,0)_68%)]"
      />
      <div className="relative mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
        <div>
          <Eyebrow tone="violet">The studio</Eyebrow>
          <h2 className="mt-5 text-5xl font-black leading-[1.02] tracking-tighter text-white sm:text-6xl lg:text-[4.1rem]">
            Good marketing is not louder.
            <br />
            <span className="gf-serif font-normal text-[#cfaeff]">It is clearer.</span>
          </h2>
          <p className="mt-7 max-w-xl text-lg font-light leading-relaxed text-slate-300">
            GrowthForge is a strategy-led digital agency for ambitious teams who need a sharper story, a stronger
            experience and a more confident next move.
          </p>
          <p className="mt-5 max-w-xl font-light leading-relaxed text-slate-400">
            We bring strategy, design, web and growth into the same room, then make every decision earn its place. Small
            senior team, direct communication, assets you own.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href={`${BASE}/agency`}>Meet the agency</ButtonLink>
            <ButtonLink href={`${BASE}/approach`} variant="secondary">
              Our approach
            </ButtonLink>
          </div>
        </div>

        <div className="space-y-3">
          {highlights.map((value, index) => (
            <Reveal key={value.number} delay={index * 0.08}>
              <article className="group flex gap-5 rounded-2xl border border-white/[.08] bg-white/[.025] p-6 transition hover:border-white/20 hover:bg-white/[.045] sm:p-7">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/10 text-xs font-bold text-[#7ce7ff]">
                  {value.number}
                </span>
                <div>
                  <h3 className="text-lg font-bold tracking-tight text-white sm:text-xl">{value.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">{value.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
