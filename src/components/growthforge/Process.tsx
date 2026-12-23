'use client';

import { motion } from 'framer-motion';

const steps = [
  ['01', 'Discover', 'We understand the business, audience, market and ambition before choosing a direction.'],
  ['02', 'Define', 'We turn insight into a clear position, compelling offer and focused growth roadmap.'],
  ['03', 'Design', 'We create the identity, experience and content system that make the strategy visible.'],
  ['04', 'Deliver', 'We launch, measure and improve the system so every next move has better evidence.'],
];

export default function Process() {
  return (
    <section id="process" className="border-y border-white/5 py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 px-6 lg:grid-cols-[.75fr_1.25fr]">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: .8 }}>
          <p className="text-xs font-bold uppercase tracking-[.3em] text-[#00f0ff]">The process</p>
          <h2 className="mt-5 text-5xl font-black leading-[1.02] tracking-tighter text-white sm:text-7xl">Clarity first.<br /><span className="text-gray-500">Momentum always.</span></h2>
          <p className="mt-6 max-w-md leading-relaxed text-gray-400">No black-box retainers or random acts of marketing. Every engagement connects a business decision to a visible, measurable next step.</p>
          <div className="relative mt-12 h-36 overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-[#111c4a] to-[#0c1128]">
            <div className="absolute left-1/2 top-1/2 h-40 w-40 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#00f0ff]/30 [transform:translate(-50%,-50%)_rotateX(62deg)]" />
            <div className="absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-[#00f0ff] to-[#b026ff] opacity-80 blur-2xl" />
            <span className="absolute bottom-4 left-5 text-[10px] font-bold uppercase tracking-[.3em] text-[#00f0ff]">GF / SYSTEM / 001</span>
          </div>
        </motion.div>
        <div>
          {steps.map(([number, title, body], index) => <motion.div key={number} initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: .7, delay: index * .08 }} className="flex gap-6 border-b border-white/10 py-6 first:pt-0"><span className="text-sm font-bold text-[#b026ff]">{number}</span><div><h3 className="text-2xl font-bold text-white">{title}</h3><p className="mt-2 max-w-xl leading-relaxed text-gray-500">{body}</p></div></motion.div>)}
        </div>
      </div>
    </section>
  );
}
