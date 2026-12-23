'use client';

import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from 'framer-motion';
import { ArrowUpRight, MousePointer2 } from 'lucide-react';
import Link from 'next/link';
import { useCallback, useEffect, useRef, type PointerEvent as ReactPointerEvent } from 'react';
import { BASE } from './content';

const citySrc = '/growthforge/hero-city.jpg';
const outlineSrc = '/growthforge/hero-outline.jpg';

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

function FloatingChip({ label, position, dot, depth, delay, duration, mx, my, reduce }: (typeof CHIPS)[number] & { mx: MotionValue<number>; my: MotionValue<number>; reduce: boolean }) {
  const x = useTransform(mx, value => (reduce ? 0 : value * depth));
  const y = useTransform(my, value => (reduce ? 0 : value * depth * 0.55));
  return (
    <motion.div style={{ x, y, z: depth }} className={`pointer-events-none absolute z-20 hidden md:block ${position}`}>
      <div className="gf-float" style={{ animationDelay: delay, animationDuration: duration }}>
        <div className="flex items-center gap-2.5 rounded-full border border-white/15 bg-[#0c1128]/45 px-4 py-2.5 shadow-[0_18px_50px_rgba(3,8,28,.45)] backdrop-blur-md">
          <span className={`h-2 w-2 rounded-full ${dot} shadow-[0_0_12px_currentColor]`} />
          <span className="text-xs font-bold uppercase tracking-[0.22em] text-white/90">{label}</span>
        </div>
      </div>
    </motion.div>
  );
}

