import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';

export function Navbar() {
  const [activeId, setActiveId] = useState<string>('home');
  const [scrolled, setScrolled] = useState(false);
  const [overLightBand, setOverLightBand] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);

      // Detect whether navbar currently overlaps an ivory editorial band
      const lightBands = document.querySelectorAll('[data-surface="ivory"]');
      let isLight = false;
      lightBands.forEach((band) => {
        const rect = band.getBoundingClientRect();
        if (rect.top <= 72 && rect.bottom >= 24) {
          isLight = true;
        }
      });
      setOverLightBand(isLight);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      (el): el is HTMLElement => Boolean(el),
    );

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id);
        }
      },
      { rootMargin: '-25% 0px -50% 0px', threshold: [0.1, 0.3, 0.6] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  const useLightTheme = overLightBand && !mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? useLightTheme
            ? 'border-b border-[#0B0D12]/10 bg-[#F3F0E8]/90 backdrop-blur-xl'
            : 'border-b border-[#F3F0E8]/10 bg-[#0B0D12]/85 backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-[74px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12"
      >
        {/* Brand Wordmark */}
        <a
          href="#home"
          className={`flex items-center gap-3 transition-colors duration-300 ${
            useLightTheme ? 'text-[#0B0D12]' : 'text-[#F3F0E8]'
          }`}
        >
          <span
            className={`flex h-8 w-8 items-center justify-center border font-display text-sm font-semibold tracking-[0.08em] transition-colors ${
              useLightTheme
                ? 'border-[#0B0D12]/35 text-[#0B0D12]'
                : 'border-[#C6A76A]/65 text-[#E5D2A5]'
            }`}
          >
            {PROFILE.monogram}
          </span>
          <span className="font-display text-lg font-medium tracking-[0.16em] uppercase">
            {PROFILE.name}
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id} className="relative">
                <a
                  href={item.href}
                  className={`py-2 text-[11px] font-semibold tracking-[0.2em] transition-colors duration-300 ${
                    isActive
                      ? useLightTheme
                        ? 'text-[#0B0D12]'
                        : 'text-[#E5D2A5]'
                      : useLightTheme
                        ? 'text-[#4D4942] hover:text-[#0B0D12]'
                        : 'text-[#9FA3AD] hover:text-[#F3F0E8]'
                  }`}
                >
                  {item.label}
                </a>
                {isActive && (
                  <motion.span
                    layoutId="active-nav-line"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className={`absolute inset-x-0 -bottom-0.5 h-[1.5px] ${
                      useLightTheme ? 'bg-[#0B0D12]' : 'bg-[#C6A76A]'
                    }`}
                  />
                )}
              </li>
            );
          })}
        </ul>

        {/* Right CTA & Mobile Trigger */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className={`hidden items-center gap-2 border px-4 py-2 text-[11px] font-semibold tracking-[0.18em] uppercase transition-all duration-300 md:inline-flex ${
              useLightTheme
                ? 'border-[#0B0D12] bg-[#0B0D12] text-[#F3F0E8] hover:bg-[#1E222B]'
                : 'border-[#C6A76A]/60 text-[#E5D2A5] hover:border-[#E5D2A5] hover:bg-[#C6A76A] hover:text-[#0B0D12]'
            }`}
          >
            <span>Hire Me</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className={`inline-flex h-10 w-10 items-center justify-center border transition-colors lg:hidden ${
              useLightTheme
                ? 'border-[#0B0D12]/25 text-[#0B0D12]'
                : 'border-[#F3F0E8]/20 text-[#F3F0E8]'
            }`}
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Full-width Mobile Navigation Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden border-t border-[#35312A] bg-[#0B0D12]/98 backdrop-blur-2xl lg:hidden"
          >
            <ul className="divide-y divide-[#F3F0E8]/10 px-6 py-4">
              {NAV_ITEMS.map((item, i) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="flex items-center justify-between py-4"
                    >
                      <span
                        className={`font-display text-3xl font-light tracking-[0.06em] ${
                          isActive ? 'text-[#E5D2A5] italic' : 'text-[#F3F0E8]'
                        }`}
                      >
                        {item.label}
                      </span>
                      <span className="font-mono text-xs text-[#C6A76A]">
                        0{i + 1}
                      </span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
