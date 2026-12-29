import { AnimatePresence, motion } from 'framer-motion';
import { Download, ExternalLink, Eye, FileText, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PROFILE } from '../data/portfolio';

export function ResumeSection() {
  const [viewerOpen, setViewerOpen] = useState(false);

  useEffect(() => {
    if (!viewerOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setViewerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [viewerOpen]);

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
          <span className="hidden font-mono text-xs tracking-[0.18em] text-[#4D4942] uppercase sm:inline">
            {PROFILE.resumeDownloadName}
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
              The Complete <span className="italic text-[#7D6234]">Dossier.</span>
            </h2>
            <p className="mt-5 max-w-xl text-[16px] leading-[1.75] text-[#3B3832]">
              Preview my finalized one-page PDF directly in the browser or download a
              copy containing full project benchmarks, technical skills, education,
              and certification details.
            </p>
          </div>

          <div className="flex flex-col gap-3.5 sm:flex-row lg:shrink-0">
            <button
              type="button"
              onClick={() => setViewerOpen(true)}
              className="inline-flex cursor-pointer items-center justify-center gap-2.5 bg-[#0B0D12] px-8 py-4 text-xs font-bold tracking-[0.2em] text-[#F3F0E8] uppercase transition-colors hover:bg-[#1E222B]"
            >
              <Eye className="h-4 w-4" />
              <span>View Resume</span>
            </button>

            <a
              href={PROFILE.resumePath}
              download={PROFILE.resumeDownloadName}
              className="inline-flex items-center justify-center gap-2.5 border border-[#0B0D12] px-8 py-4 text-xs font-bold tracking-[0.2em] text-[#0B0D12] uppercase transition-colors hover:bg-[#0B0D12] hover:text-[#F3F0E8]"
            >
              <Download className="h-4 w-4" />
              <span>Download PDF</span>
            </a>
          </div>
        </motion.div>
      </div>

      {/* Full-Screen Obsidian PDF Viewer Modal */}
      <AnimatePresence>
        {viewerOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setViewerOpen(false)}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#050608]/92 p-3 backdrop-blur-md sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-label="Resume PDF Viewer"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-[88vh] w-full max-w-5xl flex-col overflow-hidden border border-[#C6A76A]/45 bg-[#111318] shadow-[0_40px_120px_rgba(0,0,0,0.95)]"
            >
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#F3F0E8]/14 px-5 py-3.5 text-[#F3F0E8]">
                <div className="flex items-center gap-3">
                  <FileText className="h-4 w-4 text-[#C6A76A]" />
                  <span className="font-mono text-xs tracking-[0.16em]">
                    {PROFILE.resumeDownloadName}
                  </span>
                </div>

                <div className="flex items-center gap-2.5">
                  <a
                    href={PROFILE.resumePath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 border border-[#F3F0E8]/22 px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.16em] text-[#F3F0E8] uppercase hover:border-[#C6A76A] hover:text-[#E5D2A5]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Open Tab</span>
                  </a>
                  <a
                    href={PROFILE.resumePath}
                    download={PROFILE.resumeDownloadName}
                    className="inline-flex items-center gap-1.5 bg-[#C6A76A] px-3.5 py-1.5 text-[11px] font-bold tracking-[0.16em] text-[#0B0D12] uppercase hover:bg-[#E5D2A5]"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Download</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setViewerOpen(false)}
                    aria-label="Close resume viewer"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center border border-[#F3F0E8]/22 text-[#F3F0E8] hover:border-[#C6A76A] hover:text-[#E5D2A5]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="flex-1 bg-[#0B0D12]">
                <object
                  data={`${PROFILE.resumePath}#toolbar=1&view=FitH`}
                  type="application/pdf"
                  className="h-full w-full"
                >
                  <div className="flex h-full flex-col items-center justify-center gap-5 p-8 text-center text-[#F3F0E8]">
                    <p className="font-display text-2xl">
                      Inline PDF preview is unavailable in this browser.
                    </p>
                    <a
                      href={PROFILE.resumePath}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 bg-[#C6A76A] px-6 py-3 text-xs font-bold tracking-[0.18em] text-[#0B0D12] uppercase"
                    >
                      <ExternalLink className="h-4 w-4" />
                      <span>Open Resume PDF</span>
                    </a>
                  </div>
                </object>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
