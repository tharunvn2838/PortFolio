import { ArrowUp } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="overflow-x-clip border-t border-[#F3F0E8]/14 bg-[#0B0D12] px-5 pt-16 pb-10 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-[1440px]">
        {/* Monumental Signature Finale */}
        <div className="border-b border-[#F3F0E8]/12 pb-12 text-center">
          <a
            href="#home"
            className="block font-display text-[clamp(3rem,12vw,11rem)] font-light leading-[0.86] tracking-[0.08em] text-[#F3F0E8]/[0.9] uppercase transition-colors duration-500 hover:text-[#E5D2A5]"
          >
            {PROFILE.name}
          </a>
          <p className="mt-4 font-mono text-[11px] tracking-[0.28em] text-[#C6A76A] uppercase">
            {PROFILE.rolePrimary} · {PROFILE.location}
          </p>
        </div>

        {/* Colophon Row */}
        <div className="mt-8 flex flex-col items-center justify-between gap-6 md:flex-row">
          <ul className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={item.href}
                  className="text-[11px] font-medium tracking-[0.2em] text-[#9FA3AD] transition-colors hover:text-[#E5D2A5]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-5">
            <span className="font-mono text-[11px] text-[#9FA3AD]">
              © 2026 {PROFILE.name}
            </span>
            <a
              href="#home"
              aria-label="Back to top"
              className="inline-flex h-10 w-10 items-center justify-center border border-[#C6A76A]/55 text-[#E5D2A5] transition-colors hover:bg-[#C6A76A] hover:text-[#0B0D12]"
            >
              <ArrowUp className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
