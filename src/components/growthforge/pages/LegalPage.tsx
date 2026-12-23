'use client';

import { Mail } from 'lucide-react';
import { BASE, CONTACT_EMAIL, legalPages } from '../content';
import { PageHero, Reveal } from '../ui';

export default function LegalPage({ kind }: { kind: 'privacy' | 'terms' }) {
  const page = legalPages[kind];

  return (
    <>
      <PageHero
        compact
        align="left"
        eyebrow={page.eyebrow}
        title={page.title}
        accent={page.accent}
        description={page.description}
        breadcrumb={[{ label: 'Home', href: BASE }, { label: kind === 'privacy' ? 'Privacy Policy' : 'Terms of Service' }]}
      />

      <section className="mx-auto max-w-6xl px-6 pb-24 sm:pb-32">
        <div className="grid gap-10 lg:grid-cols-[15rem_1fr] lg:gap-16">
          <aside className="lg:sticky lg:top-32 lg:self-start">
            <p className="rounded-2xl border border-white/10 bg-white/[.04] px-4 py-3 text-xs font-semibold uppercase tracking-widest text-gray-400">{page.updated}</p>
            <nav aria-label="On this page" className="mt-6 hidden lg:block">
              <p className="text-[10px] font-bold uppercase tracking-[.22em] text-gray-500">On this page</p>
              <ul className="mt-4 space-y-2.5 border-l border-white/10 pl-4">
                {page.sections.map((section, index) => (
                  <li key={section.heading}>
                    <a href={`#section-${index + 1}`} className="text-sm leading-snug text-gray-400 transition hover:text-white">
                      <span className="mr-2 text-[10px] font-bold text-gray-600">{String(index + 1).padStart(2, '0')}</span>
                      {section.heading}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>

          <div className="min-w-0 rounded-[2rem] border border-white/10 bg-white/[.03] p-7 sm:p-10">
            {page.sections.map((section, index) => (
              <Reveal key={section.heading}>
                <section id={`section-${index + 1}`} className="scroll-mt-28 border-b border-white/10 pb-8 pt-8 first:pt-0 last:border-b-0 last:pb-0">
                  <div className="flex items-baseline gap-4">
                    <span className="text-xs font-black text-[#00f0ff]">{String(index + 1).padStart(2, '0')}</span>
                    <h2 className="text-2xl font-black tracking-tight text-white sm:text-[1.7rem]">{section.heading}</h2>
                  </div>
                  {section.paragraphs.map(paragraph => (
                    <p key={paragraph} className="mt-4 text-base leading-[1.8] text-gray-300">
                      {paragraph}
                    </p>
                  ))}
                  {section.list && (
                    <ul className="mt-5 space-y-3">
                      {section.list.map(item => (
                        <li key={item} className="flex gap-3 text-base leading-relaxed text-gray-300">
                          <span aria-hidden="true" className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#b026ff]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              </Reveal>
            ))}

            <div className="mt-10 flex flex-col gap-4 rounded-2xl border border-white/10 bg-[#0c1128]/70 p-6 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#00f0ff]/10">
                  <Mail size={17} className="text-[#00f0ff]" />
                </span>
                <div>
                  <h2 className="text-base font-bold text-white">Questions about this {kind === 'privacy' ? 'policy' : 'page'}?</h2>
                  <p className="mt-1 text-sm text-gray-400">Email us and we will explain anything that is unclear.</p>
                </div>
              </div>
              <a href={`mailto:${CONTACT_EMAIL}`} className="inline-flex shrink-0 items-center justify-center rounded-full bg-white px-5 py-2.5 text-sm font-bold text-[#0c1128] transition hover:scale-[1.03]">
                {CONTACT_EMAIL}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
