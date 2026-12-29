import { AnimatePresence, motion } from 'framer-motion';
import { useState } from 'react';
import { CORE_FOUNDATIONS, SKILL_GROUPS } from '../data/portfolio';

type FilterId = 'all' | 'backend' | 'frontend' | 'data' | 'devops';

const FILTERS: Array<{ id: FilterId; label: string }> = [
  { id: 'all', label: 'All Disciplines' },
  { id: 'backend', label: 'Backend & Languages' },
  { id: 'frontend', label: 'Frontend' },
  { id: 'data', label: 'Data & Testing' },
  { id: 'devops', label: 'DevOps & Systems' },
];

export function Skills() {
  const [hoveredIdx, setHoveredIdx] = useState<number | null>(null);
  const [activeFilter, setActiveFilter] = useState<FilterId>('all');

  const visibleGroups =
    activeFilter === 'all'
      ? SKILL_GROUPS
      : SKILL_GROUPS.filter((g) => g.filterKey === activeFilter);

  return (
    <section
      id="skills"
      className="relative bg-[#0B0D12] px-5 py-24 sm:px-8 md:py-32 lg:px-12"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#F3F0E8]/15 pb-5">
          <div className="flex items-center gap-4">
            <span className="font-mono text-xs font-medium tracking-[0.2em] text-[#C6A76A]">
              02
            </span>
            <span className="text-xs font-semibold tracking-[0.26em] text-[#9FA3AD] uppercase">
              Technical Arsenal
            </span>
          </div>
          <span className="hidden font-mono text-xs tracking-[0.18em] text-[#9FA3AD] uppercase sm:inline">
            24 Core Technologies
          </span>
        </div>

        <div className="mt-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <h2 className="font-display text-[clamp(2.8rem,6vw,5.4rem)] font-light leading-[0.96] text-[#F3F0E8]">
            Skills &amp; <span className="italic text-[#E5D2A5]">Craft</span>
          </h2>
          <p className="max-w-md text-[15px] leading-[1.7] text-[#B8B5AC] lg:text-right">
            A balanced computer science toolkit built around Java backends,
            relational persistence, automated verification, and modern interfaces.
          </p>
        </div>

        {/* Interactive Filter Bar */}
        <div
          role="tablist"
          aria-label="Filter technical skills by category"
          className="mt-10 flex flex-wrap gap-x-7 gap-y-3 border-b border-[#F3F0E8]/14 pb-4"
        >
          {FILTERS.map((filter) => {
            const isSelected = activeFilter === filter.id;
            return (
              <button
                key={filter.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  setActiveFilter(filter.id);
                  setHoveredIdx(null);
                }}
                className={`relative cursor-pointer pb-2 text-xs font-semibold tracking-[0.18em] uppercase transition-colors ${
                  isSelected
                    ? 'text-[#E5D2A5]'
                    : 'text-[#9FA3AD] hover:text-[#F3F0E8]'
                }`}
              >
                {filter.label}
                {isSelected && (
                  <motion.span
                    layoutId="skill-filter-line"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-x-0 -bottom-[17px] h-[2px] bg-[#C6A76A]"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Full-Width Interactive Hairline Bands */}
        <div className="divide-y divide-[#F3F0E8]/14 border-b border-[#F3F0E8]/14">
          <AnimatePresence mode="popLayout">
            {visibleGroups.map((group, idx) => {
              const isDimmed = hoveredIdx !== null && hoveredIdx !== idx;
              const isActive = hoveredIdx === idx;
              return (
                <motion.div
                  key={group.category}
                  layout
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className={`grid gap-5 py-7 transition-opacity duration-300 md:grid-cols-12 md:items-center md:py-9 ${
                    isDimmed ? 'opacity-40' : 'opacity-100'
                  }`}
                >
                  <div className="flex items-baseline gap-5 md:col-span-5">
                    <span
                      className={`font-mono text-xs tracking-[0.2em] transition-colors ${
                        isActive ? 'text-[#E5D2A5]' : 'text-[#C6A76A]'
                      }`}
                    >
                      {group.index}
                    </span>
                    <h3
                      className={`font-display text-[clamp(2rem,3.4vw,3rem)] font-light leading-none transition-all duration-300 ${
                        isActive ? 'translate-x-2 italic text-[#E5D2A5]' : 'text-[#F3F0E8]'
                      }`}
                    >
                      {group.category}
                    </h3>
                  </div>

                  <div className="flex flex-wrap items-center gap-x-5 gap-y-2 md:col-span-6">
                    {group.items.map((skill, i) => (
                      <span
                        key={skill}
                        className="inline-flex items-center gap-5 text-[15px] font-medium text-[#D8D4C9] sm:text-[16px]"
                      >
                        <span className={isActive ? 'text-[#F3F0E8]' : ''}>{skill}</span>
                        {i < group.items.length - 1 && (
                          <span
                            className="h-1 w-1 rounded-full bg-[#C6A76A]/65"
                            aria-hidden="true"
                          />
                        )}
                      </span>
                    ))}
                  </div>

                  <div className="hidden text-right font-mono text-xs text-[#9FA3AD] md:col-span-1 md:block">
                    0{group.items.length}
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Core CS Strip */}
        <div className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-baseline sm:justify-between">
          <span className="font-mono text-xs font-medium tracking-[0.22em] text-[#C6A76A] uppercase">
            Computer Science Core
          </span>
          <p className="text-[14px] text-[#B8B5AC] sm:text-right">
            {CORE_FOUNDATIONS.join('  ·  ')}
          </p>
        </div>
      </div>
    </section>
  );
}
