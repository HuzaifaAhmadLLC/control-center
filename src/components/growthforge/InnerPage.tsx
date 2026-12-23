'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import About from './About';
import { ContactForm } from './Footer';
import Footer from './Footer';
import Navbar from './Navbar';
import Services from './Services';
import Work from './Work';

type InnerPageName = 'services' | 'work' | 'agency' | 'contact' | 'approach' | 'insights' | 'privacy' | 'terms';
const serviceDetails = [
  ['Brand strategy', 'Positioning, promise, voice and visual direction that make the right people pay attention.', 'Position / Message / Identity'],
  ['Web & digital', 'Conversion-first websites and digital products that feel distinctive, fast and effortless to use.', 'UX / UI / Development'],
  ['SEO & content', 'Useful ideas and search systems that build authority before the sales conversation begins.', 'Search / Editorial / Demand'],
  ['Paid growth', 'Clear offers, creative testing and channel systems designed around signal instead of vanity.', 'Media / Creative / Optimisation'],
  ['Social presence', 'A consistent, human presence that gives your audience a reason to remember and return.', 'Strategy / Content / Community'],
  ['Analytics & growth', 'A practical measurement layer that shows what is working and what the next move should be.', 'Tracking / Reporting / Iteration'],
];

function InnerHero({ eyebrow, title, accent, gradient, description }: { eyebrow: string; title: string; accent: string; gradient: string; description: string }) {
  return (
    <section className="relative overflow-hidden px-6 pb-20 pt-40 sm:pb-28 sm:pt-48">
      <div className="pointer-events-none absolute left-1/2 top-20 h-[28rem] w-[28rem] -translate-x-1/2 rounded-full bg-[#b026ff]/10 blur-[120px]" />
      <div className="pointer-events-none absolute left-1/2 top-28 h-80 w-80 -translate-x-1/2 rounded-full border border-[#00f0ff]/20 [transform:perspective(800px)_rotateX(62deg)_rotateZ(-18deg)]" />
      <div className="pointer-events-none absolute left-1/2 top-36 h-64 w-64 -translate-x-1/2 rounded-full border border-white/10 [transform:perspective(800px)_rotateX(62deg)_rotateZ(24deg)]" />
      <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8 }} className="relative mx-auto max-w-5xl text-center">
        <p className="text-xs font-bold uppercase tracking-[.35em] text-[#00f0ff]">{eyebrow}</p>
        <h1 className="mx-auto mt-6 max-w-4xl text-6xl font-black leading-[.98] tracking-tighter text-white sm:text-8xl">{title}<span className={`ml-3 bg-gradient-to-r ${gradient} bg-clip-text text-transparent`}>{accent}</span></h1>
        <p className="mx-auto mt-8 max-w-2xl text-lg font-light leading-relaxed text-gray-400">{description}</p>
      </motion.div>
    </section>
  );
}

