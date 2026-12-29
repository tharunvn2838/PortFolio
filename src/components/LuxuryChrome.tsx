import { motion, useSpring } from 'framer-motion';
import { useEffect, useState } from 'react';

export function LuxuryChrome() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [cursorVisible, setCursorVisible] = useState(false);
  const [cursorActive, setCursorActive] = useState(false);

  const cursorX = useSpring(-100, { stiffness: 320, damping: 32, mass: 0.4 });
  const cursorY = useSpring(-100, { stiffness: 320, damping: 32, mass: 0.4 });

  useEffect(() => {
    const updateProgress = () => {
      const total =
        document.documentElement.scrollHeight - window.innerHeight;
      setScrollProgress(total > 0 ? window.scrollY / total : 0);
    };
    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    return () => window.removeEventListener('scroll', updateProgress);
  }, []);

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const onMove = (e: PointerEvent) => {
      cursorX.set(e.clientX);
      cursorY.set(e.clientY);
      setCursorVisible(true);

      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest('a, button, input, textarea, [role="button"]'),
      );
      setCursorActive(interactive);
    };

    const onLeave = () => setCursorVisible(false);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
    };
  }, [cursorX, cursorY]);

  return (
    <>
      {/* Top Champagne Scroll Progress Hairline */}
      <div
        className="pointer-events-none fixed inset-x-0 top-0 z-[70] h-[2px] bg-transparent"
        aria-hidden="true"
      >
        <div
          className="h-full origin-left bg-gradient-to-r from-[#C6A76A] via-[#E5D2A5] to-[#C6A76A]"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Subtle tactile film grain overlay */}
      <div className="obsidian-grain pointer-events-none fixed inset-0 z-[60]" aria-hidden="true" />

      {/* Refined desktop cursor halo */}
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[65] hidden rounded-full border border-[#C6A76A]/65 mix-blend-difference transition-[width,height,background-color,opacity] duration-200 md:block"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
          width: cursorActive ? 42 : 20,
          height: cursorActive ? 42 : 20,
          backgroundColor: cursorActive ? 'rgba(229, 210, 165, 0.14)' : 'transparent',
          opacity: cursorVisible ? 1 : 0,
        }}
      />
    </>
  );
}
