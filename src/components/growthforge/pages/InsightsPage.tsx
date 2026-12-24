'use client';

import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { BASE, services } from '../content';
import { insights } from '../insights-content';
import { ExploreGrid } from '../Related';
import { CtaBand, Eyebrow, InsightCard, PageHero, Reveal } from '../ui';

const topics = [
  { title: 'Positioning', text: 'How to become the obvious choice in a crowded market.', slug: 'brand-strategy' },
  { title: 'Experience', text: 'What makes a website feel clear, credible and effortless.', slug: 'web-digital' },
  { title: 'Growth', text: 'How to build demand systems that compound over time.', slug: 'paid-growth' },
];

export default function InsightsPage() {
  const featured = insights.find(insight => insight.featured) ?? insights[0];
  const rest = insights.filter(insight => insight.slug !== featured.slug);

  return (
    <>
      <PageHero
        eyebrow="Point of view / 005"
        title="Useful thinking."
        accent="No filler."
        gradient="from-purple-300 to-fuchsia-500"
        description="Practical notes on positioning, digital experience and the decisions that help ambitious teams move with more confidence."
        breadcrumb={[{ label: 'Home', href: BASE }, { label: 'Insights' }]}
      >
        <a href="#all-insights" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-[#0c1128] shadow-[0_0_24px_rgba(255,255,255,.18)] transition hover:scale-[1.03] active:scale-95">
          Read the notes
          <ArrowUpRight size={16} />
        </a>
        <Link href={`${BASE}/contact`} className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-bold text-white transition hover:border-[#00f0ff] hover:text-[#00f0ff]">
          Talk to us
        </Link>
      </PageHero>

      <section className="mx-auto max-w-6xl px-6 pb-20">
        <Reveal>
          <article className="group relative grid overflow-hidden rounded-[2rem] border border-white/10 bg-white/[.04] transition hover:border-white/25 lg:grid-cols-[1.05fr_.95fr]">
            <div className="relative order-2 min-h-[260px] overflow-hidden lg:order-1 lg:min-h-full">
              <img
                src={featured.cover}
                alt=""
                loading="lazy"
                decoding="async"
                className="absolute inset-0 h-full w-full object-cover opacity-80 transition duration-700 group-hover:scale-105 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0c1128] via-[#0c1128]/25 to-transparent lg:bg-gradient-to-r" />
              <span className="absolute left-6 top-6 rounded-full border border-white/15 bg-[#0c1128]/70 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-amber-200 backdrop-blur">Featured note</span>
            </div>
            <div className="order-1 flex flex-col p-7 sm:p-10 lg:order-2 lg:justify-center">
              <div className="flex flex-wrap items-center gap-3 text-[11px] font-semibold uppercase tracking-widest text-gray-500">
                <span className="text-[#00f0ff]">{featured.category}</span>
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-gray-600" />
                <span>{featured.date}</span>
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-gray-600" />
                <span>{featured.readTime}</span>
              </div>
              <h2 className="mt-5 text-3xl font-black leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-5xl">
                <Link href={`${BASE}/insights/${featured.slug}`} className="outline-none after:absolute after:inset-0 focus-visible:underline">
                  {featured.title}
                </Link>
              </h2>
              <p className="mt-5 text-base leading-relaxed text-gray-400">{featured.excerpt}</p>
              <div className="mt-8 flex items-center justify-between border-t border-white/10 pt-5 text-sm font-bold text-white">
                <span className="transition group-hover:text-[#00f0ff]">Read the full note</span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-[#00f0ff]/10">
                  <ArrowUpRight size={18} className="text-[#00f0ff] transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
            </div>
          </article>
        </Reveal>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-24">
        <div className="grid gap-4 border-y border-white/5 py-8 sm:grid-cols-3">
          {topics.map(topic => {
            const service = services.find(item => item.slug === topic.slug);
            return (
              <Link
                key={topic.title}
                href={`${BASE}/services/${topic.slug}`}
                className="group flex gap-4 rounded-2xl p-2 outline-none transition hover:bg-white/[.03] focus-visible:ring-2 focus-visible:ring-[#7ce7ff]/60"
              >
                <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#b026ff]" />
                <div>
                  <h3 className="flex items-center gap-1.5 text-sm font-bold uppercase tracking-[.2em] text-white">
                    {topic.title}
                    <ArrowUpRight size={13} className="text-gray-600 transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-[#7ce7ff]" />
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-gray-400">{topic.text}</p>
                  {service && (
                    <p className="mt-2.5 text-xs font-semibold text-[#9fe8ff]">Related service: {service.title}</p>
                  )}
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section id="all-insights" className="mx-auto max-w-6xl scroll-mt-28 px-6 pb-24 sm:pb-28">
        <div className="max-w-2xl">
          <Eyebrow>All notes</Eyebrow>
          <h2 className="mt-5 text-4xl font-black leading-[1.05] tracking-tighter text-white sm:text-5xl">
            Read something <span className="bg-gradient-to-r from-blue-300 via-indigo-300 to-purple-400 bg-clip-text text-transparent">useful.</span>
          </h2>
          <p className="mt-5 leading-relaxed text-gray-400">
            Written by the people doing the work. No gated PDFs, no trend chasing, no ten-step hacks that fall apart on contact with a real business.
          </p>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((insight, index) => (
            <Reveal key={insight.slug} delay={index * 0.06} className="h-full">
              <InsightCard insight={insight} />
            </Reveal>
          ))}
        </div>
      </section>

      <ExploreGrid
        eyebrow="Keep exploring"
        title="From reading"
        accent="to the rest of the site."
        items={[
          {
            label: 'Services',
            title: 'Six connected disciplines',
            text: 'Strategy, design, web and growth capabilities scoped around the decision in front of you.',
            href: `${BASE}/services`,
            cta: 'Explore services',
            accent: 'cyan',
          },
          {
            label: 'Work',
            title: 'Concepts in practice',
            text: 'Illustrative directions that show how the thinking in these notes comes to life.',
            href: `${BASE}/work`,
            cta: 'View concept work',
            accent: 'violet',
          },
          {
            label: 'Approach',
            title: 'How we run engagements',
            text: 'The four-phase method and working rhythm behind every project we take on.',
            href: `${BASE}/approach`,
            cta: 'Explore our approach',
            accent: 'blue',
          },
          {
            label: 'Agency',
            title: 'Who you will work with',
            text: 'Meet the senior team, the values that keep us honest and how we decide what to take on.',
            href: `${BASE}/agency`,
            cta: 'Meet the agency',
            accent: 'emerald',
          },
        ]}
      />

      <section className="border-y border-white/5 bg-white/[.02] py-20">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="max-w-2xl">
            <Eyebrow tone="violet">Have a question we have not written about?</Eyebrow>
            <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-white sm:text-4xl">Ask us directly. We like a good marketing question.</h2>
          </div>
          <Link href={`${BASE}/contact`} className="group inline-flex shrink-0 items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-bold text-white transition hover:border-[#00f0ff] hover:text-[#00f0ff]">
            Send it our way
            <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>
      </section>

      <CtaBand
        eyebrow="From reading to doing"
        title="Want to apply this thinking to your business?"
        text="Tell us where you are today and what needs to change. We will help you turn the idea into a practical next step."
      />
    </>
  );
}