export default function Hero() {
  const ref = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();
  const reduce = Boolean(reduceMotion);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  const rawMx = useMotionValue(0);
  const rawMy = useMotionValue(0);
  const mx = useSpring(rawMx, { stiffness: 70, damping: 20, mass: 0.7 });
  const my = useSpring(rawMy, { stiffness: 70, damping: 20, mass: 0.7 });

  function handlePointerMove(event: ReactPointerEvent<HTMLElement>) {
    if (reduce || event.pointerType !== 'mouse') return;
    const nx = event.clientX / window.innerWidth - 0.5;
    const ny = event.clientY / window.innerHeight - 0.5;
    rawMx.set(Math.max(-0.5, Math.min(0.5, nx)));
    rawMy.set(Math.max(-0.5, Math.min(0.5, ny)));
  }

  function handlePointerLeave() {
    rawMx.set(0);
    rawMy.set(0);
  }

  // Pointer-driven 3D rotation (spring-smoothed).
  const rotateY = useTransform(mx, value => (reduce ? 0 : value * 6));
  const rotateX = useTransform(my, value => (reduce ? 0 : value * -4));
  const cityX = useTransform(mx, value => (reduce ? 0 : value * -22));
  const cityMouseY = useTransform(my, value => (reduce ? 0 : value * -10));
  const outlineX = useTransform(mx, value => (reduce ? 0 : value * 30));
  const outlineY = useTransform(my, value => (reduce ? 0 : value * 12));

  // Scroll choreography for the pinned runway. Values are written imperatively
  // from scroll progress so the animation stays in sync across browsers.
  const sceneScale = useMotionValue(1);
  const cityScale = useMotionValue(1.06);
  const cityY = useMotionValue('0%');
  const outlineOpacity = useMotionValue(0.62);
  const gridOpacity = useMotionValue(0.55);
  const titleY = useMotionValue('0%');
  const titleScale = useMotionValue(1);
  const titleOpacity = useMotionValue(1);
  const hintOpacity = useMotionValue(1);
  const chapterOpacity = useMotionValue(0);
  const chapterY = useMotionValue('12%');

  const applyProgress = useCallback(
    (value: number) => {
      const p = Number.isFinite(value) ? Math.max(0, Math.min(1, value)) : 0;
      if (reduce) {
        sceneScale.set(1);
        cityScale.set(1.06);
        cityY.set('0%');
        outlineOpacity.set(0.5);
        gridOpacity.set(0.5);
        titleY.set('0%');
        titleScale.set(1);
        titleOpacity.set(1);
        hintOpacity.set(1);
        chapterOpacity.set(0);
        chapterY.set('0%');
        return;
      }
      sceneScale.set(mix(p, [0, 0.55, 1], [1, 1.05, 1.13]));
      cityScale.set(mix(p, [0, 0.55, 1], [1.06, 1.17, 1.36]));
      cityY.set(`${mix(p, [0, 1], [0, -5])}%`);
      outlineOpacity.set(mix(p, [0, 0.5, 1], [0.62, 0.3, 0]));
      gridOpacity.set(mix(p, [0, 0.35, 1], [0.55, 0.7, 0.15]));
      titleY.set(`${mix(p, [0, 0.55, 1], [0, -6, -20])}%`);
      titleScale.set(mix(p, [0, 0.55, 1], [1, 0.97, 0.9]));
      // The headline clears before the next chapter arrives, so the two
      // messages never sit on top of each other mid-scroll.
      titleOpacity.set(mix(p, [0, 0.28, 0.44], [1, 1, 0]));
      hintOpacity.set(mix(p, [0, 0.08, 0.2], [1, 1, 0]));
      chapterOpacity.set(mix(p, [0.5, 0.63, 0.86, 0.97], [0, 1, 1, 0]));
      chapterY.set(`${mix(p, [0.5, 1], [12, -8])}%`);
    },
    [reduce, sceneScale, cityScale, cityY, outlineOpacity, gridOpacity, titleY, titleScale, titleOpacity, hintOpacity, chapterOpacity, chapterY],
  );

  useMotionValueEvent(scrollYProgress, 'change', applyProgress);

  useEffect(() => {
    applyProgress(scrollYProgress.get());
  }, [applyProgress, scrollYProgress]);

  const orbX = useTransform(mx, value => (reduce ? 0 : value * 70));
  const orbY = useTransform(my, value => (reduce ? 0 : value * 42));
  const cubeX = useTransform(mx, value => (reduce ? 0 : value * 90));
  const cubeY = useTransform(my, value => (reduce ? 0 : value * 52));
  const ringX = useTransform(mx, value => (reduce ? 0 : value * 60));
  const ringY = useTransform(my, value => (reduce ? 0 : value * 36));

  return (
    <section
      id="top"
      ref={ref}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="gf-hero relative h-[300vh]"
    >
      <div className="sticky top-0 h-screen min-h-[620px] overflow-hidden bg-[#07102e]">
        {/* Deep sky base */}
        <div aria-hidden="true" className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_28%,#1b3b83_0%,#0e1d4a_42%,#070d24_100%)]" />
        <div aria-hidden="true" className="gf-stars absolute inset-0 opacity-70" />

        {/* 3D scene */}
        <motion.div
          style={{ scale: sceneScale, rotateX, rotateY, transformPerspective: 1400 }}
          className="absolute inset-0 origin-center [transform-style:preserve-3d]"
        >
          {/* City — far layer */}
          <motion.div style={{ z: -90, y: cityY, scale: cityScale }} className="absolute inset-[-5%] [transform-style:preserve-3d]">
            <motion.div style={{ x: cityX, y: cityMouseY }} className="absolute inset-0">
              <img
                src={citySrc}
                alt="Illustrated city skyline at golden hour"
                draggable={false}
                fetchPriority="high"
                className="h-full w-full object-cover"
              />
            </motion.div>
          </motion.div>

          {/* Grade + text scrims */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[1] bg-[#07102e]/25" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2] bg-gradient-to-b from-[#07102e]/70 via-transparent to-[#0c1128]" />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-[2] bg-[radial-gradient(ellipse_at_center,rgba(5,11,34,.58)_0%,rgba(5,11,34,.24)_46%,rgba(5,11,34,.58)_100%)]" />

          {/* Blueprint outline — mid layer, screen-blended */}
          <motion.div style={{ z: -30, opacity: outlineOpacity }} className="pointer-events-none absolute inset-[-6%] z-[3] mix-blend-screen">
            <motion.img
              src={outlineSrc}
              alt=""
              aria-hidden="true"
              draggable={false}
              style={{ x: outlineX, y: outlineY }}
              className="h-full w-full object-cover opacity-40"
            />
          </motion.div>

          {/* Perspective grid floor */}
          <motion.div
            aria-hidden="true"
            style={{ opacity: gridOpacity }}
            className="pointer-events-none absolute inset-x-[-25%] bottom-[-14%] z-[4] h-[58vh] [mask-image:linear-gradient(to_top,black,transparent_78%)] [transform:perspective(720px)_rotateX(74deg)] [transform-origin:center_bottom]"
          >
            <div className="gf-grid-floor absolute inset-0" />
          </motion.div>

          {/* 3D orb */}
          <motion.div style={{ z: 70, x: orbX, y: orbY }} className="pointer-events-none absolute right-[8%] top-[19%] z-20 hidden md:block">
            <div className="gf-float" style={{ animationDuration: '7.5s' }}>
              <div className="gf-orb h-20 w-20 rounded-full sm:h-24 sm:w-24" />
            </div>
          </motion.div>

          {/* Wireframe 3D cube */}
          <motion.div style={{ z: 55, x: cubeX, y: cubeY }} className="pointer-events-none absolute left-[5%] top-[36%] z-20 hidden md:block">
            <div className="gf-float" style={{ animationDuration: '8.5s', animationDelay: '1.2s' }}>
              <div className="[perspective:800px]">
                <div className="gf-cube relative h-14 w-14">
                  {['rotateY(0deg) translateZ(28px)', 'rotateY(90deg) translateZ(28px)', 'rotateY(180deg) translateZ(28px)', 'rotateY(-90deg) translateZ(28px)', 'rotateX(90deg) translateZ(28px)', 'rotateX(-90deg) translateZ(28px)'].map(face => (
                    <span key={face} className="gf-cube-face" style={{ transform: face }} />
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          {/* Tilted halo ring */}
          <motion.div style={{ z: 46, x: ringX, y: ringY }} className="pointer-events-none absolute bottom-[19%] right-[7%] z-20 hidden md:block">
            <div className="gf-float" style={{ animationDuration: '9s', animationDelay: '0.6s' }}>
              <div className="[transform:rotateX(68deg)_rotateZ(-22deg)]">
                <div className="gf-spin-slow h-28 w-28 rounded-full border-[6px] border-[#00f0ff]/20 border-t-[#00f0ff] shadow-[0_0_44px_rgba(0,240,255,.25)]" />
              </div>
            </div>
          </motion.div>

          {/* Floating glass chips */}
          {CHIPS.map(chip => (
            <FloatingChip key={chip.label} {...chip} mx={mx} my={my} reduce={reduce} />
          ))}

          {/* Ring behind title */}
          <motion.div
            aria-hidden="true"
            style={{ z: 30, opacity: titleOpacity }}
            className="pointer-events-none absolute left-1/2 top-1/2 z-10 h-[34rem] w-[34rem] -translate-x-1/2 -translate-y-1/2 sm:h-[46rem] sm:w-[46rem]"
          >
            <div className="gf-spin-slow-reverse absolute inset-0 rounded-full border border-[#00f0ff]/15" />
            <div className="absolute inset-[12%] rounded-full border border-dashed border-white/10" />
            <div className="absolute inset-[26%] rounded-full bg-[#b026ff]/10 blur-[90px]" />
          </motion.div>

          {/* Hero copy */}
          <motion.div
            style={{ z: 80, y: titleY, scale: titleScale, opacity: titleOpacity }}
            className="relative z-30 flex h-full flex-col items-center justify-center px-5 pb-10 pt-24 text-center sm:px-6"
          >
            <motion.div
              initial={reduce ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="flex items-center justify-center gap-4"
            >
              <span aria-hidden="true" className="h-px w-8 bg-gradient-to-r from-transparent to-[#00f0ff]/80 sm:w-14" />
              <p className="text-[10px] font-bold uppercase tracking-[0.42em] text-[#00f0ff] sm:text-xs">The Reveal</p>
              <span aria-hidden="true" className="h-px w-8 bg-gradient-to-l from-transparent to-[#00f0ff]/80 sm:w-14" />
            </motion.div>

            <h1 className="mt-5 text-[3.65rem] font-black leading-[0.93] tracking-tighter text-white drop-shadow-[0_22px_70px_rgba(3,8,28,.65)] sm:mt-6 sm:text-8xl lg:text-[10.5rem]">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={reduce ? false : { y: '112%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                >
                  Build the
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-2">
                <motion.span
                  className="block bg-gradient-to-r from-blue-300 via-indigo-300 to-purple-400 bg-clip-text text-transparent"
                  initial={reduce ? false : { y: '112%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 1, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
                >
                  Reality.
                </motion.span>
              </span>
            </h1>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="mx-auto mt-5 max-w-xl text-sm font-light leading-relaxed text-blue-50/85 sm:mt-7 sm:text-lg"
            >
              Imagine the future. Then build the reality. GrowthForge helps ambitious teams sharpen their story, design the experience and grow what comes next.
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="mt-7 flex flex-wrap items-center justify-center gap-3 sm:mt-9"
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
                className="inline-flex items-center gap-2 rounded-full border border-white/35 bg-white/[.06] px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-md transition hover:border-[#00f0ff] hover:text-[#00f0ff]"
              >
                See how we help
              </Link>
            </motion.div>
          </motion.div>

          {/* Mid-scroll chapter — appears as the camera pushes into the city */}
          <motion.div
            style={{ opacity: chapterOpacity, y: chapterY }}
            className="pointer-events-none absolute inset-0 z-40 flex flex-col items-center justify-center px-6 text-center"
            aria-hidden={reduce}
          >
            <p className="text-[10px] font-bold uppercase tracking-[0.4em] text-[#00f0ff] sm:text-xs">One connected system</p>
            <h2 className="mt-5 text-4xl font-black leading-[0.98] tracking-tighter text-white drop-shadow-[0_18px_50px_rgba(3,8,28,.7)] sm:text-6xl lg:text-7xl">
              Strategy. Design.{' '}
              <span className="bg-gradient-to-r from-blue-300 via-indigo-300 to-purple-400 bg-clip-text text-transparent">Growth.</span>
            </h2>
            <p className="mx-auto mt-5 max-w-md text-sm font-light leading-relaxed text-blue-50/80 sm:text-base">
              Built to turn attention into a more confident next move.
            </p>
          </motion.div>
        </motion.div>

        {/* Scroll hint */}
        <motion.div style={{ opacity: hintOpacity }} className="pointer-events-none absolute inset-x-0 bottom-6 z-40 flex flex-col items-center gap-2.5 text-center">
          <span className="inline-flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.32em] text-white/60">
            <MousePointer2 size={12} className="text-[#00f0ff]" />
            Scroll to step inside
          </span>
          <span className="flex h-9 w-[22px] items-start justify-center rounded-full border border-white/30 p-1">
            <motion.span
              animate={reduce ? undefined : { y: [0, 12, 0], opacity: [1, 0.15, 1] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="h-1.5 w-1 rounded-full bg-[#00f0ff]"
            />
          </span>
        </motion.div>

        {/* Bottom fade into the page */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-30 h-28 bg-gradient-to-t from-[#0c1128] to-transparent" />
      </div>
    </section>
  );
}
