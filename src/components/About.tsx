import { motion } from 'framer-motion';
import { ENGINEERING_WORKFLOW, PILLARS, PROFILE } from '../data/portfolio';

export function About() {
  return (
    <section
      id="about"
      data-surface="ivory"
      className="relative bg-[#F3F0E8] px-5 py-24 text-[#0B0D12] sm:px-8 md:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Section Eyebrow */}
        <div className="flex items-center justify-between border-b border-[#0B0D12]/18 pb-5">
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs font-medium tracking-[0.2em] text-[#8E6F3A]">
              01
            </span>
            <span className="text-xs font-semibold tracking-[0.26em] text-[#4D4942] uppercase">
              About &amp; Manifesto
            </span>
          </div>
          <span className="hidden font-mono text-xs tracking-[0.18em] text-[#4D4942] uppercase sm:inline">
            {PROFILE.college} · {PROFILE.graduation}
          </span>
        </div>

        {/* Monumental Editorial Manifesto */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="mt-12 grid gap-12 lg:grid-cols-12 lg:gap-16"
        >
          <div className="lg:col-span-8">
            <h2 className="font-display text-[clamp(2.5rem,5.4vw,5.1rem)] font-light leading-[1.04] tracking-[-0.02em] text-[#0B0D12]">
              Engineering software where{' '}
              <span className="font-normal italic text-[#7D6234]">precision</span> is
              architecture — never an afterthought.
            </h2>

            <p className="mt-8 max-w-2xl text-[16px] leading-[1.82] text-[#3B3832] sm:text-[17px]">
              I am <strong className="font-semibold text-[#0B0D12]">{PROFILE.name}</strong>,
              a <strong className="font-semibold text-[#0B0D12]">Computer Science &amp; Engineering</strong>{' '}
              student at {PROFILE.college} specializing in{' '}
              <strong className="font-semibold text-[#0B0D12]">Java backend development</strong>{' '}
              and full-stack systems. Across multi-layer cryptographic storage pipelines
              and real-time collaborative platforms, I focus on building resilient software
              backed by clean architecture, load benchmarks, and automated test suites.
            </p>
          </div>

          {/* Right Bold Typographic Stats */}
          <div className="grid grid-cols-2 gap-8 border-t border-[#0B0D12]/18 pt-8 lg:col-span-4 lg:grid-cols-1 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-12">
            <div>
              <span className="block font-display text-[clamp(3.2rem,5vw,4.5rem)] font-light leading-none text-[#0B0D12]">
                8.3
              </span>
              <span className="mt-2 block text-xs font-semibold tracking-[0.2em] text-[#4D4942] uppercase">
                Cumulative GPA / 10
              </span>
            </div>
            <div className="lg:border-t lg:border-[#0B0D12]/14 lg:pt-7">
              <span className="block font-display text-[clamp(3.2rem,5vw,4.5rem)] font-light leading-none text-[#0B0D12]">
                2027
              </span>
              <span className="mt-2 block text-xs font-semibold tracking-[0.2em] text-[#4D4942] uppercase">
                B.E. Computer Science
              </span>
            </div>
          </div>
        </motion.div>

        {/* Three Clean Horizontal Editorial Pillars */}
        <div className="mt-16 grid gap-10 border-t border-[#0B0D12]/18 pt-12 md:grid-cols-3 md:gap-12">
          {PILLARS.map((pillar, i) => (
            <motion.div
              key={pillar.numeral}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
            >
              <span className="font-display text-2xl italic text-[#7D6234]">
                {pillar.numeral}.
              </span>
              <h3 className="mt-2 font-display text-[28px] font-medium leading-tight text-[#0B0D12]">
                {pillar.title}
              </h3>
              <p className="mt-3 text-[15px] leading-[1.75] text-[#4D4942]">
                {pillar.text}
              </p>
            </motion.div>
          ))}
        </div>

        {/* 4-Step Engineering Process Strip */}
        <div className="mt-16 border-t border-[#0B0D12]/18 pt-10">
          <span className="font-mono text-[11px] font-semibold tracking-[0.24em] text-[#7D6234] uppercase">
            How I Build
          </span>
          <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-[#0B0D12]/14">
            {ENGINEERING_WORKFLOW.map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.35 }}
                transition={{ duration: 0.6, delay: idx * 0.07, ease: [0.22, 1, 0.36, 1] }}
                className="lg:px-7 lg:first:pl-0 lg:last:pr-0"
              >
                <div className="flex items-baseline justify-between">
                  <h4 className="font-display text-2xl font-medium text-[#0B0D12]">
                    {item.title}
                  </h4>
                  <span className="font-mono text-xs text-[#8E6F3A]">{item.step}</span>
                </div>
                <p className="mt-2.5 text-[14px] leading-[1.7] text-[#4D4942]">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
