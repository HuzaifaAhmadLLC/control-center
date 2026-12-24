'use client';

import { ArrowUpRight, MousePointer2 } from 'lucide-react';
import Link from 'next/link';
import { useCallback, useEffect, useRef, type PointerEvent as ReactPointerEvent } from 'react';
import { BASE } from './content';

const CITY_WIDTHS = [960, 1440, 1920, 2560];
const CITY_AVIF = CITY_WIDTHS.map(w => `/growthforge/hero-city-${w}.avif ${w}w`).join(', ');
const CITY_WEBP = CITY_WIDTHS.map(w => `/growthforge/hero-city-${w}.webp ${w}w`).join(', ');
const OUTLINE_AVIF = '/growthforge/hero-outline-1280.avif 1280w, /growthforge/hero-outline-1920.avif 1920w';
const OUTLINE_WEBP = '/growthforge/hero-outline-1280.webp 1280w, /growthforge/hero-outline-1920.webp 1920w';

/** Piecewise-linear interpolation between keyframes. */
function mix(value: number, input: number[], output: number[]) {
  if (value <= input[0]) return output[0];
  const last = input.length - 1;
  if (value >= input[last]) return output[last];
  for (let i = 0; i < last; i += 1) {
    if (value <= input[i + 1]) {
      const t = (value - input[i]) / (input[i + 1] - input[i]);
      return output[i] + (output[i + 1] - output[i]) * t;
    }
  }
  return output[last];
}

