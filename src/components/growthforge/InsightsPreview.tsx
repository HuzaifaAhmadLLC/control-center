'use client';

import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { BASE } from './content';
import { insights } from './insights-content';
import { InsightCard, Reveal, SectionIntro } from './ui';

export default function InsightsPreview() {
  const featured = insights.find(insight => insight.featured) ?? insights[0];
  const rest = insights.filter(insight => insight.slug !== featured.slug).slice(0, 2);
  const shown = [featured, ...rest];

  return (
    <section id="insights" className="gf-defer scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionIntro eyebrow="Insights" title="Thinking we use" accent="every day.">
            Practical notes on positioning, digital experience and growth from the people doing the work. No gated PDFs,
            no trend chasing.
          </SectionIntro>
          <Link
            href={`${BASE}/insights`}
            className="group hidden items-center gap-2 rounded-sm text-sm font-semibold text-slate-300 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#7ce7ff]/60 sm:inline-flex"
          >
            Read all insights
            <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((insight, index) => (
            <Reveal key={insight.slug} delay={index * 0.07} className="h-full">
              <InsightCard insight={insight} />
            </Reveal>
          ))}
        </div>

        <Link
          href={`${BASE}/insights`}
          className="group mt-8 inline-flex items-center gap-2 text-sm font-semibold text-slate-300 transition hover:text-white sm:hidden"
        >
          Read all insights
          <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
        </Link>
      </div>
    </section>
  );
}
