'use client';

import { ArrowUpRight, Menu, X } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { BASE, CONTACT_EMAIL } from './content';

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
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();
  const contactHref = `${BASE}/contact`;
  const contactActive = isActive(pathname, contactHref);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = requestAnimationFrame(() => {
        raf = 0;
        setScrolled(window.scrollY > 24);
      });
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') setOpen(false);
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <header
      className={`fixed left-1/2 top-4 z-50 flex w-[calc(100%-2rem)] max-w-5xl -translate-x-1/2 flex-col border transition-[background-color,border-color,box-shadow,border-radius] duration-300 sm:top-6 sm:backdrop-blur-xl ${
        open
          ? 'max-md:h-[calc(100dvh-2rem)] max-md:overflow-y-auto max-md:rounded-3xl max-md:border-white/15 max-md:bg-[#080d20] max-md:shadow-[0_22px_70px_rgba(0,0,0,.45)] md:rounded-3xl md:border-white/15 md:bg-[#080d20]/95 md:shadow-[0_22px_70px_rgba(0,0,0,.45)]'
          : scrolled
            ? 'rounded-full border-white/15 bg-[#080d20]/90 shadow-[0_22px_70px_rgba(0,0,0,.45)]'
            : 'rounded-full border-white/10 bg-[#0c1128]/75 shadow-[0_18px_60px_rgba(0,0,0,.18)] sm:bg-[#0c1128]/45'
      }`}
    >
      <div className="flex items-center justify-between px-4 py-2.5 sm:px-5 sm:py-3">
        <Link
          href={BASE}
          className="rounded-full px-1 text-lg font-black tracking-tighter text-white outline-none focus-visible:ring-2 focus-visible:ring-[#00f0ff]/60"
          aria-label="GrowthForge home"
        >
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
                className={`group relative rounded-sm py-1 text-sm font-medium outline-none transition-colors focus-visible:ring-2 focus-visible:ring-[#00f0ff]/60 ${
                  active ? 'text-white' : 'text-gray-300 hover:text-white'
                }`}
              >
                <span>{link.label}</span>
                <span
                  aria-hidden="true"
                  className={`absolute -bottom-0.5 left-0 h-px bg-gradient-to-r from-blue-400 to-purple-500 transition-all duration-300 ${
                    active ? 'w-full' : 'w-0 group-hover:w-full'
                  }`}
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

      {open && (
        <nav
          id="growthforge-mobile-nav"
          aria-label="Mobile navigation"
          className="gf-menu-in flex min-h-0 flex-1 flex-col border-t border-white/10 px-5 pb-6 pt-3 md:hidden"
        >
          <p className="px-1 pb-1 pt-2 text-[10px] font-bold uppercase tracking-[.22em] text-gray-500">Explore</p>
          {links.map(link => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                aria-current={active ? 'page' : undefined}
                className={`flex items-center justify-between border-b border-white/[.07] py-3.5 text-lg font-semibold tracking-tight ${
                  active ? 'text-[#00f0ff]' : 'text-gray-200 hover:text-white'
                }`}
              >
                {link.label}
                {active ? (
                  <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#00f0ff]" />
                ) : (
                  <ArrowUpRight size={16} className="text-gray-600" />
                )}
              </Link>
            );
          })}
          <div className="mt-auto pt-8">
            <Link
              href={contactHref}
              onClick={() => setOpen(false)}
              aria-current={contactActive ? 'page' : undefined}
              className={`flex items-center justify-center gap-2 rounded-full px-4 py-3.5 text-sm font-bold transition active:scale-[.98] ${
                contactActive ? 'bg-[#00f0ff] text-[#0c1128]' : 'bg-white text-[#0c1128]'
              }`}
            >
              Start a project
              <ArrowUpRight size={15} />
            </Link>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="mt-4 block text-center text-xs font-medium text-gray-500 transition hover:text-gray-300"
            >
              {CONTACT_EMAIL}
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
