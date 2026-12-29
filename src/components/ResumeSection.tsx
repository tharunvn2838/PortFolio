import { motion } from 'framer-motion';
import { Clock, Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export function ResumeSection() {
  const requestMailHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    'Resume Request — THARUN V N',
  )}&body=${encodeURIComponent(
    'Hi Tharun,\n\nCould you please share your latest resume?\n\nBest regards,',
  )}`;

  return (
    <section
      id="resume"
      data-surface="ivory"
      className="relative bg-[#F3F0E8] px-5 py-24 text-[#0B0D12] sm:px-8 md:py-28 lg:px-12"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#0B0D12]/18 pb-5">
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs font-medium tracking-[0.2em] text-[#8E6F3A]">
              05
            </span>
            <span className="text-xs font-semibold tracking-[0.26em] text-[#4D4942] uppercase">
              Curriculum Vitae
            </span>
          </div>

          <span className="inline-flex items-center gap-2 border border-[#8E6F3A]/45 bg-[#8E6F3A]/[0.08] px-3 py-1 font-mono text-[10.5px] font-medium tracking-[0.18em] text-[#7D6234] uppercase">
            <span className="h-1.5 w-1.5 rounded-full bg-[#8E6F3A]" aria-hidden="true" />
            Update Pending
          </span>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 flex flex-col justify-between gap-10 lg:flex-row lg:items-end"
        >
          <div className="max-w-3xl">
            <h2 className="font-display text-[clamp(2.8rem,6vw,5.4rem)] font-light leading-[0.95] text-[#0B0D12]">
              The Updated <span className="italic text-[#7D6234]">Dossier</span>
              <br />
              is on the way.
            </h2>
            <p className="mt-5 max-w-xl text-[16px] leading-[1.75] text-[#3B3832]">
              The PDF is temporarily paused while the final edition is updated with
              this portfolio link. Check back shortly for the direct viewer and
              download, or request an immediate copy by email.
            </p>
          </div>

          <div className="flex flex-col gap-3.5 sm:flex-row lg:shrink-0">
            <span
              aria-disabled="true"
              className="inline-flex cursor-not-allowed items-center justify-center gap-2.5 border border-[#0B0D12]/25 bg-[#0B0D12]/[0.04] px-7 py-4 text-xs font-bold tracking-[0.2em] text-[#4D4942] uppercase"
            >
              <Clock className="h-4 w-4" />
              <span>PDF Pending</span>
            </span>

            <a
              href={requestMailHref}
              className="inline-flex items-center justify-center gap-2.5 bg-[#0B0D12] px-8 py-4 text-xs font-bold tracking-[0.2em] text-[#F3F0E8] uppercase transition-colors hover:bg-[#1E222B]"
            >
              <Mail className="h-4 w-4" />
              <span>Request Copy</span>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
