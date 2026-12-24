'use client';

import Link from 'next/link';
import type { ReactNode } from 'react';
import { BASE, getService, getWorkProject } from './content';
import Footer from './Footer';
import { getInsight } from './insights-content';
import Navbar from './Navbar';
import AgencyPage from './pages/AgencyPage';
import ApproachPage from './pages/ApproachPage';
import ContactPage from './pages/ContactPage';
import InsightDetail from './pages/InsightDetail';
import InsightsPage from './pages/InsightsPage';
import LegalPage from './pages/LegalPage';
import ServiceDetail from './pages/ServiceDetail';
import ServicesPage from './pages/ServicesPage';
import WorkDetail from './pages/WorkDetail';
import WorkPage from './pages/WorkPage';

function NotFoundView() {
  return (
    <section className="relative flex min-h-[70vh] flex-col items-center justify-center px-6 pb-24 pt-40 text-center">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-32 h-80 w-80 -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(176,38,255,.16)_0%,rgba(176,38,255,0)_68%)]" />
      <p className="relative text-xs font-bold uppercase tracking-[.35em] text-[#00f0ff]">404 / Off the map</p>
      <h1 className="relative mt-6 text-5xl font-black leading-none tracking-tighter text-white sm:text-7xl">
        This page is not <span className="bg-gradient-to-r from-blue-300 via-indigo-300 to-purple-400 bg-clip-text text-transparent">part of the plan.</span>
      </h1>
      <p className="relative mt-6 max-w-lg leading-relaxed text-gray-400">
        The page you were looking for may have moved, or the link might be incomplete. Let&apos;s get you back to something useful.
      </p>
      <div className="relative mt-9 flex flex-wrap justify-center gap-3">
        <Link href={BASE} className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-[#0c1128] transition hover:scale-[1.03]">
          Back to home
        </Link>
        <Link href={`${BASE}/services`} className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-bold text-white transition hover:border-[#00f0ff] hover:text-[#00f0ff]">
          Explore services
        </Link>
        <Link href={`${BASE}/work`} className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-bold text-white transition hover:border-[#00f0ff] hover:text-[#00f0ff]">
          View concept work
        </Link>
        <Link href={`${BASE}/insights`} className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-bold text-white transition hover:border-[#00f0ff] hover:text-[#00f0ff]">
          Read insights
        </Link>
      </div>
    </section>
  );
}

export default function GrowthForgeInnerPage({ page, detail }: { page: string; detail?: string }) {
  let content: ReactNode = null;

  switch (page) {
    case 'services': {
      if (detail) {
        const service = getService(detail);
        content = service ? <ServiceDetail service={service} /> : <NotFoundView />;
      } else {
        content = <ServicesPage />;
      }
      break;
    }
    case 'work': {
      if (detail) {
        const project = getWorkProject(detail);
        content = project ? <WorkDetail project={project} /> : <NotFoundView />;
      } else {
        content = <WorkPage />;
      }
      break;
    }
    case 'insights': {
      if (detail) {
        const insight = getInsight(detail);
        content = insight ? <InsightDetail insight={insight} /> : <NotFoundView />;
      } else {
        content = <InsightsPage />;
      }
      break;
    }
    case 'approach':
      content = <ApproachPage />;
      break;
    case 'agency':
      content = <AgencyPage />;
      break;
    case 'contact':
      content = <ContactPage />;
      break;
    case 'privacy':
    case 'terms':
      content = <LegalPage kind={page} />;
      break;
    default:
      content = null;
  }

  const found = content !== null;

  return (
    <div className="growthforge-page min-h-screen w-full overflow-x-clip bg-[#0c1128] text-white selection:bg-blue-500/30">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#0c1128]"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-content">{found ? content : <NotFoundView />}</main>
      <Footer showForm={page !== 'contact'} />
    </div>
  );
}
