'use client';

import About from './About';
import Clients from './Clients';
import Footer from './Footer';
import Hero from './Hero';
import InsightsPreview from './InsightsPreview';
import Navbar from './Navbar';
import Process from './Process';
import Services from './Services';
import Work from './Work';

export default function GrowthForgeApp() {
  return (
    <div className="growthforge-page min-h-screen w-full overflow-x-clip bg-[#0c1128] text-white selection:bg-blue-500/30">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-white focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-[#0c1128]"
      >
        Skip to content
      </a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <Clients />
        <Services />
        <Work />
        <Process />
        <About />
        <InsightsPreview />
      </main>
      <Footer />
    </div>
  );
}
