'use client';

import { ArrowUpRight, Camera, Globe2, Hexagon } from 'lucide-react';
import Link from 'next/link';
import { FormEvent, useState } from 'react';

export function ContactForm() {
  const [state, setState] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState('sending');
    const form = new FormData(event.currentTarget);
    const name = String(form.get('name') || '').trim();
    const email = String(form.get('email') || '').trim();
    const brief = String(form.get('brief') || '').trim();

    try {
      const response = await fetch('/api/work', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          id: `growthforge-lead-${Date.now()}`,
          projectId: 'p1',
          prompt: `New GrowthForge website enquiry from ${name} (${email}): ${brief}`,
          status: 'Queued',
          progress: 0,
          currentStep: 'New website enquiry received; awaiting local worker triage',
          assignedAgentIds: [],
          output: 'Submitted from the GrowthForge local preview contact form.',
          filesChanged: [],
          workspacePath: 'projects/growthforge-marketing-agency',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        }),
      });
      if (!response.ok) throw new Error('Request failed');
      event.currentTarget.reset();
      setState('sent');
    } catch {
      setState('error');
    }
  }

  return (
    <form onSubmit={submit} className="space-y-3">
      <label className="sr-only" htmlFor="growthforge-name">Your name</label>
      <input id="growthforge-name" name="name" required className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm text-white outline-none placeholder:text-white/50 focus:border-[#00f0ff]" placeholder="Your name" />
      <label className="sr-only" htmlFor="growthforge-email">Work email</label>
      <input id="growthforge-email" name="email" required type="email" className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm text-white outline-none placeholder:text-white/50 focus:border-[#00f0ff]" placeholder="Work email" />
      <label className="sr-only" htmlFor="growthforge-brief">Project brief</label>
      <textarea id="growthforge-brief" name="brief" required rows={4} className="w-full rounded-xl border border-white/15 bg-white/10 px-4 py-3 text-sm text-white outline-none placeholder:text-white/50 focus:border-[#00f0ff]" placeholder="What are you trying to grow?" />
      <button disabled={state === 'sending'} className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#00f0ff] px-5 py-3 font-bold text-[#0c1128] transition hover:scale-[1.02] disabled:cursor-wait disabled:opacity-60">
        {state === 'sending' ? 'Sending brief…' : 'Send your brief'} <ArrowUpRight size={16} />
      </button>
      {state === 'sent' && <p role="status" className="text-sm text-[#8ff7ff]">Brief received. It is now in the local agency work queue.</p>}
      {state === 'error' && <p role="alert" className="text-sm text-rose-300">Could not add the brief. Please email hello@growthforge.agency instead.</p>}
    </form>
  );
}

export default function Footer({ showForm = true }: { showForm?: boolean }) {
  return (
    <footer id="contact" className="bg-[#080c1c] py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <div className="flex flex-wrap items-end justify-between gap-8 border-b border-white/10 pb-20">
          <div>
            <p className="text-xs font-bold uppercase tracking-[.3em] text-[#b026ff]">Have an idea?</p>
            <h2 className="mt-5 text-5xl font-black tracking-tighter text-white sm:text-8xl">Let&apos;s create<br /><span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">something epic.</span></h2>
          </div>
          <a href="mailto:hello@growthforge.agency" className="group flex items-center gap-2 rounded-full bg-white px-6 py-4 font-bold text-[#0c1128] shadow-[0_0_20px_rgba(255,255,255,.2)] transition hover:scale-105 active:scale-95">Email GrowthForge <ArrowUpRight size={18} className="transition group-hover:translate-x-1 group-hover:-translate-y-1" /></a>
        </div>
        <div className="grid gap-10 py-12 lg:grid-cols-[1fr_1fr_1fr_1.25fr]">
          <div>
            <Link href="/preview/growthforge-marketing-agency" className="text-xl font-black text-white">growth<span className="text-[#00f0ff]">forge</span><span className="text-[#b026ff]">.</span></Link>
            <p className="mt-4 max-w-xs text-sm font-light leading-relaxed text-gray-500">Strategy, design and growth for the next version of your business.</p>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-gray-500">Navigate</p>
            <div className="mt-4 space-y-3 text-sm text-gray-300"><Link className="block hover:text-white" href="/preview/growthforge-marketing-agency/services">Services</Link><Link className="block hover:text-white" href="/preview/growthforge-marketing-agency/work">Work</Link><Link className="block hover:text-white" href="/preview/growthforge-marketing-agency/agency">Agency</Link></div>
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-widest text-gray-500">Connect</p>
            <div className="mt-4 flex gap-3">
              <a aria-label="Instagram" href="mailto:hello@growthforge.agency" className="rounded-full border border-white/10 p-3 text-gray-300 hover:border-white/30 hover:text-white"><Camera size={17} /></a>
              <a aria-label="LinkedIn" href="mailto:hello@growthforge.agency" className="rounded-full border border-white/10 p-3 text-gray-300 hover:border-white/30 hover:text-white"><Globe2 size={17} /></a>
              <a aria-label="Twitter" href="mailto:hello@growthforge.agency" className="rounded-full border border-white/10 p-3 text-gray-300 hover:border-white/30 hover:text-white"><Hexagon size={17} /></a>
            </div>
            <a href="mailto:hello@growthforge.agency" className="mt-5 block text-sm text-gray-300 hover:text-[#00f0ff]">hello@growthforge.agency</a>
          </div>
          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-widest text-gray-500">Start a project</p>
            {showForm ? <ContactForm /> : <p className="text-sm leading-relaxed text-gray-500">Use the brief form above or email us directly at <a className="text-gray-300 hover:text-[#00f0ff]" href="mailto:hello@growthforge.agency">hello@growthforge.agency</a>.</p>}
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-3 border-t border-white/10 pt-6 text-xs text-gray-600"><span>© 2026 GrowthForge. Local preview.</span><div className="flex gap-5"><a href="#contact" className="hover:text-gray-300">Privacy Policy</a><a href="#contact" className="hover:text-gray-300">Terms of Service</a></div></div>
      </div>
    </footer>
  );
}
