'use client';

import { AnimatePresence, motion, useScroll, useTransform } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { BASE } from './content';

const links = [
  { label: 'Services', href: `${BASE}/services` },
  { label: 'Work', href: `${BASE}/work` },
  { label: 'Approach', href: `${BASE}/approach` },
  { label: 'Agency', href: `${BASE}/agency` },
  { label: 'Insights', href: `${BASE}/insights` },
];

function isActive(pathname: string | null, href: string) {
  if (!pathname) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const contactHref = `${BASE}/contact`;
  const contactActive = isActive(pathname, contactHref);
  const { scrollY } = useScroll();
  const background = useTransform(scrollY, [0, 50], ['rgba(12, 17, 40, .35)', 'rgba(12, 17, 40, .72)']);
  const blur = useTransform(scrollY, [0, 50], ['blur(10px)', 'blur(22px)']);
  const shadow = useTransform(scrollY, [0, 50], ['0 18px 60px rgba(0,0,0,.18)', '0 22px 70px rgba(0,0,0,.4)']);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <motion.header
      style={{ background, backdropFilter: blur, boxShadow: shadow }}
      className={`fixed left-1/2 top-5 z-50 w-[calc(100%-2rem)] max-w-5xl -translate-x-1/2 border border-white/10 sm:top-6 ${open ? 'rounded-3xl' : 'rounded-full'}`}
    >
      <div className="flex items-center justify-between px-4 py-2.5 sm:px-5 sm:py-3">
        <Link href={BASE} className="rounded-full px-1 text-lg font-black tracking-tighter text-white outline-none focus-visible:ring-2 focus-visible:ring-[#00f0ff]/60" aria-label="GrowthForge home">
          growth<span className="text-[#00f0ff]">forge</span>
          <span className="text-[#b026ff]">.</span>
        </Link>

        <nav aria-label="Primary navigation" className="hidden items-center gap-7 md:flex lg:gap-8">
          {links.map(link => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={`group relative rounded-sm py-1 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[#00f0ff]/60 ${active ? 'text-white' : 'text-gray-300 hover:text-white'}`}
              >
                <span>{link.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute -bottom-0.5 left-0 h-px bg-gradient-to-r from-blue-400 to-purple-500 transition-all duration-300 ${active ? 'w-full' : 'w-0 group-hover:w-full'}`}
                />
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={contactHref}
            aria-current={contactActive ? 'page' : undefined}
            className={`hidden items-center gap-1 rounded-full px-4 py-2 text-xs font-bold shadow-[0_0_20px_rgba(255,255,255,.18)] transition hover:scale-105 active:scale-95 sm:flex ${
              contactActive ? 'bg-[#00f0ff] text-[#0c1128]' : 'bg-white text-[#0c1128]'
            }`}
          >
            Start a project
            <ArrowUpRight size={14} />
          </Link>
          <button
            type="button"
            aria-expanded={open}
            aria-controls="growthforge-mobile-nav"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setOpen(!open)}
            className="rounded-full border border-white/10 p-2 text-white transition hover:border-white/25 md:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="growthforge-mobile-nav"
            aria-label="Mobile navigation"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-white/10 px-5 pb-5 pt-2 md:hidden"
          >
            {links.map(link => {
              const active = isActive(pathname, link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? 'page' : undefined}
                  className={`flex items-center justify-between border-b border-white/5 py-3 text-sm font-medium ${active ? 'text-[#00f0ff]' : 'text-gray-300 hover:text-white'}`}
                >
                  {link.label}
                  {active && <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#00f0ff]" />}
                </Link>
              );
            })}
            <Link
              href={contactHref}
              onClick={() => setOpen(false)}
              className="mt-4 flex items-center justify-center gap-2 rounded-full bg-white px-4 py-3 text-sm font-bold text-[#0c1128]"
            >
              Start a project
              <ArrowUpRight size={15} />
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
