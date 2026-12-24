'use client';

import { ArrowUpRight, Loader2 } from 'lucide-react';
import Link from 'next/link';
import { useState, type FormEvent } from 'react';
import { BASE, CONTACT_EMAIL, services, workProjects } from './content';
import { insights } from './insights-content';

const PROJECT_TYPES = [
  'Brand Strategy',
  'Web & Digital Experience',
  'SEO & Content',
  'Paid Growth',
  'Social & Brand Presence',
  'Analytics & Growth Planning',
  'Not sure yet — help me figure it out',
];

const BUDGETS = ['Under $5k', '$5k – $15k', '$15k – $40k', '$40k+', 'Not sure yet'];

const fieldClass =
  'w-full rounded-xl border border-white/15 bg-white/[.07] px-4 py-3 text-sm text-white outline-none transition placeholder:text-white/40 focus:border-[#00f0ff] focus:bg-white/[.1] focus:ring-2 focus:ring-[#00f0ff]/20';

const labelClass = 'mb-1.5 block text-xs font-semibold uppercase tracking-wider text-gray-400';

export function ContactForm({ variant = 'compact' }: { variant?: 'compact' | 'full' }) {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const full = variant === 'full';
  const prefix = full ? 'gf-full' : 'gf-compact';

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formEl = event.currentTarget;
    const data = new FormData(formEl);
    const name = String(data.get('name') || '').trim();
    const email = String(data.get('email') || '').trim();
    const company = String(data.get('company') || '').trim();
    const projectType = String(data.get('projectType') || '').trim();
    const budget = String(data.get('budget') || '').trim();
    const brief = String(data.get('brief') || '').trim();
    if (!name || !email || !brief) {
      setState('error');
      return;
    }

    setState('sending');
    try {
      const now = new Date().toISOString();
      const response = await fetch('/api/work', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: `growthforge-lead-${Date.now()}`,
          projectId: 'p1',
          type: 'growthforge-enquiry',
          prompt: `New GrowthForge website enquiry from ${name} (${email})${company ? ` at ${company}` : ''}${projectType ? ` — ${projectType}` : ''}${budget ? ` · Budget: ${budget}` : ''}: ${brief}`,
          enquiry: { name, email, company, projectType, budget, brief },
          status: 'Queued',
          progress: 0,
          currentStep: 'New website enquiry received; awaiting triage',
          assignedAgentIds: [],
          output: 'Submitted from the GrowthForge contact form.',
          filesChanged: [],
          workspacePath: 'projects/growthforge-marketing-agency',
          createdAt: now,
          updatedAt: now,
        }),
      });
      if (!response.ok) throw new Error('Request failed');
      formEl.reset();
      setState('sent');
    } catch {
      setState('error');
    }
  }

  return (
    <form onSubmit={submit} noValidate={false} className={full ? 'space-y-5' : 'space-y-3'}>
      <div className={full ? 'grid gap-5 sm:grid-cols-2' : 'space-y-3'}>
        <div>
          <label htmlFor={`${prefix}-name`} className={full ? labelClass : 'sr-only'}>
            Your name
          </label>
          <input id={`${prefix}-name`} name="name" required autoComplete="name" className={fieldClass} placeholder="Your name" />
        </div>
        <div>
          <label htmlFor={`${prefix}-email`} className={full ? labelClass : 'sr-only'}>
            Work email
          </label>
          <input id={`${prefix}-email`} name="email" type="email" required autoComplete="email" className={fieldClass} placeholder="you@company.com" />
        </div>
      </div>

      {full && (
        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor={`${prefix}-company`} className={labelClass}>
              Company <span className="normal-case tracking-normal text-gray-500">(optional)</span>
            </label>
            <input id={`${prefix}-company`} name="company" autoComplete="organization" className={fieldClass} placeholder="Company or brand name" />
          </div>
          <div>
            <label htmlFor={`${prefix}-type`} className={labelClass}>
              What do you need help with?
            </label>
            <select id={`${prefix}-type`} name="projectType" defaultValue="" className={`${fieldClass} appearance-none bg-[#111a3f]`}>
              <option value="" disabled>
                Choose a service
              </option>
              {PROJECT_TYPES.map(item => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}

      {full && (
        <div>
          <label htmlFor={`${prefix}-budget`} className={labelClass}>
            Indicative budget
          </label>
          <div className="flex flex-wrap gap-2">
            {BUDGETS.map(budget => (
              <label key={budget} className="cursor-pointer">
                <input type="radio" name="budget" value={budget} className="peer sr-only" />
                <span className="inline-flex rounded-full border border-white/15 bg-white/[.04] px-4 py-2 text-xs font-semibold text-gray-300 transition hover:border-white/30 hover:text-white peer-checked:border-[#00f0ff] peer-checked:bg-[#00f0ff]/10 peer-checked:text-[#00f0ff] peer-focus-visible:ring-2 peer-focus-visible:ring-[#00f0ff]/50">
                  {budget}
                </span>
              </label>
            ))}
          </div>
        </div>
      )}

      <div>
        <label htmlFor={`${prefix}-brief`} className={full ? labelClass : 'sr-only'}>
          Project brief
        </label>
        <textarea
          id={`${prefix}-brief`}
          name="brief"
          required
          rows={full ? 6 : 4}
          className={`${fieldClass} resize-y`}
          placeholder={full ? 'What are you trying to build, launch or change? Share any deadlines, context or links that would help us understand.' : 'What are you trying to grow?'}
        />
      </div>

      <button
        type="submit"
        disabled={state === 'sending'}
        className={`flex w-full items-center justify-center gap-2 rounded-xl bg-[#00f0ff] font-bold text-[#0c1128] transition hover:bg-[#7ff8ff] hover:shadow-[0_0_30px_rgba(0,240,255,.25)] active:scale-[.99] disabled:cursor-wait disabled:opacity-60 ${full ? 'px-6 py-4 text-base' : 'px-5 py-3 text-sm'}`}
      >
        {state === 'sending' ? (
          <>
            <Loader2 size={17} className="animate-spin" />
            Sending your brief…
          </>
        ) : (
          <>
            Send your brief
            <ArrowUpRight size={17} />
          </>
        )}
      </button>

      {full && state !== 'sent' && (
        <p className="text-xs leading-relaxed text-gray-500">
          By sending this brief you agree that we may use your details to respond to your enquiry. We never sell your information.
        </p>
      )}
      {state === 'sent' && (
        <p role="status" className="flex items-start gap-2 rounded-xl border border-[#00f0ff]/25 bg-[#00f0ff]/[.07] px-4 py-3 text-sm leading-relaxed text-[#b9fbff]">
          <span aria-hidden="true" className="mt-0.5">✓</span>
          <span>Brief received. We will review it and follow up with a useful next step.</span>
        </p>
      )}
      {state === 'error' && (
        <p role="alert" className="rounded-xl border border-rose-400/25 bg-rose-400/[.08] px-4 py-3 text-sm leading-relaxed text-rose-200">
          Something went wrong sending your brief. Please try again or email{' '}
          <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold underline underline-offset-2">
            {CONTACT_EMAIL}
          </a>
          .
        </p>
      )}
    </form>
  );
}

const companyLinks = [
  { label: 'Work', href: `${BASE}/work` },
  { label: 'Approach', href: `${BASE}/approach` },
  { label: 'Agency', href: `${BASE}/agency` },
  { label: 'Insights', href: `${BASE}/insights` },
  { label: 'Contact', href: `${BASE}/contact` },
];

export default function Footer({ showForm = true }: { showForm?: boolean }) {
  return (
    <footer id="contact" className="relative overflow-hidden border-t border-white/5 bg-[#080c1c] pb-10 pt-24 sm:pt-32">
      <div aria-hidden="true" className="pointer-events-none absolute -left-32 top-10 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(176,38,255,.12)_0%,rgba(176,38,255,0)_68%)]" />
      <div aria-hidden="true" className="pointer-events-none absolute -right-24 bottom-0 h-96 w-96 rounded-full bg-[radial-gradient(circle,rgba(0,240,255,.09)_0%,rgba(0,240,255,0)_68%)]" />

      <div className="relative mx-auto max-w-6xl px-6">
        {showForm && (
          <div className="flex flex-wrap items-end justify-between gap-8 border-b border-white/10 pb-16 sm:pb-20">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[.3em] text-[#b026ff]">Have an idea?</p>
              <h2 className="mt-5 text-5xl font-black leading-[.95] tracking-tighter text-white sm:text-7xl lg:text-8xl">
                Let&apos;s create
                <br />
                <span className="bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500 bg-clip-text text-transparent">something real.</span>
              </h2>
              <p className="mt-6 max-w-xl text-base leading-relaxed text-gray-400">
                Bring us the ambition, the problem or the half-formed idea. We will reply with a clear point of view and a practical next step.
              </p>
            </div>
            <Link
              href={`${BASE}/contact`}
              className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-4 font-bold text-[#0c1128] shadow-[0_0_24px_rgba(255,255,255,.18)] transition hover:scale-105 active:scale-95"
            >
              Start a project
              <ArrowUpRight size={18} className="transition group-hover:-translate-y-1 group-hover:translate-x-1" />
            </Link>
          </div>
        )}

        <div className="grid gap-10 border-b border-white/10 py-14 lg:grid-cols-[1.15fr_.8fr_.65fr_1.25fr]">
          <div>
            <Link href={BASE} className="text-xl font-black tracking-tighter text-white">
              growth<span className="text-[#00f0ff]">forge</span>
              <span className="text-[#b026ff]">.</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm font-light leading-relaxed text-gray-400">
              A strategy-led digital agency helping ambitious teams sharpen their story, elevate their digital presence and grow what comes next.
            </p>
            <a href={`mailto:${CONTACT_EMAIL}`} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-gray-200 transition hover:text-[#00f0ff]">
              {CONTACT_EMAIL}
              <ArrowUpRight size={15} />
            </a>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-gray-500">Services</p>
            <ul className="mt-4 space-y-2.5">
              {services.map(service => (
                <li key={service.slug}>
                  <Link href={`${BASE}/services/${service.slug}`} prefetch={false} className="text-sm text-gray-400 transition hover:text-white">
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-gray-500">Company</p>
            <ul className="mt-4 space-y-2.5">
              {companyLinks.map(link => (
                <li key={link.href}>
                  <Link href={link.href} prefetch={false} className="text-sm text-gray-400 transition hover:text-white">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-widest text-gray-500">{showForm ? 'Start a project' : 'Get in touch'}</p>
            {showForm ? (
              <ContactForm />
            ) : (
              <div className="rounded-2xl border border-white/10 bg-white/[.04] p-5">
                <p className="text-sm leading-relaxed text-gray-400">
                  Have a project in mind? Send a short brief through the form on this page or email us directly and we will reply with a useful next step.
                </p>
                <Link href={`${BASE}/contact`} className="group mt-4 inline-flex items-center gap-2 text-sm font-bold text-white transition hover:text-[#00f0ff]">
                  Go to the brief form
                  <ArrowUpRight size={15} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </Link>
              </div>
            )}
          </div>
        </div>

        <div className="grid gap-8 border-b border-white/10 py-10 lg:grid-cols-[.75fr_1.25fr]">
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-gray-500">Concept work</p>
            <ul className="mt-4 flex flex-wrap gap-x-5 gap-y-2.5">
              {workProjects.map(project => (
                <li key={project.slug}>
                  <Link href={`${BASE}/work/${project.slug}`} prefetch={false} className="text-sm text-gray-400 transition hover:text-white">
                    {project.name}
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href={`${BASE}/work`}
              prefetch={false}
              className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#9fe8ff] transition hover:text-white"
            >
              All concept work
              <ArrowUpRight size={13} />
            </Link>
            <p className="mt-3 max-w-xs text-xs leading-relaxed text-gray-600">
              Every concept is an illustrative exploration, not a client engagement.
            </p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-gray-500">Latest insights</p>
            <ul className="mt-4 grid gap-x-6 gap-y-2.5 sm:grid-cols-2">
              {insights.map(insight => (
                <li key={insight.slug}>
                  <Link href={`${BASE}/insights/${insight.slug}`} prefetch={false} className="text-sm leading-snug text-gray-400 transition hover:text-white">
                    {insight.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-6 text-xs text-gray-500">
          <span>© 2026 GrowthForge. Strategy, design and growth.</span>
          <div className="flex flex-wrap items-center gap-5">
            <span className="hidden text-gray-600 sm:inline">Concept work on this site is illustrative.</span>
            <Link href={`${BASE}/privacy`} className="transition hover:text-gray-200">
              Privacy Policy
            </Link>
            <Link href={`${BASE}/terms`} className="transition hover:text-gray-200">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