function ServicesPage() {
  return (
    <>
      <InnerHero eyebrow="Capabilities / 001" title="Make every" accent="move forward." gradient="from-blue-400 to-purple-500" description="A connected system of strategy, design and growth capabilities built around the next measurable move for your business." />
      <Services />
      <section className="mx-auto max-w-6xl px-6 pb-24"><div className="mb-10 max-w-2xl"><p className="text-xs font-bold uppercase tracking-[.3em] text-[#00f0ff]">The full system</p><h2 className="mt-4 text-4xl font-black tracking-tighter text-white sm:text-6xl">Built to work together.</h2><p className="mt-4 leading-relaxed text-gray-500">Choose the capability you need now, then let the system compound as your business gets clearer.</p></div><div className="grid gap-4 md:grid-cols-2">{serviceDetails.map(([title, body, tags], index) => <article key={title} className="rounded-3xl border border-white/10 bg-white/[.04] p-7 transition hover:border-[#00f0ff]/40 hover:bg-white/[.07]"><div className="flex items-center justify-between"><span className="text-sm font-bold text-[#b026ff]">0{index + 1}</span><span className="text-[10px] font-bold uppercase tracking-widest text-gray-600">{tags}</span></div><h3 className="mt-12 text-2xl font-bold text-white">{title}</h3><p className="mt-3 max-w-md leading-relaxed text-gray-500">{body}</p></article>)}</div></section>
      <section className="mx-auto max-w-6xl px-6 pb-32"><div className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/10 to-transparent p-8 sm:p-12"><p className="text-xs font-bold uppercase tracking-[.3em] text-[#b026ff]">The difference</p><h2 className="mt-5 max-w-3xl text-4xl font-black tracking-tighter text-white sm:text-6xl">One sharp point of view. Every touchpoint working together.</h2><Link href="/preview/growthforge-marketing-agency/contact" className="mt-8 inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-[#0c1128] transition hover:scale-105">Talk to the team <ArrowUpRight size={16} /></Link></div></section>
    </>
  );
}

function WorkPage() {
  return (
    <>
      <InnerHero eyebrow="Selected work / 002" title="Ideas made" accent="real." gradient="from-purple-400 to-fuchsia-500" description="Digital experiences that turn ambitious ideas into something people can see, feel and choose." />
      <Work />
      <section className="mx-auto max-w-6xl px-6 pb-32"><div className="grid gap-4 md:grid-cols-3">{['Strategy that gives work a reason', 'Design that earns attention', 'Growth that compounds'].map((item, index) => <div key={item} className="rounded-3xl border border-white/10 bg-white/5 p-7"><span className="text-sm font-bold text-[#00f0ff]">0{index + 1}</span><h3 className="mt-12 text-xl font-bold text-white">{item}</h3><p className="mt-3 text-sm leading-relaxed text-gray-500">We build the next layer only when it makes the experience clearer, stronger or more useful.</p></div>)}</div></section>
    </>
  );
}

function AgencyPage() {
  return (
    <>
      <InnerHero eyebrow="The agency / 003" title="Think further." accent="Move forward." gradient="from-blue-300 to-cyan-400" description="An independent digital partner for teams who want to create work with a point of view and a measurable reason to exist." />
      <About />
      <section className="mx-auto max-w-6xl px-6 pb-32"><div className="grid gap-4 md:grid-cols-3">{[['01', 'Curiosity', 'We ask better questions before we reach for familiar answers.'], ['02', 'Craft', 'We sweat the detail because the details are where trust is built.'], ['03', 'Momentum', 'We make decisions, learn quickly and keep the work moving forward.']].map(([number, title, body]) => <article key={number} className="rounded-3xl border border-white/10 bg-white/5 p-8"><span className="text-sm font-bold text-[#b026ff]">{number}</span><h3 className="mt-12 text-2xl font-bold text-white">{title}</h3><p className="mt-3 leading-relaxed text-gray-500">{body}</p></article>)}</div></section>
    </>
  );
}

function ContactPage() {
  return (
    <>
      <InnerHero eyebrow="Start here / 004" title="Let&apos;s make" accent="something real." gradient="from-blue-400 to-purple-500" description="Tell us what you are building, where you are stuck or what you want to make impossible to ignore. The first conversation is on us." />
      <section className="mx-auto grid max-w-6xl gap-12 px-6 pb-32 lg:grid-cols-[.8fr_1.2fr]">
        <div><p className="text-xs font-bold uppercase tracking-[.3em] text-[#00f0ff]">Your next move</p><h2 className="mt-5 text-4xl font-black tracking-tighter text-white sm:text-6xl">Bring the ambition.<br /><span className="text-gray-500">We&apos;ll bring the forge.</span></h2><p className="mt-6 max-w-md leading-relaxed text-gray-400">Tell us what you&apos;re trying to change, launch or make clearer. We&apos;ll review the brief and come back with a useful next step—not a generic sales deck.</p><a className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-white hover:text-[#00f0ff]" href="mailto:hello@growthforge.agency">hello@growthforge.agency <ArrowUpRight size={16} /></a></div>
        <div className="rounded-3xl border border-white/10 bg-white/5 p-6 sm:p-10"><ContactForm /></div>
      </section>
    </>
  );
}

function ApproachPage() {
  return <><InnerHero eyebrow="How we work / 005" title="Less theatre." accent="More traction." gradient="from-cyan-300 to-blue-500" description="A clear, collaborative process that turns a business question into a sharper position, a better experience and a measurable next move." /><section className="mx-auto max-w-6xl px-6 pb-32"><div className="space-y-4">{[['01', 'Find the real problem', 'We start with context, customers and constraints—not a predetermined tactic.'], ['02', 'Choose the useful idea', 'We create a focused direction that gives the team something clear to build around.'], ['03', 'Make it tangible', 'We turn the direction into identity, experience, content and campaigns people can act on.'], ['04', 'Keep learning', 'We use evidence from the real world to improve the system after launch.']].map(([number, title, body]) => <div key={number} className="grid gap-4 rounded-3xl border border-white/10 bg-white/[.04] p-7 sm:grid-cols-[80px_1fr] sm:items-center"><span className="text-3xl font-black text-[#00f0ff]">{number}</span><div><h2 className="text-2xl font-bold text-white">{title}</h2><p className="mt-2 max-w-2xl leading-relaxed text-gray-500">{body}</p></div></div>)}</div></section></>;
}

function InsightsPage() {
  return <><InnerHero eyebrow="Point of view / 006" title="Useful thinking." accent="No filler." gradient="from-purple-300 to-fuchsia-500" description="Short, practical notes on positioning, digital experience and the decisions that help ambitious teams move with more confidence." /><section className="mx-auto max-w-6xl px-6 pb-32"><div className="grid gap-4 md:grid-cols-3">{[['Positioning', 'Your audience does not need more options. It needs a clearer reason to choose.'], ['Experience', 'The best interface is not the one with the most motion. It is the one that makes the next action obvious.'], ['Growth', 'A useful growth system makes learning visible, repeatable and connected to the business.']].map(([title, body], index) => <article key={title} className="rounded-3xl border border-white/10 bg-white/[.04] p-8"><span className="text-xs font-bold uppercase tracking-widest text-[#b026ff]">Note 0{index + 1}</span><h2 className="mt-12 text-2xl font-bold text-white">{title}</h2><p className="mt-4 leading-relaxed text-gray-500">{body}</p></article>)}</div></section></>;
}

function LegalPage({ title, body }: { title: string; body: string }) {
  return <><InnerHero eyebrow="GrowthForge / Legal" title={title} accent="& clarity." gradient="from-blue-300 to-purple-500" description={body} /><section className="mx-auto max-w-3xl px-6 pb-32 text-gray-400"><p>We are preparing the final legal copy for the approved GrowthForge operating model. Until publication, contact us at hello@growthforge.agency with any privacy or terms question.</p></section></>;
}

export default function GrowthForgeInnerPage({ page }: { page: string }) {
  const pageName = page as InnerPageName;
  const content = pageName === 'services' ? <ServicesPage /> : pageName === 'work' ? <WorkPage /> : pageName === 'agency' ? <AgencyPage /> : pageName === 'contact' ? <ContactPage /> : pageName === 'approach' ? <ApproachPage /> : pageName === 'insights' ? <InsightsPage /> : pageName === 'privacy' ? <LegalPage title="Privacy, handled" body="Your brief is used only to understand your project and respond to your enquiry." /> : pageName === 'terms' ? <LegalPage title="Clear terms" body="We work transparently, define the scope together and keep launch decisions behind explicit approval." /> : null;
  if (!content) return <main className="min-h-screen bg-[#0c1128] px-6 pt-40 text-center text-white"><h1 className="text-4xl font-black">Page not found</h1><Link className="mt-6 inline-block text-[#00f0ff]" href="/preview/growthforge-marketing-agency">Back to GrowthForge</Link></main>;
  return <div className="growthforge-page min-h-screen w-full overflow-x-hidden bg-[#0c1128] text-white selection:bg-blue-500/30"><a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#0c1128]">Skip to content</a><Navbar /><main id="main-content">{content}</main><Footer showForm={pageName !== 'contact'} /></div>;
}
