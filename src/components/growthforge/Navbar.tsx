'use client';

import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useState } from 'react';

const links = [
  { label: 'Services', href: '#services' },
  { label: 'Work', href: '#work' },
  { label: 'Agency', href: '#agency' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();
  const background = useTransform(scrollY, [0, 50], ['rgba(255,255,255,.02)', 'rgba(255,255,255,.08)']);
  const blur = useTransform(scrollY, [0, 50], ['blur(8px)', 'blur(24px)']);

  return (
    <motion.header style={{ background, backdropFilter: blur }} className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[calc(100%-2rem)] max-w-5xl border border-white/10 shadow-[0_20px_80px_rgba(0,0,0,.25)] ${open ? 'rounded-3xl' : 'rounded-full'}`}>
      <div className="flex items-center justify-between px-4 py-3 sm:px-6">
        <a href="#top" className="text-lg font-black tracking-tighter text-white">growth<span className="text-[#00f0ff]">forge</span><span className="text-[#b026ff]">.</span></a>
        <nav aria-label="Primary navigation" className="hidden items-center gap-8 md:flex">
          {links.map(link => <a key={link.href} href={link.href} className="group relative text-sm font-medium text-gray-300 transition-colors hover:text-white"><span>{link.label}</span><span className="absolute -bottom-1 left-0 h-px w-0 bg-gradient-to-r from-blue-400 to-purple-500 transition-all duration-300 group-hover:w-full" /></a>)}
        </nav>
        <div className="flex items-center gap-2">
          <a href="#contact" className="hidden items-center gap-1 rounded-full bg-white px-4 py-2 text-xs font-bold text-[#0c1128] shadow-[0_0_20px_rgba(255,255,255,.2)] transition hover:scale-105 active:scale-95 sm:flex">Start Project <ArrowUpRight size={14} /></a>
          <button type="button" aria-expanded={open} aria-label={open ? 'Close navigation menu' : 'Open navigation menu'} onClick={() => setOpen(!open)} className="rounded-full border border-white/10 p-2 text-white md:hidden">{open ? <X size={18} /> : <Menu size={18} />}</button>
        </div>
      </div>
      <AnimatePresence>
        {open && <motion.nav initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }} className="overflow-hidden border-t border-white/10 px-5 pb-5 pt-3 md:hidden">{links.map(link => <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="block border-b border-white/5 py-3 text-sm font-medium text-gray-300 hover:text-white">{link.label}</a>)}<a href="#contact" onClick={() => setOpen(false)} className="mt-4 flex items-center justify-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-bold text-[#0c1128]">Start Project <ArrowUpRight size={15} /></a></motion.nav>}
      </AnimatePresence>
    </motion.header>
  );
}
