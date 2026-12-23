'use client';

import About from './About';
import Clients from './Clients';
import Footer from './Footer';
import Hero from './Hero';
import Navbar from './Navbar';
import Process from './Process';
import Services from './Services';
import Work from './Work';

export default function GrowthForgeApp() {
  return <div className="growthforge-page min-h-screen w-full overflow-x-hidden bg-[#0c1128] text-white selection:bg-blue-500/30"><Navbar /><main><Hero /><Clients /><Services /><Work /><Process /><About /></main><Footer /></div>;
}
