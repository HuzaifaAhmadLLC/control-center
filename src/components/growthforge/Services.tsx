'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, BarChart3, Brush, Compass, LayoutTemplate } from 'lucide-react';
import Link from 'next/link';

const services = [
  { icon: LayoutTemplate, title: 'UI/UX Design', text: 'Interfaces that feel effortless, look distinct and turn attention into meaningful action.', color: 'text-[#00f0ff]', corner: 'bg-[#00f0ff]/10' },
  { icon: Brush, title: 'Visual Graphics', text: 'A visual language with enough character to make your brand impossible to confuse.', color: 'text-[#b026ff]', corner: 'bg-[#b026ff]/10' },
  { icon: Compass, title: 'Strategy', text: 'Clarity on where to play, what to say and how to create an advantage that compounds.', color: 'text-blue-300', corner: 'bg-blue-400/10' },
  { icon: BarChart3, title: 'Business Growth', text: 'Growth systems built around real signals, sharper decisions and measurable outcomes.', color: 'text-purple-300', corner: 'bg-purple-400/10' },
];

export default function Services() {
  return <section id="services" className="py-24 sm:py-32"><div className="mx-auto max-w-6xl px-6"><motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: .8 }}><p className="text-xs font-bold uppercase tracking-[.3em] text-[#00f0ff]">Capabilities</p><h2 className="mt-5 max-w-3xl text-4xl font-black leading-tight tracking-tighter text-white sm:text-6xl">Services built specifically<br />for <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">your business.</span></h2></motion.div><div className="mt-14 grid gap-4 md:grid-cols-2">{services.map(({ icon: Icon, ...service }, index) => <motion.div key={service.title} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-100px' }} transition={{ duration: .8, delay: index * .08 }}><Link href="/preview/growthforge-marketing-agency/services" aria-label={`Explore ${service.title}`} className="group relative block min-h-[300px] overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-8 backdrop-blur-md transition hover:border-white/20 hover:bg-white/[.07]"><div className={`absolute -right-10 -top-10 flex h-40 w-40 items-end justify-start rounded-full ${service.corner} p-10 transition-transform duration-500 group-hover:scale-125`}><Icon className={service.color} size={35} strokeWidth={1.3} /></div><span className={`text-sm font-bold ${service.color}`}>0{index + 1}</span><h3 className="mt-20 text-2xl font-bold text-white">{service.title}</h3><p className="mt-4 max-w-sm font-light leading-relaxed text-gray-400">{service.text}</p><ArrowUpRight className="absolute bottom-8 right-8 text-gray-600 transition group-hover:text-white" size={22} /></Link></motion.div>)}</div></div></section>;
}
