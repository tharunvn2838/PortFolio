import { motion } from 'framer-motion';
import { ArrowUpRight, Award } from 'lucide-react';
import { EDUCATION, PROFILE } from '../data/portfolio';

export function Education() {
  return (
    <section
      id="education"
      className="relative bg-[#0B0D12] px-5 py-24 sm:px-8 md:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-[1440px]">
        <div className="flex items-center justify-between border-b border-[#F3F0E8]/15 pb-5">
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs font-medium tracking-[0.2em] text-[#C6A76A]">
              04
            </span>
            <span className="text-xs font-semibold tracking-[0.26em] text-[#9FA3AD] uppercase">
              Academic Record &amp; Credentials
            </span>
          </div>
          <span className="hidden font-mono text-xs tracking-[0.18em] text-[#9FA3AD] uppercase sm:inline">
            2017 — 2027
          </span>
        </div>

        <h2 className="mt-12 font-display text-[clamp(2.8rem,6vw,5.4rem)] font-light leading-[0.96] text-[#F3F0E8]">
          Education &amp; <span className="italic text-[#E5D2A5]">Certification</span>
        </h2>

        {/* Swiss Editorial Table Rows */}
        <div className="mt-14 divide-y divide-[#F3F0E8]/14 border-y border-[#F3F0E8]/14">
          {EDUCATION.map((item, idx) => (
            <motion.div
              key={item.institution}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="grid gap-4 py-8 transition-colors duration-300 hover:bg-[#111318]/65 md:grid-cols-12 md:items-baseline md:px-4"
            >
              <div className="md:col-span-3">
                <span className="font-display text-2xl italic text-[#C6A76A] sm:text-3xl">
                  {item.period}
                </span>
              </div>
              <div className="md:col-span-5">
                <h3 className="font-display text-[28px] font-normal leading-tight text-[#F3F0E8] sm:text-[32px]">
                  {item.institution}
                  {item.shortName && (
                    <span className="ml-2 text-lg text-[#9FA3AD]">
                      ({item.shortName})
                    </span>
                  )}
                </h3>
                <p className="mt-1.5 text-[14px] text-[#9FA3AD]">{item.location}</p>
              </div>
              <div className="md:col-span-4 md:text-right">
                <p className="text-[15.5px] font-semibold text-[#E5D2A5]">
                  {item.degree}
                </p>
                <p className="mt-1 text-[14px] text-[#C8C3B6]">{item.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certification Highlight Strip */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
          className="mt-14 flex flex-col justify-between gap-8 border border-[#C6A76A]/45 bg-[#111318] p-7 sm:p-10 lg:flex-row lg:items-center"
        >
          <div className="flex items-start gap-5">
            <span className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#C6A76A]/60 text-[#E5D2A5]">
              <Award className="h-5 w-5" />
            </span>
            <div>
              <span className="font-mono text-[11px] font-medium tracking-[0.22em] text-[#C6A76A] uppercase">
                Verified Certification · {PROFILE.certification.issuer}
              </span>
              <h3 className="mt-1.5 font-display text-[clamp(1.75rem,3.2vw,2.5rem)] font-light leading-tight text-[#F3F0E8]">
                {PROFILE.certification.title}
              </h3>
            </div>
          </div>

          <a
            href={PROFILE.certification.verifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 bg-[#C6A76A] px-6 py-3.5 text-xs font-bold tracking-[0.2em] text-[#0B0D12] uppercase transition-colors hover:bg-[#E5D2A5]"
          >
            <span>Verify Credential</span>
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
