'use client';

import { BASE } from './content';
import { ButtonLink, Eyebrow, Reveal } from './ui';

const audiences = [
  'Founder-led teams',
  'Growing ecommerce brands',
  'B2B companies',
  'Digital products',
  'Established local businesses',
];

const proof = [
  ['Senior-led', 'The people who shape the thinking stay close through delivery.'],
  ['Strategy first', 'Every design and channel decision starts from a commercial question.'],
  ['Built to last', 'You leave with assets, systems and know-how your team owns.'],
];

export default function Clients() {
  return (
    <section aria-label="Who we are" className="gf-defer relative border-b border-white/[.06] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <div className="grid gap-12 lg:grid-cols-[1.15fr_.85fr] lg:gap-20">
          <Reveal>
            <Eyebrow>Independent digital studio</Eyebrow>
            <h2 className="mt-6 text-[2.4rem] font-extrabold leading-[1.02] tracking-[-.03em] text-white sm:text-5xl lg:text-[3.6rem]">
              We turn a clear idea into a brand, website and growth engine{' '}
              <span className="gf-serif text-[1.07em] font-normal leading-[.9] text-[#9fe8ff]">people choose.</span>
            </h2>
            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
              GrowthForge is a strategy-led studio for ambitious teams. We bring positioning, design, web and growth into
              one senior team, so every touchpoint says the same clear thing — and gives people a reason to act.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href={`${BASE}/agency`}>Meet the studio</ButtonLink>
              <ButtonLink href={`${BASE}/approach`} variant="secondary">
                How we work
              </ButtonLink>
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:pt-12">
            <dl className="divide-y divide-white/[.08] border-y border-white/[.08]">
              {proof.map(([title, text], index) => (
                <div key={title} className="grid grid-cols-[2.25rem_1fr] gap-4 py-5">
                  <dt className="pt-0.5 text-xs font-bold text-[#7ce7ff]">0{index + 1}</dt>
                  <dd>
                    <span className="block text-base font-semibold text-white">{title}</span>
                    <span className="mt-1.5 block text-sm leading-relaxed text-slate-400">{text}</span>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-white/[.06] pt-7 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-[11px] font-bold uppercase tracking-[.24em] text-gray-500">Built for</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-300">
            {audiences.map(audience => (
              <li key={audience} className="flex items-center gap-2.5">
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-[#7ce7ff]/70" />
                {audience}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
