'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { useState } from 'react';

const projects = [
  { name: 'Pixzen', type: 'Creative technology', image: 'https://strvid.nyc3.cdn.digitaloceanspaces.com/motionitems/1781522720269-Pixzen.webp', accent: 'from-cyan-500/70' },
  { name: 'Wander', type: 'Travel experience', image: 'https://strvid.nyc3.cdn.digitaloceanspaces.com/motionitems/1781631791578-Wander_Hero.webp', accent: 'from-violet-500/70' },
  { name: 'Agentify', type: 'AI platform', image: 'https://strvid.nyc3.cdn.digitaloceanspaces.com/motionitems/1781671943344-Agentify_Hero.webp', accent: 'from-blue-500/70' },
  { name: 'Future', type: 'Automotive future', image: 'https://strvid.nyc3.cdn.digitaloceanspaces.com/motionitems/1781679053418-Future_Carousel.webp', accent: 'from-fuchsia-500/70' },
  { name: 'Genova', type: 'Digital identity', image: 'https://strvid.nyc3.cdn.digitaloceanspaces.com/motionitems/1781670271708-Genova_Hero.webp', accent: 'from-emerald-500/70' },
];

export default function Work() {
  const [active, setActive] = useState(0);
  return <section id="work" className="py-24 sm:py-32"><div className="mx-auto max-w-[1400px] px-6"><div className="flex flex-wrap items-end justify-between gap-5"><div><p className="text-xs font-bold uppercase tracking-[.3em] text-[#b026ff]">Selected work</p><h2 className="mt-4 text-4xl font-black tracking-tighter text-white sm:text-6xl">Our works.</h2></div><a href="#contact" className="group flex items-center gap-2 text-sm font-bold text-gray-300 hover:text-white">View All Projects <ArrowUpRight size={16} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" /></a></div><div className="mt-12 flex h-[560px] flex-col gap-3 md:h-[460px] md:flex-row">{projects.map((project, index) => <motion.article key={project.name} onMouseEnter={() => setActive(index)} animate={{ flex: active === index ? 4 : .8 }} transition={{ duration: .6, ease: [.25, 1, .5, 1] }} className="group relative min-h-[90px] cursor-pointer overflow-hidden rounded-3xl border border-white/10 bg-gray-900 md:min-h-0"><img src={project.image} alt={`${project.name} project preview`} loading="lazy" className="absolute inset-0 h-full w-full object-cover opacity-80 transition duration-1000 group-hover:scale-105" /><div className={`absolute inset-0 bg-gradient-to-t ${project.accent} via-black/20 to-black/60`} /><div className="absolute inset-x-0 bottom-0 p-5 md:p-7"><div className="text-xs font-bold uppercase tracking-widest text-white/70">{project.type}</div><h3 className="mt-2 text-2xl font-black tracking-tight text-white">{project.name}</h3><motion.div initial={false} animate={{ opacity: active === index ? 1 : 0, height: active === index ? 'auto' : 0 }} className="overflow-hidden"><p className="mt-3 max-w-md text-sm font-light leading-relaxed text-white/75">A digital experience designed to make a complex idea feel immediate, useful and impossible to forget.</p><button className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#0c1128] transition hover:scale-105">Explore case study <ArrowUpRight size={14} /></button></motion.div></div></motion.article>)}</div></div></section>;
}