const CHIPS = [
  { label: 'Strategy', position: 'left-[6%] top-[26%]', dot: 'bg-[#00f0ff]', depth: 44, delay: '0s', duration: '6.6s' },
  { label: 'Design', position: 'right-[7%] top-[31%]', dot: 'bg-[#b026ff]', depth: 56, delay: '1.1s', duration: '7.4s' },
  { label: 'Web', position: 'left-[11%] top-[60%]', dot: 'bg-blue-300', depth: 64, delay: '0.5s', duration: '6.9s' },
  { label: 'Growth', position: 'right-[9%] top-[59%]', dot: 'bg-emerald-300', depth: 48, delay: '1.7s', duration: '7.8s' },
  { label: 'Motion', position: 'left-[21%] top-[17%]', dot: 'bg-fuchsia-300', depth: 30, delay: '2.3s', duration: '8.2s' },
  { label: 'SEO', position: 'right-[21%] top-[16%]', dot: 'bg-amber-300', depth: 34, delay: '0.8s', duration: '7.2s' },
];

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const cityRef = useRef<HTMLDivElement>(null);
  const cityParallaxRef = useRef<HTMLDivElement>(null);
  const outlineRef = useRef<HTMLDivElement>(null);
  const outlineParallaxRef = useRef<HTMLPictureElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const orbRef = useRef<HTMLDivElement>(null);
  const cubeRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const chipRefs = useRef<(HTMLDivElement | null)[]>([]);
  const behindRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const chapterRef = useRef<HTMLDivElement>(null);

  // Mutable animation state kept outside React so scrolling never re-renders.
  const anim = useRef({ reduce: false, scale: 1, tx: 0, ty: 0, x: 0, y: 0, raf: 0 });

  const renderScene = useCallback(() => {
    const { scale, x, y } = anim.current;
    if (sceneRef.current) {
      sceneRef.current.style.transform = `perspective(1400px) scale(${scale}) rotateX(${y * -4}deg) rotateY(${x * 6}deg)`;
    }
  }, []);

  const applyPointer = useCallback(() => {
    const { x, y } = anim.current;
    renderScene();
    if (cityParallaxRef.current) {
      cityParallaxRef.current.style.transform = `translate3d(${x * -22}px, ${y * -10}px, 0)`;
    }
    if (outlineParallaxRef.current) {
      outlineParallaxRef.current.style.transform = `translate3d(${x * 30}px, ${y * 12}px, 0)`;
    }
    if (orbRef.current) orbRef.current.style.transform = `translate3d(${x * 70}px, ${y * 42}px, 70px)`;
    if (cubeRef.current) cubeRef.current.style.transform = `translate3d(${x * 90}px, ${y * 52}px, 55px)`;
    if (ringRef.current) ringRef.current.style.transform = `translate3d(${x * 60}px, ${y * 36}px, 46px)`;
    for (let i = 0; i < CHIPS.length; i += 1) {
      const el = chipRefs.current[i];
      if (el) {
        const depth = CHIPS[i].depth;
        el.style.transform = `translate3d(${x * depth}px, ${y * depth * 0.55}px, ${depth}px)`;
      }
    }
  }, [renderScene]);

  const startPointerLoop = useCallback(() => {
    const state = anim.current;
    if (state.raf) return;
    const tick = () => {
      const s = anim.current;
      s.x += (s.tx - s.x) * 0.09;
      s.y += (s.ty - s.y) * 0.09;
      const done = Math.abs(s.tx - s.x) < 0.001 && Math.abs(s.ty - s.y) < 0.001;
      if (done) {
        s.x = s.tx;
        s.y = s.ty;
      }
      applyPointer();
      s.raf = done ? 0 : requestAnimationFrame(tick);
    };
    state.raf = requestAnimationFrame(tick);
  }, [applyPointer]);

  const handlePointerMove = (event: ReactPointerEvent<HTMLElement>) => {
    if (anim.current.reduce || event.pointerType !== 'mouse') return;
    const nx = event.clientX / window.innerWidth - 0.5;
    const ny = event.clientY / window.innerHeight - 0.5;
    anim.current.tx = Math.max(-0.5, Math.min(0.5, nx));
    anim.current.ty = Math.max(-0.5, Math.min(0.5, ny));
    startPointerLoop();
  };

  const handlePointerLeave = () => {
    if (anim.current.reduce) return;
    anim.current.tx = 0;
    anim.current.ty = 0;
    startPointerLoop();
  };

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    anim.current.reduce = media.matches;

    const applyScroll = (raw: number) => {
      const p = Number.isFinite(raw) ? Math.max(0, Math.min(1, raw)) : 0;
      const state = anim.current;
      state.scale = mix(p, [0, 0.55, 1], [1, 1.05, 1.13]);
      renderScene();

      if (cityRef.current) {
        cityRef.current.style.transform = `translate3d(0, ${mix(p, [0, 1], [0, -5])}%, -90px) scale(${mix(p, [0, 0.55, 1], [1.06, 1.17, 1.36])})`;
      }
      if (outlineRef.current) {
        outlineRef.current.style.opacity = String(mix(p, [0, 0.5, 1], [0.62, 0.3, 0]));
      }
      if (gridRef.current) {
        gridRef.current.style.opacity = String(mix(p, [0, 0.35, 1], [0.55, 0.7, 0.15]));
      }
      const titleOpacity = mix(p, [0, 0.28, 0.44], [1, 1, 0]);
      if (titleRef.current) {
        titleRef.current.style.opacity = String(titleOpacity);
        titleRef.current.style.transform = `translate3d(0, ${mix(p, [0, 0.55, 1], [0, -6, -20])}%, 80px) scale(${mix(p, [0, 0.55, 1], [1, 0.97, 0.9])})`;
      }
      if (behindRef.current) behindRef.current.style.opacity = String(titleOpacity);
      if (hintRef.current) hintRef.current.style.opacity = String(mix(p, [0, 0.08, 0.2], [1, 1, 0]));
      if (chapterRef.current) {
        chapterRef.current.style.opacity = String(mix(p, [0.5, 0.63, 0.86, 0.97], [0, 1, 1, 0]));
        chapterRef.current.style.transform = `translate3d(0, ${mix(p, [0.5, 1], [12, -8])}%, 0)`;
      }
    };

    let raf = 0;
    const updateScroll = () => {
      raf = 0;
      const rect = section.getBoundingClientRect();
      const total = rect.height - window.innerHeight;
      const progress = total > 0 ? -rect.top / total : 0;
      applyScroll(progress);
    };
    const requestUpdate = () => {
      if (!raf) raf = requestAnimationFrame(updateScroll);
    };

    const onMotionPreference = () => {
      const reduce = media.matches;
      anim.current.reduce = reduce;
      if (reduce) {
        anim.current.tx = 0;
        anim.current.ty = 0;
        anim.current.x = 0;
        anim.current.y = 0;
        applyPointer();
      }
      requestUpdate();
    };

    applyScroll(0);
    updateScroll();
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    media.addEventListener('change', onMotionPreference);

    return () => {
      window.removeEventListener('scroll', requestUpdate);
      window.removeEventListener('resize', requestUpdate);
      media.removeEventListener('change', onMotionPreference);
      if (raf) cancelAnimationFrame(raf);
      if (anim.current.raf) cancelAnimationFrame(anim.current.raf);
    };
  }, [applyPointer, renderScene]);

  return (
    <section
      id="top"
      ref={sectionRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="gf-hero relative h-[300vh]"
    >
      <div className="sticky top-0 h-screen min-h-[620px] overflow-hidden bg-[#07102e]">
        {/* Deep sky base */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_28%,#1b3b83_0%,#0e1d4a_42%,#070d24_100%)]"
        />
        <div aria-hidden="true" className="gf-stars absolute inset-0 opacity-70" />

        {/* 3D scene */}
        <div
          ref={sceneRef}
          className="absolute inset-0 origin-center [transform-style:preserve-3d]"
          style={{ transform: 'perspective(1400px) scale(1) rotateX(0deg) rotateY(0deg)' }}
        >
          {/* City — far layer */}
          <div
            ref={cityRef}
            className="absolute inset-[-5%] [transform-style:preserve-3d]"
            style={{ transform: 'translate3d(0, 0%, -90px) scale(1.06)' }}
          >
            <div ref={cityParallaxRef} className="absolute inset-0">
              <picture className="block h-full w-full">
                <source type="image/avif" srcSet={CITY_AVIF} sizes="100vw" />
                <source type="image/webp" srcSet={CITY_WEBP} sizes="100vw" />
                <img
                  src="/growthforge/hero-city.jpg"
                  alt="Illustrated city skyline at golden hour"
                  width={2752}
                  height={1536}
                  fetchPriority="high"
                  decoding="async"
                  draggable={false}
                  className="h-full w-full object-cover"
                />
              </picture>
            </div>
          </div>

          {/* Grade + text scrims */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] bg-[#07102e]/25" />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-b from-[#07102e]/70 via-transparent to-[#0c1128]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(ellipse_at_center,rgba(5,11,34,.58)_0%,rgba(5,11,34,.24)_46%,rgba(5,11,34,.58)_100%)]"
          />

          {/* Blueprint outline — mid layer, screen-blended */}
          <div
            ref={outlineRef}
            className="pointer-events-none absolute inset-[-6%] z-[3] hidden mix-blend-screen md:block"
            style={{ opacity: 0.62, transform: 'translateZ(-30px)' }}
          >
            <picture ref={outlineParallaxRef} className="block h-full w-full opacity-40">
              <source type="image/avif" srcSet={OUTLINE_AVIF} sizes="100vw" />
              <source type="image/webp" srcSet={OUTLINE_WEBP} sizes="100vw" />
              <img
                src="/growthforge/hero-outline.jpg"
                alt=""
                aria-hidden="true"
                loading="lazy"
                fetchPriority="low"
                decoding="async"
                draggable={false}
                className="h-full w-full object-cover"
              />
            </picture>
          </div>

          {/* Perspective grid floor */}
          <div
            ref={gridRef}
            aria-hidden="true"
            style={{ opacity: 0.55 }}
            className="pointer-events-none absolute inset-x-[-25%] bottom-[-14%] z-[4] h-[58vh] [mask-image:linear-gradient(to_top,black,transparent_78%)] [transform:perspective(720px)_rotateX(74deg)] [transform-origin:center_bottom]"
          >
            <div className="gf-grid-floor absolute inset-0" />
          </div>

          {/* 3D orb */}
          <div
            ref={orbRef}
            className="pointer-events-none absolute right-[8%] top-[19%] z-20 hidden md:block"
            style={{ transform: 'translate3d(0, 0, 70px)' }}
          >
            <div className="gf-float" style={{ animationDuration: '7.5s' }}>
              <div className="gf-orb h-20 w-20 rounded-full sm:h-24 sm:w-24" />
            </div>
          </div>

          {/* Wireframe 3D cube */}
          <div
            ref={cubeRef}
            className="pointer-events-none absolute left-[5%] top-[36%] z-20 hidden md:block"
            style={{ transform: 'translate3d(0, 0, 55px)' }}
          >
            <div className="gf-float" style={{ animationDuration: '8.5s', animationDelay: '1.2s' }}>
              <div className="[perspective:800px]">
                <div className="gf-cube relative h-14 w-14">
                  {[
                    'rotateY(0deg) translateZ(28px)',
                    'rotateY(90deg) translateZ(28px)',
                    'rotateY(180deg) translateZ(28px)',
                    'rotateY(-90deg) translateZ(28px)',
                    'rotateX(90deg) translateZ(28px)',
                    'rotateX(-90deg) translateZ(28px)',
                  ].map(face => (
                    <span key={face} className="gf-cube-face" style={{ transform: face }} />
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Tilted halo ring */}
          <div
            ref={ringRef}
            className="pointer-events-none absolute bottom-[19%] right-[7%] z-20 hidden md:block"
            style={{ transform: 'translate3d(0, 0, 46px)' }}
          >
            <div className="gf-float" style={{ animationDuration: '9s', animationDelay: '0.6s' }}>
              <div className="[transform:rotateX(68deg)_rotateZ(-22deg)]">
                <div className="gf-spin-slow h-28 w-28 rounded-full border-[6px] border-[#00f0ff]/20 border-t-[#00f0ff] shadow-[0_0_44px_rgba(0,240,255,.25)]" />
              </div>
            </div>
          </div>

          {/* Floating glass chips */}
          {CHIPS.map((chip, index) => (
            <div
              key={chip.label}
              ref={el => {
                chipRefs.current[index] = el;
              }}
              className={`pointer-events-none absolute z-20 hidden md:block ${chip.position}`}
              style={{ transform: `translate3d(0, 0, ${chip.depth}px)` }}
            >
              <div className="gf-float" style={{ animationDelay: chip.delay, animationDuration: chip.duration }}>
                <div className="flex items-center gap-2.5 rounded-full border border-white/15 bg-[#0c1128]/45 px-4 py-2.5 shadow-[0_18px_50px_rgba(3,8,28,.45)] backdrop-blur-md">
                  <span className={`h-2 w-2 rounded-full ${chip.dot} shadow-[0_0_12px_currentColor]`} />
                  <span className="text-xs font-bold uppercase tracking-[0.22em] text-white/90">{chip.label}</span>
                </div>
              </div>
            </div>
          ))}

          {/* Ring behind title */}
          <div
            ref={behindRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 z-10"
            style={{ opacity: 1, transform: 'translateZ(30px)' }}
          >
            <div className="absolute left-1/2 top-1/2 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 sm:h-[46rem] sm:w-[46rem]">
              <div className="gf-spin-slow-reverse absolute inset-0 rounded-full border border-[#00f0ff]/15" />
              <div className="absolute inset-[12%] rounded-full border border-dashed border-white/10" />
              <div className="absolute inset-[22%] rounded-full bg-[radial-gradient(circle,rgba(176,38,255,.22)_0%,rgba(176,38,255,0)_70%)]" />
            </div>
          </div>

          {/* Hero copy */}
          <div
            ref={titleRef}
            className="relative z-30 flex h-full flex-col items-center justify-center px-5 pb-10 pt-24 text-center sm:px-6"
            style={{ opacity: 1, transform: 'translate3d(0, 0%, 80px) scale(1)' }}
          >
            <div className="gf-fade-up flex items-center justify-center gap-4" style={{ animationDelay: '0.02s' }}>
              <span aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-transparent to-[#00f0ff]/80 sm:w-14" />
              <p className="text-[10px] font-bold uppercase tracking-[0.42em] text-[#00f0ff] sm:text-xs">The Reveal</p>
              <span aria-hidden="true" className="h-px w-8 bg-gradient-to-l from-transparent to-[#00f0ff]/80 sm:w-14" />
            </div>

            <h1 className="mt-5 text-[3.65rem] font-black leading-[0.93] tracking-tighter text-white sm:mt-6 sm:text-8xl lg:text-[10.5rem]">
              <span className="block overflow-hidden pb-1">
                <span className="gf-rise block" style={{ animationDelay: '0.04s' }}>
                  Build the
                </span>
              </span>
              <span className="block overflow-hidden pb-2">
                <span
                  className="gf-rise block bg-gradient-to-r from-blue-300 via-indigo-300 to-purple-400 bg-clip-text text-transparent"
                  style={{ animationDelay: '0.11s' }}
                >
                  Reality.
                </span>
              </span>
            </h1>

            <p
              className="gf-fade-up mx-auto mt-5 max-w-xl text-sm font-light leading-relaxed text-blue-50/85 sm:mt-7 sm:text-lg"
              style={{ animationDelay: '0.28s' }}
            >
              Imagine the future. Then build the reality. GrowthForge helps ambitious teams sharpen their story, design
              the experience and grow what comes next.
            </p>

            <div
              className="gf-fade-up mt-7 flex flex-wrap items-center justify-center gap-3 sm:mt-9"
              style={{ animationDelay: '0.4s' }}
            >
              <Link
                href={`${BASE}/contact`}
                className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-bold text-[#0c1128] shadow-[0_0_30px_rgba(255,255,255,.25)] transition hover:scale-[1.04] active:scale-95"
              >
                Start a project
                <ArrowUpRight size={16} className="transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href={`${BASE}/services`}
                className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-[#0c1128]/40 px-6 py-3.5 text-sm font-semibold text-white transition hover:border-[#00f0ff] hover:text-[#00f0ff]"
              >
                See how we help
              </Link>
            </div>
          </div>

          {/* Mid-scroll chapter — appears as the camera pushes into the city */}
          <div
            ref={chapterRef}
            style={{ opacity: 0, transform: 'translate3d(0, 12%, 0)' }}
            className="pointer-events-none absolute inset-0 z-40 flex flex-col items-center justify-center px-6 text-center"
            aria-hidden="true"
          >
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#00f0ff] sm:text-xs">
              One connected system
            </p>
            <h2 className="mt-5 text-4xl font-black leading-[0.98] tracking-tighter text-white sm:text-6xl lg:text-7xl">
              Strategy. Design.{' '}
              <span className="bg-gradient-to-r from-blue-300 via-indigo-300 to-purple-400 bg-clip-text text-transparent">
                Growth.
              </span>
            </h2>
            <p className="mx-auto mt-5 max-w-md text-sm font-light leading-relaxed text-blue-50/80 sm:text-base">
              Built to turn attention into a more confident next move.
            </p>
          </div>
        </div>

        {/* Scroll hint */}
        <div
          ref={hintRef}
          style={{ opacity: 1 }}
          className="pointer-events-none absolute inset-x-0 bottom-6 z-40 flex flex-col items-center gap-2.5 text-center"
        >
          <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.32em] text-white/60">
            <MousePointer2 size={12} className="text-[#00f0ff]" />
            Scroll to step inside
          </span>
          <span className="flex h-9 w-[22px] items-start justify-center rounded-full border border-white/30 p-1">
            <span className="gf-scroll-dot h-1.5 w-1 rounded-full bg-[#00f0ff]" />
          </span>
        </div>

        {/* Bottom fade into the page */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-28 bg-gradient-to-t from-[#0c1128] to-transparent"
        />
      </div>
    </section>
  );
}
