import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Lock, Radio } from 'lucide-react';
import { useState } from 'react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';
import { GitHubIcon } from './BrandIcons';

const CRYPTO_STAGES = [
  { step: '01', name: 'AES-256-GCM', role: 'Authenticated payload encryption' },
  { step: '02', name: 'Blowfish', role: 'Secondary symmetric cipher layer' },
  { step: '03', name: 'ECC Key Wrap', role: 'Asymmetric session key protection' },
  { step: '04', name: 'SHA-256', role: 'Tamper-proof integrity digest' },
  { step: '05', name: 'JWT · MFA · RBAC', role: 'Revocable one-time access control' },
];

function EncryptionPipelineVisual() {
  return (
    <div className="border-t border-[#C6A76A]/35 bg-[#0B0D12] p-6 sm:p-8 lg:border-t-0 lg:border-l">
      <div className="mb-6 flex items-center justify-between">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#E5D2A5] uppercase">
          <Lock className="h-3.5 w-3.5 text-[#C6A76A]" />
          5-Layer Encryption Pipeline
        </span>
        <span className="font-mono text-[11px] text-[#9FA3AD]">10.2 MB/s</span>
      </div>

      <div className="relative space-y-3">
        <div
          aria-hidden="true"
          className="absolute top-5 bottom-5 left-[19px] w-px bg-gradient-to-b from-[#C6A76A]/80 via-[#C6A76A]/35 to-[#C6A76A]/80"
        />

        {CRYPTO_STAGES.map((stage, i) => (
          <motion.div
            key={stage.step}
            initial={{ opacity: 0, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.4 }}
            transition={{ duration: 0.55, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex items-center gap-4 border border-[#F3F0E8]/10 bg-[#111318] px-4 py-3.5 transition-all duration-300 hover:translate-x-1 hover:border-[#C6A76A]/55"
          >
            <span className="relative z-10 flex h-6 w-6 shrink-0 items-center justify-center bg-[#0B0D12] font-mono text-[10px] font-medium text-[#C6A76A] ring-1 ring-[#C6A76A]/55">
              {stage.step}
            </span>
            <div className="min-w-0 flex-1">
              <div className="font-mono text-xs font-medium tracking-[0.08em] text-[#F3F0E8]">
                {stage.name}
              </div>
              <div className="mt-0.5 text-[12px] text-[#9FA3AD]">{stage.role}</div>
            </div>
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#C6A76A]" />
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function BenchmarkVisual() {
  const bars = [
    {
      label: 'API Throughput Gain',
      metric: '+130.5%',
      percent: 92,
      caption: 'Measured improvement under load testing',
    },
    {
      label: 'Workspace Latency Cut',
      metric: '−93.8%',
      percent: 94,
      caption: 'Faster real-time response turnaround',
    },
    {
      label: 'Automated Test Pass Rate',
      metric: '100%',
      percent: 100,
      caption: '153 / 153 backend & frontend tests',
    },
  ];

  return (
    <div className="border-t border-[#C6A76A]/35 bg-[#0B0D12] p-6 sm:p-8 lg:border-t-0 lg:border-l">
      <div className="mb-7 flex items-center justify-between">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#E5D2A5] uppercase">
          <Radio className="h-3.5 w-3.5 text-[#C6A76A]" />
          Measured Benchmarks
        </span>
        <span className="font-mono text-[11px] text-[#9FA3AD]">Verified</span>
      </div>

      <div className="space-y-8">
        {bars.map((bar, i) => (
          <div key={bar.label}>
            <div className="flex items-baseline justify-between gap-4">
              <span className="text-xs font-semibold tracking-[0.16em] text-[#D8D4C9] uppercase">
                {bar.label}
              </span>
              <span className="text-champagne font-display text-3xl font-medium leading-none">
                {bar.metric}
              </span>
            </div>

            <div className="mt-3 h-[3px] w-full overflow-hidden bg-[#F3F0E8]/12">
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 1 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{
                  duration: 1.0,
                  delay: 0.15 + i * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="h-full origin-left bg-gradient-to-r from-[#C6A76A] to-[#E5D2A5]"
                style={{ width: `${bar.percent}%` }}
              />
            </div>

            <p className="mt-2 text-[12.5px] text-[#9FA3AD]">{bar.caption}</p>
          </div>
        ))}
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-2 border-t border-[#F3F0E8]/12 pt-5 font-mono text-[11px] text-[#C8C3B6]">
        <span>WebSockets · JWT · Email OTP</span>
        <span className="text-[#C6A76A]">Refresh Token Rotation</span>
      </div>
    </div>
  );
}

function ProjectSpread({ project }: { project: ProjectItem }) {
  const [expanded, setExpanded] = useState(false);
  const isCrypto = project.architectureVariant === 'crypto';

  return (
    <motion.article
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.18 }}
      transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
      className="border border-[#F3F0E8]/14 bg-[#111318] transition-colors duration-500 hover:border-[#C6A76A]/40"
    >
      {/* Top Meta Bar */}
      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#F3F0E8]/14 px-6 py-4 sm:px-8">
        <div className="flex items-center gap-4">
          <span className="font-mono text-xs font-medium tracking-[0.2em] text-[#C6A76A]">
            CASE {project.index}
          </span>
          <span className="h-3 w-px bg-[#F3F0E8]/20" aria-hidden="true" />
          <span className="text-[11px] font-semibold tracking-[0.22em] text-[#9FA3AD] uppercase">
            {isCrypto ? 'Cryptography & Storage' : 'Real-Time Collaboration'}
          </span>
        </div>

        <a
          href={project.repoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 border border-[#C6A76A]/55 px-4 py-1.5 text-[11px] font-semibold tracking-[0.18em] text-[#E5D2A5] uppercase transition-all duration-300 hover:bg-[#C6A76A] hover:text-[#0B0D12]"
        >
          <GitHubIcon className="h-3.5 w-3.5" />
          <span>View Repository</span>
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      </div>

      {/* Main Split */}
      <div className="grid lg:grid-cols-12">
        <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-7">
          <div>
            <h3 className="font-display text-[clamp(2.8rem,6.2vw,5.2rem)] font-light leading-[0.94] tracking-[0.02em] text-[#F3F0E8]">
              {project.title}
            </h3>
            <p className="mt-3 text-xs font-semibold tracking-[0.24em] text-[#E5D2A5] uppercase">
              {project.tagline}
            </p>
            <p className="mt-6 max-w-2xl text-[15.5px] leading-[1.8] text-[#C4C1B8]">
              {project.summary}
            </p>

            {/* Key Capabilities */}
            <div className="mt-7 flex flex-wrap gap-2">
              {project.capabilities.map((cap) => (
                <span
                  key={cap}
                  className="border border-[#C6A76A]/35 bg-[#C6A76A]/[0.08] px-3 py-1 font-mono text-[11px] text-[#E5D2A5]"
                >
                  {cap}
                </span>
              ))}
            </div>

            {/* Expandable Engineering Highlights */}
            <div className="mt-7">
              <button
                type="button"
                onClick={() => setExpanded((prev) => !prev)}
                aria-expanded={expanded}
                className="inline-flex cursor-pointer items-center gap-2 font-mono text-[11px] font-medium tracking-[0.2em] text-[#E5D2A5] uppercase transition-colors hover:text-[#F3F0E8]"
              >
                <span>{expanded ? 'Hide' : 'Read'} Engineering Highlights</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 text-[#C6A76A] transition-transform duration-300 ${
                    expanded ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence initial={false}>
                {expanded && (
                  <motion.ul
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                    className="overflow-hidden"
                  >
                    <div className="mt-4 space-y-2.5 border-l border-[#C6A76A]/45 pl-4">
                      {project.highlights.map((item) => (
                        <li
                          key={item}
                          className="text-[14px] leading-[1.7] text-[#D8D4C9]"
                        >
                          {item}
                        </li>
                      ))}
                    </div>
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Stack Footer */}
          <div className="mt-9 border-t border-[#F3F0E8]/12 pt-5">
            <span className="block font-mono text-[10.5px] tracking-[0.24em] text-[#9FA3AD] uppercase">
              Technology Stack
            </span>
            <p className="mt-2 text-[14.5px] font-medium text-[#F3F0E8]">
              {project.stack.join('  ·  ')}
            </p>
          </div>
        </div>

        {/* Visual Right Column */}
        <div className="lg:col-span-5">
          {isCrypto ? <EncryptionPipelineVisual /> : <BenchmarkVisual />}
        </div>
      </div>

      {/* Giant Performance Metrics Strip */}
      <div className="grid divide-y divide-[#F3F0E8]/12 border-t border-[#F3F0E8]/14 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {project.metrics.map((metric) => (
          <div key={metric.label} className="px-6 py-6 sm:px-8">
            <div className="text-champagne font-display text-[clamp(2.2rem,3.6vw,3.1rem)] font-medium leading-none">
              {metric.value}
            </div>
            <div className="mt-2 text-xs font-semibold tracking-[0.18em] text-[#F3F0E8] uppercase">
              {metric.label}
            </div>
            <div className="mt-1 text-[13px] text-[#9FA3AD]">{metric.detail}</div>
          </div>
        ))}
      </div>
    </motion.article>
  );
}

export function Projects() {
  return (
    <section
      id="projects"
      className="relative bg-[#111318] px-5 py-24 sm:px-8 md:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="flex items-center justify-between border-b border-[#F3F0E8]/15 pb-5">
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs font-medium tracking-[0.2em] text-[#C6A76A]">
              03
            </span>
            <span className="text-xs font-semibold tracking-[0.26em] text-[#9FA3AD] uppercase">
              Selected Case Studies
            </span>
          </div>
          <span className="hidden font-mono text-xs tracking-[0.18em] text-[#9FA3AD] uppercase sm:inline">
            Verified Repositories
          </span>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2 className="font-display text-[clamp(2.8rem,6vw,5.4rem)] font-light leading-[0.96] text-[#F3F0E8]">
            Featured <span className="italic text-[#E5D2A5]">Projects</span>
          </h2>
          <p className="max-w-md text-[15px] leading-[1.7] text-[#B8B5AC] lg:text-right">
            Flagship systems engineered for cryptographic resilience, real-time
            collaboration, and measurable backend throughput.
          </p>
        </div>

        <div className="mt-14 space-y-12 md:space-y-16">
          {PROJECTS.map((project) => (
            <ProjectSpread key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
