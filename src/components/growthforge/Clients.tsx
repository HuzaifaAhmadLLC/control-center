'use client';

import { motion } from 'framer-motion';
import { Camera, CreditCard, Globe2, Hexagon, ShoppingBag, Tv } from 'lucide-react';

const clients = [['Instagram', Camera], ['Shopify', ShoppingBag], ['HubSpot', Hexagon], ['CNBC', Tv], ['BUSINESS INSIDER', Globe2], ['stripe', CreditCard]] as const;

export default function Clients() {
  const items = [...clients, ...clients];
  return <section className="border-y border-white/5 py-14"><div className="mx-auto max-w-6xl px-6"><div className="mb-8 flex flex-wrap items-center justify-between gap-3"><p className="text-sm font-medium text-gray-400">Trusted by 300+ businesses</p><span className="rounded-full border border-[#00f0ff]/30 bg-[#00f0ff]/5 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#00f0ff]">Interested?</span></div><div className="relative overflow-hidden"><div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#0c1128] to-transparent" /><div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#0c1128] to-transparent" /><motion.div animate={{ x: ['0%', '-50%'] }} transition={{ duration: 40, ease: 'linear', repeat: Infinity }} className="flex w-max items-center gap-12">{items.map(([name, Icon], index) => <div key={`${name}-${index}`} className="flex min-w-[150px] items-center gap-3 text-gray-400"><Icon size={20} strokeWidth={1.5} /><span className="text-sm font-semibold tracking-tight">{name}</span></div>)}</motion.div></div></div></section>;
}
