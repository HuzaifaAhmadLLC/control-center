import { ArrowUpRight } from 'lucide-react';
import Link from 'next/link';
import { BASE } from '@/components/growthforge/content';
import Footer from '@/components/growthforge/Footer';
import Navbar from '@/components/growthforge/Navbar';

export default function PreviewNotFound() {
  return (
    <div className="growthforge-page min-h-screen w-full overflow-x-clip bg-[#0c1128] text-white selection:bg-blue-500/30">
      <Navbar />
      <main id="main-content" className="relative flex min-h-[78vh] flex-col items-center justify-center px-6 pb-24 pt-40 text-center">
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-20 h-[30rem] w-[30rem] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(176,38,255,.14)_0%,rgba(176,38,255,0)_68%)]" />
        <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-40 h-72 w-72 -translate-x-1/2 rounded-full border border-[#00f0ff]/20 [transform:translateX(-50%)_perspective(800px)_rotateX(62deg)_rotateZ(-18deg)]" />
        <p className="relative text-xs font-bold uppercase tracking-[.35em] text-[#00f0ff]">404 / Off the map</p>
        <h1 className="relative mt-6 max-w-4xl text-5xl font-black leading-[.98] tracking-tighter text-white sm:text-7xl">
          This page is not{' '}
          <span className="bg-gradient-to-r from-blue-300 via-indigo-300 to-purple-400 bg-clip-text text-transparent">part of the plan.</span>
        </h1>
        <p className="relative mt-6 max-w-lg text-base leading-relaxed text-gray-400 sm:text-lg">
          The page you were looking for may have moved, or the link might be incomplete. Let&apos;s get you back to something useful.
        </p>
        <div className="relative mt-9 flex flex-wrap justify-center gap-3">
          <Link
            href={BASE}
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-[#0c1128] shadow-[0_0_24px_rgba(255,255,255,.18)] transition hover:scale-[1.03] active:scale-95"
          >
            Back to home
            <ArrowUpRight size={16} />
          </Link>
          <Link
            href={`${BASE}/services`}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-bold text-white transition hover:border-[#00f0ff] hover:text-[#00f0ff]"
          >
            Explore services
          </Link>
          <Link
            href={`${BASE}/work`}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-bold text-white transition hover:border-[#00f0ff] hover:text-[#00f0ff]"
          >
            View concept work
          </Link>
          <Link
            href={`${BASE}/insights`}
            className="inline-flex items-center gap-2 rounded-full border border-white/25 px-6 py-3.5 text-sm font-bold text-white transition hover:border-[#00f0ff] hover:text-[#00f0ff]"
          >
            Read insights
          </Link>
        </div>
        <nav aria-label="Helpful links" className="relative mt-10 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm text-gray-500">
          <Link href={`${BASE}/approach`} className="transition hover:text-white">
            Approach
          </Link>
          <Link href={`${BASE}/agency`} className="transition hover:text-white">
            Agency
          </Link>
          <Link href={`${BASE}/contact`} className="transition hover:text-white">
            Contact
          </Link>
        </nav>
      </main>
      <Footer showForm={false} />
    </div>
  );
}
