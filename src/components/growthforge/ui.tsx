'use client';

import { ArrowUpRight, BarChart3, Check, Compass, LayoutTemplate, Megaphone, Plus, Search, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useId, useRef, useState, type ReactNode } from 'react';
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

export const gradientText = 'text-[#9fe8ff]';

const focusRing =
  'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7ce7ff]/60 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0c1128]';

/**
 * Lightweight scroll reveal. One shared IntersectionObserver toggles a data
 * attribute directly on each element (no React re-render, no animation library),
 * so inner pages ship almost no reveal JavaScript.
 */
let revealObserver: IntersectionObserver | null = null;

function observeReveal(el: HTMLElement) {
  if (typeof IntersectionObserver === 'undefined') {
    el.dataset.visible = 'true';
    return () => {};
  }
  if (!revealObserver) {
    revealObserver = new IntersectionObserver(
      entries => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            (entry.target as HTMLElement).dataset.visible = 'true';
            revealObserver?.unobserve(entry.target);
          }
        }
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.05 },
    );
  }
  revealObserver.observe(el);
  return () => revealObserver?.unobserve(el);
}

export function Reveal({
  children,
  delay = 0,
  className = '',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    return observeReveal(el);
  }, []);

  return (
    <div
      ref={ref}
      data-visible="false"
      style={delay ? { transitionDelay: `${delay}s` } : undefined}
      className={`gf-reveal ${className}`}
    >
      {children}
    </div>
  );
}

