'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { ArrowUpRight, BarChart3, Check, Compass, LayoutTemplate, Megaphone, Plus, Search, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import { useId, useState, type ReactNode } from 'react';
import { ACCENTS, BASE, CONTACT_EMAIL, type AccentKey, type ServiceIcon } from './content';
import type { Insight } from './insights-content';

export const serviceIcons: Record<ServiceIcon, typeof Compass> = {
  compass: Compass,
  layout: LayoutTemplate,
  search: Search,
  trending: TrendingUp,
  megaphone: Megaphone,
  chart: BarChart3,
};

export const gradientText = 'bg-gradient-to-r from-blue-300 via-indigo-300 to-purple-400 bg-clip-text text-transparent';

export function Reveal({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      initial={reduce ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function SmartLink({ href, className, children, ariaLabel }: { href: string; className?: string; children: ReactNode; ariaLabel?: string }) {
  const isExternal = href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:');
  if (isExternal) {
    return (
      <a href={href} className={className} aria-label={ariaLabel} {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} aria-label={ariaLabel}>
      {children}
    </Link>
  );
}

export function ButtonLink({ href, children, variant = 'primary', className = '', icon = true }: { href: string; children: ReactNode; variant?: 'primary' | 'secondary' | 'ghost'; className?: string; icon?: boolean }) {
  const styles =
    variant === 'primary'
      ? 'bg-white text-[#0c1128] shadow-[0_0_24px_rgba(255,255,255,.18)] hover:scale-[1.03] active:scale-95'
      : variant === 'secondary'
        ? 'border border-white/25 text-white hover:border-[#00f0ff] hover:text-[#00f0ff]'
        : 'text-gray-300 hover:text-[#00f0ff]';
  return (
    <SmartLink href={href} className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-bold transition ${styles} ${className}`}>
      {children}
      {icon && <ArrowUpRight size={16} />}
    </SmartLink>
  );
}

export function TextLink({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  return (
    <SmartLink href={href} className={`group inline-flex items-center gap-2 text-sm font-bold text-white transition hover:text-[#00f0ff] ${className}`}>
      {children}
      <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    </SmartLink>
  );
}

export function Eyebrow({ children, tone = 'cyan' }: { children: ReactNode; tone?: 'cyan' | 'violet' }) {
  return <p className={`text-xs font-bold uppercase tracking-[.3em] ${tone === 'violet' ? 'text-[#b026ff]' : 'text-[#00f0ff]'}`}>{children}</p>;
}

export function PageHero({
  eyebrow,
  title,
  accent,
  gradient = 'from-blue-400 to-purple-500',
  description,
  children,
  breadcrumb,
  compact = false,
  align = 'center',
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  gradient?: string;
  description: string;
  children?: ReactNode;
  breadcrumb?: { label: string; href?: string }[];
  compact?: boolean;
  align?: 'center' | 'left';
}) {
  const reduce = useReducedMotion();
  const centered = align === 'center';
  return (
    <section className={`relative overflow-hidden px-6 ${compact ? 'pb-14 pt-36 sm:pb-20 sm:pt-40' : 'pb-20 pt-40 sm:pb-28 sm:pt-48'}`}>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60 [background-image:linear-gradient(to_right,rgba(255,255,255,.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.05)_1px,transparent_1px)] [background-size:64px_64px] [mask-image:radial-gradient(ellipse_at_top,black,transparent_72%)]"
      />
      <div aria-hidden="true" className={`pointer-events-none absolute left-1/2 top-12 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-[#b026ff]/10 blur-[130px] ${compact ? 'sm:h-[24rem] sm:w-[24rem]' : 'sm:h-[36rem] sm:w-[36rem]'}`} />
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-28 h-80 w-80 -translate-x-1/2 rounded-full border border-[#00f0ff]/20 [transform:perspective(800px)_rotateX(62deg)_rotateZ(-18deg)] sm:h-[26rem] sm:w-[26rem]" />
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-36 h-64 w-64 -translate-x-1/2 rounded-full border border-white/10 [transform:perspective(800px)_rotateX(62deg)_rotateZ(24deg)] sm:h-[20rem] sm:w-[20rem]" />
      <div className={`relative mx-auto ${compact ? 'max-w-5xl' : 'max-w-5xl'} ${centered ? 'text-center' : 'text-left'}`}>
        {breadcrumb && (
          <nav aria-label="Breadcrumb" className={`mb-8 flex flex-wrap items-center gap-2 text-xs font-semibold text-gray-500 ${centered ? 'justify-center' : ''}`}>
            {breadcrumb.map((item, index) => (
              <span key={`${item.label}-${index}`} className="flex items-center gap-2">
                {index > 0 && <span aria-hidden="true" className="text-gray-700">/</span>}
                {item.href ? (
                  <Link href={item.href} className="transition hover:text-white">
                    {item.label}
                  </Link>
                ) : (
                  <span aria-current="page" className="text-gray-300">
                    {item.label}
                  </span>
                )}
              </span>
            ))}
          </nav>
        )}
        <motion.div initial={reduce ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
          <p className="text-xs font-bold uppercase tracking-[.35em] text-[#00f0ff]">{eyebrow}</p>
          <h1 className={`mt-6 font-black leading-[.98] tracking-tighter text-white ${compact ? 'text-5xl sm:text-7xl' : 'text-5xl sm:text-7xl lg:text-[5.6rem]'} ${centered ? 'mx-auto max-w-4xl' : 'max-w-4xl'}`}>
            {accent ? (
              <>
                {title} <span className={`bg-gradient-to-r ${gradient} bg-clip-text text-transparent`}>{accent}</span>
              </>
            ) : (
              title
            )}
          </h1>
          <p className={`mt-7 max-w-2xl text-base font-light leading-relaxed text-gray-400 sm:text-lg ${centered ? 'mx-auto' : ''}`}>{description}</p>
          {children && <div className={`mt-9 flex flex-wrap gap-3 ${centered ? 'justify-center' : ''}`}>{children}</div>}
        </motion.div>
      </div>
    </section>
  );
}

export function SectionIntro({ eyebrow, title, accent, tone = 'cyan', children }: { eyebrow: string; title: string; accent?: string; tone?: 'cyan' | 'violet'; children?: ReactNode }) {
  return (
    <div className="max-w-3xl">
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <h2 className="mt-5 text-4xl font-black leading-[1.05] tracking-tighter text-white sm:text-5xl lg:text-6xl">
        {title} {accent && <span className={gradientText}>{accent}</span>}
      </h2>
      {children && <p className="mt-5 max-w-2xl text-base leading-relaxed text-gray-400">{children}</p>}
    </div>
  );
}

export function CheckList({ items, accent = 'cyan' }: { items: string[]; accent?: AccentKey }) {
  const color = ACCENTS[accent].text;
  return (
    <ul className="space-y-3">
      {items.map(item => (
        <li key={item} className="flex gap-3 text-sm leading-relaxed text-gray-300 sm:text-base">
          <span className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full ${ACCENTS[accent].soft}`}>
            <Check size={12} className={color} strokeWidth={3} />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function FaqList({ faqs }: { faqs: { q: string; a: string }[] }) {
  const [open, setOpen] = useState<number | null>(0);
  const baseId = useId();
  return (
    <div className="space-y-3">
      {faqs.map((faq, index) => {
        const expanded = open === index;
        const panelId = `${baseId}-panel-${index}`;
        return (
          <div key={faq.q} className={`rounded-2xl border transition ${expanded ? 'border-white/20 bg-white/[.06]' : 'border-white/10 bg-white/[.03] hover:border-white/20'}`}>
            <h3>
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? null : index)}
                className="flex w-full items-center justify-between gap-4 rounded-2xl px-5 py-4 text-left sm:px-6 sm:py-5"
              >
                <span className="text-base font-semibold text-white sm:text-lg">{faq.q}</span>
                <Plus size={20} className={`shrink-0 transition-transform duration-300 ${expanded ? 'rotate-45 text-[#00f0ff]' : 'text-gray-500'}`} />
              </button>
            </h3>
            <div id={panelId} hidden={!expanded} className="px-5 pb-5 text-sm leading-relaxed text-gray-400 sm:px-6 sm:pb-6 sm:text-base">
              {faq.a}
            </div>
          </div>
        );
      })}
    </div>
  );
}

export function CtaBand({
  eyebrow = 'Next step',
  title = 'Ready to make your next move clearer?',
  text = 'Tell us what you are building, where you are stuck or what you want to make impossible to ignore. We will reply with a useful next step, not a generic sales deck.',
  primaryLabel = 'Start a project',
  primaryHref = `${BASE}/contact`,
  secondaryLabel = 'Email GrowthForge',
  secondaryHref = `mailto:${CONTACT_EMAIL}`,
}: {
  eyebrow?: string;
  title?: string;
  text?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string;
  secondaryHref?: string;
}) {
  return (
    <section className="px-6 pb-24 pt-8 sm:pb-32">
      <Reveal className="relative mx-auto max-w-6xl overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#17255a] via-[#111a44] to-[#0d1230] p-8 sm:p-12 lg:p-16">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#b026ff]/20 blur-[100px]" />
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -left-20 h-80 w-80 rounded-full bg-[#00f0ff]/15 blur-[100px]" />
        <div aria-hidden="true" className="pointer-events-none absolute right-10 top-1/2 hidden h-56 w-56 -translate-y-1/2 rounded-full border border-[#00f0ff]/20 [transform:translateY(-50%)_rotateX(62deg)] lg:block" />
        <div className="relative max-w-3xl">
          <Eyebrow tone="violet">{eyebrow}</Eyebrow>
          <h2 className="mt-5 text-4xl font-black leading-[1.03] tracking-tighter text-white sm:text-5xl lg:text-6xl">{title}</h2>
          <p className="mt-5 max-w-2xl leading-relaxed text-gray-400">{text}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <ButtonLink href={primaryHref}>{primaryLabel}</ButtonLink>
            <ButtonLink href={secondaryHref} variant="secondary">
              {secondaryLabel}
            </ButtonLink>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

export function InsightCard({ insight, className = '' }: { insight: Insight; className?: string }) {
  return (
    <article className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[.04] transition duration-300 hover:-translate-y-1 hover:border-white/25 hover:bg-white/[.06] ${className}`}>
      <div className="relative h-48 overflow-hidden">
        <img src={insight.cover} alt="" loading="lazy" className="h-full w-full object-cover opacity-80 transition duration-700 group-hover:scale-105 group-hover:opacity-100" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c1128] via-[#0c1128]/20 to-transparent" />
        <span className="absolute left-5 top-5 rounded-full border border-white/15 bg-[#0c1128]/70 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-[#00f0ff] backdrop-blur">{insight.category}</span>
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-7">
        <div className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-widest text-gray-500">
          <span>{insight.date}</span>
          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-gray-600" />
          <span>{insight.readTime}</span>
        </div>
        <h3 className="mt-4 text-xl font-bold leading-snug tracking-tight text-white sm:text-2xl">
          <Link href={`${BASE}/insights/${insight.slug}`} className="outline-none after:absolute after:inset-0 focus-visible:underline">
            {insight.title}
          </Link>
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-400">{insight.excerpt}</p>
        <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-5 text-sm font-bold text-white">
          <span>Read the note</span>
          <ArrowUpRight size={18} className="text-[#00f0ff] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </div>
      </div>
    </article>
  );
}
