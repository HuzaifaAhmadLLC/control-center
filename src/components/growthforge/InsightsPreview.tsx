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
    <section id="insights" className="py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionIntro eyebrow="Insights" title="Useful thinking." accent="No filler.">
            Practical notes on positioning, digital experience and growth from the people doing the work. No gated PDFs, no trend chasing.
          </SectionIntro>
          <Link
            href={`${BASE}/insights`}
            className="group inline-flex items-center gap-2 rounded-full border border-white/15 px-5 py-2.5 text-sm font-bold text-gray-200 transition hover:border-[#00f0ff] hover:text-[#00f0ff]"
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
      </div>
    </section>
  );
}