export function SmartLink({
  href,
  className,
  children,
  ariaLabel,
}: {
  href: string;
  className?: string;
  children: ReactNode;
  ariaLabel?: string;
}) {
  const isExternal = href.startsWith('http') || href.startsWith('mailto:') || href.startsWith('tel:');
  if (isExternal) {
    return (
      <a
        href={href}
        className={className}
        aria-label={ariaLabel}
        {...(href.startsWith('http') ? { target: '_blank', rel: 'noreferrer' } : {})}
      >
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

export function ButtonLink({
  href,
  children,
  variant = 'primary',
  className = '',
  icon = true,
}: {
  href: string;
  children: ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  className?: string;
  icon?: boolean;
}) {
  const styles =
    variant === 'primary'
      ? 'bg-white text-[#080d20] shadow-[0_10px_40px_rgba(124,231,255,.14)] hover:bg-[#e9f8ff] hover:shadow-[0_12px_44px_rgba(124,231,255,.24)] active:scale-[.98]'
      : variant === 'secondary'
        ? 'border border-white/20 text-white hover:border-[#7ce7ff]/70 hover:text-[#b9f1ff] active:scale-[.98]'
        : 'px-0 text-slate-300 hover:text-white';
  return (
    <SmartLink
      href={href}
      className={`group inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-sm font-semibold transition duration-300 ${focusRing} ${styles} ${className}`}
    >
      {children}
      {icon && (
        <ArrowUpRight
          size={16}
          className="transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
        />
      )}
    </SmartLink>
  );
}

export function TextLink({ href, children, className = '' }: { href: string; children: ReactNode; className?: string }) {
  return (
    <SmartLink
      href={href}
      className={`group inline-flex items-center gap-2 rounded-sm text-sm font-semibold text-white transition hover:text-[#9fe8ff] ${focusRing} ${className}`}
    >
      {children}
      <ArrowUpRight
        size={15}
        className="transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
    </SmartLink>
  );
}

export function Eyebrow({ children, tone = 'cyan' }: { children: ReactNode; tone?: 'cyan' | 'violet' }) {
  return (
    <p
      className={`flex items-center gap-3 text-[11px] font-bold uppercase tracking-[.3em] ${
        tone === 'violet' ? 'text-[#c9a6ff]' : 'text-[#7ce7ff]'
      }`}
    >
      <span aria-hidden="true" className="h-px w-6 bg-current opacity-70" />
      {children}
    </p>
  );
}

export function PageHero({
  eyebrow,
  title,
  accent,
  gradient,
  description,
  children,
  breadcrumb,
  aside,
  compact = false,
  align = 'left',
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  gradient?: string;
  description: string;
  children?: ReactNode;
  breadcrumb?: { label: string; href?: string }[];
  aside?: ReactNode;
  compact?: boolean;
  align?: 'left' | 'center';
}) {
  const centered = align === 'center';
  const accentClass = gradient
    ? `bg-gradient-to-r ${gradient} bg-clip-text text-transparent`
    : 'text-[#9fe8ff]';
  return (
    <section
      className={`relative overflow-hidden border-b border-white/[.06] px-6 ${
        compact ? 'pb-14 pt-32 sm:pb-16 sm:pt-40' : 'pb-16 pt-32 sm:pb-24 sm:pt-44'
      }`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-70 [background-image:linear-gradient(to_right,rgba(255,255,255,.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,.04)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_88%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-48 right-[-12%] h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,rgba(37,87,255,.20)_0%,rgba(37,87,255,0)_68%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 left-[8%] h-[22rem] w-[22rem] rounded-full bg-[radial-gradient(circle,rgba(0,217,255,.10)_0%,rgba(0,217,255,0)_68%)]"
      />

      <div className="relative mx-auto max-w-6xl">
        {breadcrumb && (
          <nav
            aria-label="Breadcrumb"
            className={`flex flex-wrap items-center gap-2 text-xs font-medium text-gray-500 ${
              centered ? 'justify-center' : ''
            }`}
          >
            {breadcrumb.map((item, index) => (
              <span key={`${item.label}-${index}`} className="flex items-center gap-2">
                {index > 0 && (
                  <span aria-hidden="true" className="text-gray-700">
                    /
                  </span>
                )}
                {item.href ? (
                  <Link href={item.href} className={`rounded-sm transition hover:text-white ${focusRing}`}>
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

        <div
          className={`grid gap-10 lg:gap-16 ${
            aside && !centered ? 'lg:grid-cols-[minmax(0,1fr)_19rem] lg:items-end' : ''
          } ${breadcrumb ? 'mt-9 sm:mt-12' : ''}`}
        >
          <div className={centered ? 'mx-auto flex flex-col items-center text-center' : ''}>
            <p className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[.3em] text-[#7ce7ff]">
              <span aria-hidden="true" className="h-px w-7 bg-[#7ce7ff]/70" />
              {eyebrow}
            </p>
            <h1
              className={`mt-6 max-w-4xl font-black leading-[.95] tracking-[-.035em] text-white ${
                compact ? 'text-4xl sm:text-5xl lg:text-6xl' : 'text-[3rem] sm:text-6xl lg:text-[4.75rem]'
              }`}
            >
              {title}
              {accent && (
                <>
                  {' '}
                  <span className={`gf-serif text-[1.06em] font-normal leading-[.9] ${accentClass}`}>{accent}</span>
                </>
              )}
            </h1>
            <p className={`mt-7 max-w-2xl text-base font-light leading-relaxed text-slate-300/85 sm:text-lg ${centered ? 'mx-auto' : ''}`}>
              {description}
            </p>
            {children && (
              <div className={`mt-9 flex flex-wrap gap-3 ${centered ? 'justify-center' : ''}`}>{children}</div>
            )}
          </div>
          {aside && !centered && <div className="lg:pb-1">{aside}</div>}
        </div>
      </div>
    </section>
  );
}

export function HeroMeta({
  title,
  rows,
  links,
}: {
  title: string;
  rows: [string, string][];
  links?: { label: string; href: string }[];
}) {
  return (
    <div className="rounded-2xl border border-white/[.08] bg-white/[.03] p-5 sm:p-6">
      <p className="text-[10px] font-bold uppercase tracking-[.24em] text-gray-500">{title}</p>
      <dl className="mt-4 space-y-3">
        {rows.map(([label, value]) => (
          <div
            key={label}
            className="flex items-baseline justify-between gap-4 border-b border-white/[.06] pb-3 last:border-b-0 last:pb-0"
          >
            <dt className="shrink-0 text-xs text-gray-500">{label}</dt>
            <dd className="text-right text-xs font-semibold leading-snug text-gray-200">{value}</dd>
          </div>
        ))}
      </dl>
      {links && links.length > 0 && (
        <div className="mt-4 flex flex-wrap gap-x-4 gap-y-2 border-t border-white/[.06] pt-4">
          {links.map(link => (
            <Link
              key={link.href}
              href={link.href}
              className={`group inline-flex items-center gap-1.5 rounded-sm text-xs font-semibold text-[#9fe8ff] transition hover:text-white ${focusRing}`}
            >
              {link.label}
              <ArrowUpRight size={13} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

export function SectionIntro({
  eyebrow,
  title,
  accent,
  tone = 'cyan',
  children,
  className = '',
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  tone?: 'cyan' | 'violet';
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`max-w-3xl ${className}`}>
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <h2 className="mt-5 text-[2.15rem] font-extrabold leading-[1.02] tracking-[-.03em] text-white sm:text-5xl lg:text-[3.5rem]">
        {title}{' '}
        {accent && (
          <span className={`gf-serif text-[1.07em] font-normal leading-[.9] ${tone === 'violet' ? 'text-[#cfaeff]' : 'text-[#9fe8ff]'}`}>
            {accent}
          </span>
        )}
      </h2>
      {children && <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-400">{children}</p>}
    </div>
  );
}

export function CheckList({ items, accent = 'cyan' }: { items: string[]; accent?: AccentKey }) {
  const color = ACCENTS[accent].text;
  return (
    <ul className="space-y-3">
      {items.map(item => (
        <li key={item} className="flex gap-3 text-sm leading-relaxed text-slate-300 sm:text-base">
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
    <div className="divide-y divide-white/[.08] border-y border-white/[.08]">
      {faqs.map((faq, index) => {
        const expanded = open === index;
        const panelId = `${baseId}-panel-${index}`;
        return (
          <div key={faq.q}>
            <h3>
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={panelId}
                onClick={() => setOpen(expanded ? null : index)}
                className={`flex w-full items-center justify-between gap-5 rounded-sm py-5 text-left ${focusRing}`}
              >
                <span className="text-base font-semibold text-white sm:text-lg">{faq.q}</span>
                <Plus
                  size={19}
                  className={`shrink-0 transition-transform duration-300 ${
                    expanded ? 'rotate-45 text-[#7ce7ff]' : 'text-gray-500'
                  }`}
                />
              </button>
            </h3>
            <div
              id={panelId}
              hidden={!expanded}
              className="max-w-2xl pb-6 pr-8 text-sm leading-relaxed text-slate-400 sm:text-base"
            >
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
  secondaryLabel = 'Explore services',
  secondaryHref = `${BASE}/services`,
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  primaryLabel?: string;
  primaryHref?: string;
  secondaryLabel?: string | null;
  secondaryHref?: string;
}) {
  return (
    <section className="border-t border-white/[.06] bg-[#090e22]">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-20 sm:py-28 lg:grid-cols-[1.3fr_.7fr] lg:items-end">
        <div>
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="mt-5 max-w-3xl text-[2.35rem] font-extrabold leading-[1.0] tracking-[-.03em] text-white sm:text-5xl lg:text-[3.7rem]">
            {title}
          </h2>
          <p className="mt-5 max-w-xl leading-relaxed text-slate-400">{text}</p>
        </div>
        <div className="flex flex-col items-stretch gap-3 sm:flex-row sm:items-center lg:flex-col lg:items-end">
          <ButtonLink href={primaryHref} className="w-full sm:w-auto">
            {primaryLabel}
          </ButtonLink>
          {secondaryLabel && secondaryHref && (
            <ButtonLink href={secondaryHref} variant="secondary" className="w-full sm:w-auto">
              {secondaryLabel}
            </ButtonLink>
          )}
        </div>
      </div>
    </section>
  );
}

export function InsightCard({ insight, className = '' }: { insight: Insight; className?: string }) {
  return (
    <article
      className={`group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/[.08] bg-white/[.025] transition duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[.045] ${className}`}
    >
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={insight.cover}
          alt=""
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover opacity-85 transition duration-700 group-hover:scale-[1.03] group-hover:opacity-100"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0c1128]/85 via-[#0c1128]/10 to-transparent" />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <div className="flex flex-wrap items-center gap-2.5 text-[11px] font-semibold uppercase tracking-[.16em] text-gray-500">
          <span className="text-[#7ce7ff]">{insight.category}</span>
          <span aria-hidden="true" className="h-1 w-1 rounded-full bg-gray-600" />
          <span>{insight.readTime}</span>
        </div>
        <h3 className="mt-3.5 text-xl font-bold leading-snug tracking-tight text-white">
          <Link
            href={`${BASE}/insights/${insight.slug}`}
            className="rounded-sm outline-none after:absolute after:inset-0 focus-visible:underline"
          >
            {insight.title}
          </Link>
        </h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-400">{insight.excerpt}</p>
        <div className="mt-6 flex items-center justify-between border-t border-white/[.08] pt-4 text-sm font-semibold text-white">
          <span className="transition group-hover:text-[#9fe8ff]">Read the note</span>
          <ArrowUpRight
            size={17}
            className="text-[#7ce7ff] transition duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
          />
        </div>
      </div>
    </article>
  );
}

export { CONTACT_EMAIL };
