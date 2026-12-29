import {
  motion,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { ArrowDownRight, Download } from 'lucide-react';
import type { MouseEvent } from 'react';
import { useEffect, useRef, useState } from 'react';
import portraitImg from '../assets/tharun-portrait.jpg';
import { PROFILE } from '../data/portfolio';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

const TICKER_ITEMS = [
  'JAVA BACKEND ENGINEERING',
  'COMPUTER SCIENCE',
  'SPRING BOOT & SECURITY',
  'AES-256-GCM CRYPTOGRAPHY',
  'REACT & TYPESCRIPT',
  'POSTGRESQL',
  'WEBSOCKETS & REAL-TIME SYSTEMS',
  'FULL-STACK ARCHITECTURE',
];

function useIstClock() {
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    const update = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: 'Asia/Kolkata',
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(new Date());
        setTime(`${formatted} IST`);
      } catch {
        setTime('IST');
      }
    };
    update();
    const id = window.setInterval(update, 30000);
    return () => window.clearInterval(id);
  }, []);

  return time;
}

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const frameRef = useRef<HTMLDivElement>(null);
  const istTime = useIstClock();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });

  const leftWordX = useTransform(scrollYProgress, [0, 1], [0, -76]);
  const rightWordX = useTransform(scrollYProgress, [0, 1], [0, 76]);
  const portraitY = useTransform(scrollYProgress, [0, 1], [0, 44]);

  // Subtle physical tilt on the framed portrait
  const mx = useMotionValue(0.5);
  const my = useMotionValue(0.5);
  const sx = useSpring(mx, { stiffness: 160, damping: 24 });
  const sy = useSpring(my, { stiffness: 160, damping: 24 });
  const rotateY = useTransform(sx, [0, 1], [-4, 4]);
  const rotateX = useTransform(sy, [0, 1], [3.5, -3.5]);

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = frameRef.current?.getBoundingClientRect();
    if (!r) return;
    mx.set((e.clientX - r.left) / r.width);
    my.set((e.clientY - r.top) / r.height);
  };

  const onLeave = () => {
    mx.set(0.5);
    my.set(0.5);
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      className="relative flex min-h-screen flex-col justify-between overflow-x-clip bg-[#0B0D12] pt-[74px]"
    >
      {/* Sculpted Warm Gallery Lighting Behind Portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(ellipse 50% 60% at 50% 47%, rgba(198,167,106,0.24) 0%, rgba(198,167,106,0.09) 34%, rgba(17,19,24,0.32) 60%, #0B0D12 86%)',
        }}
      />

      {/* Fine Vertical Editorial Guide Lines */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 bottom-0 mx-auto hidden h-full w-full max-w-[1440px] px-12 opacity-[0.075] lg:grid lg:grid-cols-12"
      >
        <div className="col-span-4 border-l border-[#F3F0E8]" />
        <div className="col-span-4 border-x border-[#C6A76A]" />
        <div className="col-span-4 border-r border-[#F3F0E8]" />
      </div>

      {/* Subtle Top Location + Live Clock Bar */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.1 }}
        className="relative z-10 mx-auto hidden w-full max-w-[1440px] items-center justify-between px-12 pt-5 font-mono text-[11px] tracking-[0.22em] text-[#9FA3AD] uppercase lg:flex"
      >
        <span>Edition 2026 — Software Engineering Monograph</span>
        <span className="flex items-center gap-3 text-[#C8C3B6]">
          <span>{PROFILE.location}</span>
          {istTime && (
            <>
              <span className="h-1 w-1 rounded-full bg-[#C6A76A]" aria-hidden="true" />
              <span className="text-[#E5D2A5]">{istTime}</span>
            </>
          )}
        </span>
      </motion.div>

      {/* Monumental Visible Background Display Typography */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-[47%] z-0 flex -translate-y-1/2 flex-col items-center overflow-hidden select-none"
      >
        <motion.div
          style={{ x: leftWordX }}
          initial={{ opacity: 0, y: 34 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.05, ease: [0.22, 1, 0.36, 1] }}
          className="font-display text-[clamp(5.4rem,19vw,19rem)] font-medium leading-[0.8] tracking-[0.04em] whitespace-nowrap text-[#F3F0E8]/[0.085] uppercase"
        >
          THARUN
        </motion.div>
        <motion.div
          style={{ x: rightWordX }}
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.15, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="text-outline-gold font-display text-[clamp(4.4rem,15.5vw,15rem)] font-light italic leading-[0.88] tracking-[0.14em] whitespace-nowrap uppercase"
        >
          V N · DEV
        </motion.div>
      </div>

      {/* Main Widescreen Asymmetric Stage */}
      <div className="relative z-10 mx-auto grid w-full max-w-[1440px] flex-1 items-center gap-10 px-5 py-8 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12 lg:py-6">
        {/* LEFT COLUMN: Identity & Editorial Statement */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="order-2 flex flex-col justify-center text-center lg:order-1 lg:col-span-3 lg:text-left xl:col-span-4"
        >
          <div className="inline-flex items-center justify-center gap-2.5 lg:justify-start">
            <span className="status-dot h-2 w-2 rounded-full bg-[#C6A76A]" />
            <span className="font-mono text-[11px] font-medium tracking-[0.2em] text-[#E5D2A5] uppercase">
              Available · Class of {PROFILE.graduation}
            </span>
          </div>

          <p className="mt-5 font-display text-[clamp(1.75rem,2.7vw,2.65rem)] font-light leading-[1.16] text-[#F3F0E8]">
            Java Backend{' '}
            <span className="italic text-[#E5D2A5]">Architect</span> &amp;
            Computer Science Engineer.
          </p>

          <p className="mx-auto mt-4 max-w-sm text-[15px] leading-[1.72] text-[#C4C1B8] lg:mx-0">
            Crafting scalable Spring Boot backends, hybrid cryptographic storage
            pipelines, and real-time full-stack platforms from {PROFILE.location}.
          </p>

          <div className="mt-7 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link gap-2 text-xs font-semibold tracking-[0.18em] text-[#F3F0E8] uppercase hover:text-[#E5D2A5]"
            >
              <GitHubIcon className="h-4 w-4 text-[#C6A76A]" />
              <span>GitHub</span>
            </a>
            <span className="text-[#35312A]">/</span>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link gap-2 text-xs font-semibold tracking-[0.18em] text-[#F3F0E8] uppercase hover:text-[#E5D2A5]"
            >
              <LinkedInIcon className="h-4 w-4 text-[#C6A76A]" />
              <span>LinkedIn</span>
            </a>
          </div>
        </motion.div>

        {/* CENTER COLUMN: Monumental Museum-Framed Portrait with Curtain Reveal */}
        <motion.div
          style={{ y: portraitY, perspective: 1200 }}
          className="order-1 flex justify-center lg:order-2 lg:col-span-6 xl:col-span-4"
        >
          <motion.div
            ref={frameRef}
            onMouseMove={onMove}
            onMouseLeave={onLeave}
            style={{ rotateX, rotateY }}
            initial={{ opacity: 0, scale: 0.94, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-[360px] sm:max-w-[420px] lg:max-w-[420px] xl:max-w-[452px]"
          >
            {/* Offset Gold Wireframe Shadow Plate */}
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0, x: -6, y: -6 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 1.0, delay: 0.25, ease: [0.22, 1, 0.36, 1] }}
              className="absolute -right-3 -bottom-3 -z-10 h-full w-full border border-[#C6A76A]/50 sm:-right-4 sm:-bottom-4"
            />

            {/* Crisp Ivory Matte Exhibition Frame */}
            <div className="bg-[#F3F0E8] p-3 shadow-[0_44px_115px_rgba(0,0,0,0.9)] sm:p-4">
              <motion.div
                initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
                animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
                transition={{ duration: 1.05, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                className="relative aspect-[4/4.6] w-full overflow-hidden bg-[#111318]"
              >
                <motion.img
                  src={portraitImg}
                  alt="Tharun V N — Java Backend Developer and Computer Science Engineer"
                  initial={{ scale: 1.09 }}
                  animate={{ scale: 1 }}
                  transition={{ duration: 1.25, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
                  className="h-full w-full object-cover object-[50%_14%] contrast-[1.05] brightness-[1.02] transition-transform duration-700 ease-out hover:scale-[1.03]"
                  loading="eager"
                  fetchPriority="high"
                />
                {/* Subtle studio vignette */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0B0D12]/42 to-transparent"
                />
              </motion.div>

              {/* Integrated Gallery Name Plaque */}
              <div className="mt-3 flex items-baseline justify-between gap-3 border-t border-[#0B0D12]/15 pt-3 sm:mt-3.5 sm:pt-3.5">
                <div>
                  <h1 className="font-display text-[clamp(1.6rem,3vw,2.15rem)] font-semibold leading-none tracking-[0.09em] text-[#0B0D12]">
                    {PROFILE.name}
                  </h1>
                  <p className="mt-1 text-[10.5px] font-semibold tracking-[0.2em] text-[#4D4942] uppercase">
                    B.E. Computer Science
                  </p>
                </div>
                <span className="font-mono text-[11px] font-medium tracking-[0.14em] text-[#7D6234]">
                  N° 01
                </span>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* RIGHT COLUMN: Proof Metrics & Primary CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.28, ease: [0.22, 1, 0.36, 1] }}
          className="order-3 flex flex-col justify-center lg:col-span-3 lg:pl-4 xl:col-span-4 xl:pl-8"
        >
          <div className="grid grid-cols-3 gap-4 border-y border-[#F3F0E8]/15 py-5 lg:grid-cols-1 lg:gap-0 lg:divide-y lg:divide-[#F3F0E8]/12 lg:py-0">
            <div className="text-center lg:flex lg:items-baseline lg:justify-between lg:py-4 lg:text-left">
              <span className="text-champagne block font-display text-[clamp(2rem,3.4vw,3rem)] font-medium leading-none">
                10.2
              </span>
              <span className="mt-1 block text-[11px] font-medium tracking-[0.14em] text-[#9FA3AD] uppercase lg:mt-0 lg:text-right">
                MB/s Crypto Pipeline
              </span>
            </div>
            <div className="text-center lg:flex lg:items-baseline lg:justify-between lg:py-4 lg:text-left">
              <span className="text-champagne block font-display text-[clamp(2rem,3.4vw,3rem)] font-medium leading-none">
                153
              </span>
              <span className="mt-1 block text-[11px] font-medium tracking-[0.14em] text-[#9FA3AD] uppercase lg:mt-0 lg:text-right">
                Tests Passing (100%)
              </span>
            </div>
            <div className="text-center lg:flex lg:items-baseline lg:justify-between lg:py-4 lg:text-left">
              <span className="text-champagne block font-display text-[clamp(2rem,3.4vw,3rem)] font-medium leading-none">
                8.3
              </span>
              <span className="mt-1 block text-[11px] font-medium tracking-[0.14em] text-[#9FA3AD] uppercase lg:mt-0 lg:text-right">
                CGPA · SJCIT
              </span>
            </div>
          </div>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row lg:flex-col xl:flex-row">
            <a
              href="#projects"
              className="inline-flex items-center justify-center gap-2 bg-[#C6A76A] px-6 py-3.5 text-xs font-bold tracking-[0.18em] text-[#0B0D12] uppercase transition-all duration-300 hover:bg-[#E5D2A5]"
            >
              <span>View Work</span>
              <ArrowDownRight className="h-4 w-4" />
            </a>
            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeDownloadName}
              className="inline-flex items-center justify-center gap-2 border border-[#F3F0E8]/28 px-6 py-3.5 text-xs font-semibold tracking-[0.18em] text-[#F3F0E8] uppercase transition-all duration-300 hover:border-[#C6A76A] hover:text-[#E5D2A5]"
            >
              <Download className="h-4 w-4" />
              <span>Resume</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Bottom Edge Luxury Marquee Ticker */}
      <div className="marquee-wrapper relative z-10 overflow-hidden border-y border-[#F3F0E8]/12 bg-[#111318]/80 py-3.5 backdrop-blur-sm">
        <div className="marquee-track flex items-center gap-10 pr-10">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, idx) => (
            <span
              key={`${item}-${idx}`}
              className="flex items-center gap-10 font-mono text-[11px] font-medium tracking-[0.26em] whitespace-nowrap text-[#C8C3B6] uppercase"
            >
              <span>{item}</span>
              <span className="h-1.5 w-1.5 rotate-45 bg-[#C6A76A]" aria-hidden="true" />
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
