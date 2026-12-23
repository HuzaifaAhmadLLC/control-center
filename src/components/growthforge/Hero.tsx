'use client';

import { motion, useReducedMotion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import Link from 'next/link';
import { useRef } from 'react';

const outline = 'https://strvid.nyc3.cdn.digitaloceanspaces.com/cloudinary/hero_city_outline_fzg37d.jpg';
const city = 'https://strvid.nyc3.cdn.digitaloceanspaces.com/cloudinary/hero_city_iglhwn.jpg';

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const clipPath = useTransform(scrollYProgress, [0, 0.45, 1], reduceMotion ? ['circle(150% at 50% 50%)', 'circle(150% at 50% 50%)', 'circle(150% at 50% 50%)'] : ['circle(0% at 50% 50%)', 'circle(62% at 50% 50%)', 'circle(150% at 50% 50%)']);
  const scale = useTransform(scrollYProgress, [0, 1], reduceMotion ? [1, 1] : [1, 1.15]);
  const opacity = useTransform(scrollYProgress, [0, 0.12, 0.72], reduceMotion ? [1, 1, 1] : [1, 1, 0]);
  const realityOpacity = useTransform(scrollYProgress, [0.25, 0.48, 0.72], reduceMotion ? [0, 0, 0] : [0, 1, 1]);

  return (
    <section id="top" ref={ref} className="relative h-[220vh]">
      <div className="sticky top-0 h-screen overflow-hidden">
        <motion.div style={{ scale }} className="absolute inset-0"><img src={outline} alt="Abstract outlined city skyline" className="h-full w-full object-cover opacity-75" /><div className="absolute inset-0 bg-[#0c1128]/65" /></motion.div>
        <motion.div style={{ clipPath, scale }} className="absolute inset-0 bg-[#14234f]"><img src={city} alt="Realistic city skyline" className="h-full w-full object-cover" /><div className="absolute inset-0 bg-[#0c1128]/35" /><div className="absolute inset-0 bg-gradient-to-b from-[#0c1128]/35 via-transparent to-[#0c1128]" /><motion.div style={{ opacity: realityOpacity }} className="absolute inset-0 z-10 flex items-center justify-center px-6 text-center"><div><p className="text-xs font-bold uppercase tracking-[.35em] text-[#00f0ff]">The reveal</p><h2 className="mt-5 text-6xl font-black leading-[1.02] tracking-tighter text-white sm:text-8xl lg:text-[10rem]">Build the<br /><span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">Reality.</span></h2></div></motion.div></motion.div>
        <motion.div style={{ opacity }} className="relative z-10 flex h-full items-center justify-center px-6 text-center">
          <div className="max-w-5xl">
            <p className="mb-6 text-xs font-bold uppercase tracking-[.35em] text-[#00f0ff]">Digital agency · strategy · design · growth</p>
            <h1 className="text-6xl font-black leading-[1.02] tracking-tighter text-white sm:text-8xl lg:text-[10rem]">Imagine the<br /><span className="bg-gradient-to-r from-blue-200 to-purple-200 bg-clip-text text-transparent">Future.</span></h1>
            <p className="mx-auto mt-8 max-w-xl text-base font-light leading-relaxed text-gray-300 sm:text-lg">We help ambitious teams sharpen their story, elevate their digital presence and turn attention into a more confident next move.</p>
            <div className="mt-9 flex flex-wrap justify-center gap-3"><Link href="/preview/growthforge-marketing-agency/contact" className="rounded-full bg-white px-6 py-4 font-bold text-[#0c1128] shadow-[0_0_20px_rgba(255,255,255,.2)] transition hover:scale-105 active:scale-95">Start a project ↗</Link><Link href="/preview/growthforge-marketing-agency/services" className="rounded-full border border-white/30 px-6 py-4 font-semibold text-white transition hover:border-[#00f0ff] hover:text-[#00f0ff]">See how we help</Link></div>
          </div>
        </motion.div>
        <motion.div style={{ opacity }} className="absolute bottom-8 left-1/2 z-20 -translate-x-1/2 text-center text-[10px] font-bold uppercase tracking-[.3em] text-gray-300"><span>Scroll to build the reality</span><ChevronDown className="mx-auto mt-2 animate-bounce text-[#00f0ff]" size={20} /></motion.div>
      </div>
    </section>
  );
}
