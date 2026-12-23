'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { Compass, Layers3, Lightbulb, Orbit, Sparkles, Workflow } from 'lucide-react';

const audience = [
  ['Founder-led teams', Lightbulb],
  ['Growing ecommerce brands', Sparkles],
  ['Digital products', Layers3],
  ['B2B teams', Workflow],
  ['Future makers', Orbit],
  ['Local leaders', Compass],
] as const;

export default function Clients() {
  const reduceMotion = useReducedMotion();
  const items = [...audience, ...audience];

  return (
    <section aria-label="Who we work with" className="border-y border-white/5 py-12">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-7 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm font-medium text-gray-400">Built for ambitious teams with something to prove</p>
          <span className="rounded-full border border-[#00f0ff]/30 bg-[#00f0ff]/5 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#00f0ff]">
            Who we work with
          </span>
        </div>
        <div className="relative overflow-hidden">
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#0c1128] to-transparent" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#0c1128] to-transparent" />
          <motion.div
            animate={reduceMotion ? { x: '0%' } : { x: ['0%', '-50%'] }}
            transition={reduceMotion ? { duration: 0 } : { duration: 42, ease: 'linear', repeat: Infinity }}
            className="flex w-max items-center gap-12"
          >
            {items.map(([name, Icon], index) => (
              <div key={`${name}-${index}`} className="flex min-w-[170px] items-center gap-3 text-gray-400" aria-hidden={index >= audience.length ? true : undefined}>
                <Icon size={20} strokeWidth={1.5} className="text-[#00f0ff]" />
                <span className="whitespace-nowrap text-sm font-semibold tracking-tight">{name}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
