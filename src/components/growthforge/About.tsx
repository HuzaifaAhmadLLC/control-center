'use client';

import { agencyValues, BASE } from './content';
import { ButtonLink, Eyebrow, Reveal } from './ui';

export default function About() {
  const highlights = agencyValues.slice(0, 3);

  return (
    <section id="agency" className="relative overflow-hidden border-b border-white/5 py-24 sm:py-32">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-1/2 h-[28rem] w-[28rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-purple-500/[.07] blur-[130px]" />
      <div className="relative mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-[1.05fr_.95fr] lg:items-center">
        <div>
          <Eyebrow>The agency</Eyebrow>
          <h2 className="mt-5 text-5xl font-black leading-[1.02] tracking-tighter text-white sm:text-6xl lg:text-7xl">
            Good marketing is not louder.
            <br />
            <span className="text-gray-500">It is clearer.</span>
          </h2>
          <p className="mt-7 max-w-xl text-lg font-light leading-relaxed text-gray-300">
            GrowthForge is a strategy-led digital agency for ambitious teams who need a sharper story, a stronger experience and a more confident next move.
          </p>
          <p className="mt-5 max-w-xl font-light leading-relaxed text-gray-400">
            We bring strategy, design, web and growth into the same room, then make every decision earn its place. Small senior team, direct communication, assets you own.
          </p>
          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href={`${BASE}/agency`}>Meet the agency</ButtonLink>
            <ButtonLink href={`${BASE}/work`} variant="secondary">
              See our thinking
            </ButtonLink>
          </div>
        </div>

        <div className="space-y-3">
          {highlights.map((value, index) => (
            <Reveal key={value.number} delay={index * 0.08}>
              <article className="group flex gap-5 rounded-3xl border border-white/10 bg-white/[.04] p-6 transition hover:border-white/20 hover:bg-white/[.06] sm:p-7">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-[#00f0ff]/25 bg-[#00f0ff]/[.07] text-xs font-black text-[#00f0ff]">
                  {value.number}
                </span>
                <div>
                  <h3 className="text-lg font-bold tracking-tight text-white sm:text-xl">{value.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-gray-400">{value.text}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
