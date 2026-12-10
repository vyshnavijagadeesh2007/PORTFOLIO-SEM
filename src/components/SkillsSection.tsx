import { useState, type ComponentType } from 'react';
import {
  Braces,
  BrainCircuit,
  Code2,
  Cpu,
  Database,
  FileCode2,
  GitBranch,
  Github,
  Globe,
  MessageSquareText,
  Network,
  Palette,
  Server,
  SquareCode,
  Table2,
  Terminal,
  Wrench,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  SKILL_GROUPS,
  SKILLS,
  type SkillCategory,
  type SkillGroupIconKey,
  type SkillIconKey,
} from '../data/portfolio';

type IconComponent = ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;

const GROUP_ICONS: Record<SkillGroupIconKey, IconComponent> = {
  languages: Code2,
  web: Globe,
  database: Database,
  'ai-ml': BrainCircuit,
  tools: Wrench,
};

const SKILL_ICONS: Record<SkillIconKey, IconComponent> = {
  python: Terminal,
  c: Cpu,
  html: FileCode2,
  css: Palette,
  javascript: Braces,
  sql: Table2,
  mysql: Server,
  ml: Network,
  nlp: MessageSquareText,
  git: GitBranch,
  github: Github,
  vscode: SquareCode,
};

const FILTER_OPTIONS: { id: SkillCategory; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'languages', label: 'Languages' },
  { id: 'web', label: 'Web Dev' },
  { id: 'database', label: 'Database' },
  { id: 'ai-ml', label: 'AI & ML' },
  { id: 'tools', label: 'Tools' },
];

export function SkillsSection() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory>('all');

  const activeGroup =
    activeCategory === 'all'
      ? null
      : SKILL_GROUPS.find((g) => g.id === activeCategory) ?? null;

  return (
    <section
      id="skills"
      className="border-t border-[rgba(168,180,224,0.1)] py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="font-mono text-xs text-[#B7A2FF] tabular-nums">
              03 · Technical Skills
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F4F6FD] sm:text-4xl">
              Languages, web technologies, databases, and AI tools.
            </h2>
            <p className="mt-3 text-[15px] leading-[1.7] text-[#9AA4C4]">
              Organized across five core areas of my undergraduate engineering toolkit—from programming fundamentals and databases to machine learning and developer tools.
            </p>
          </div>

          {/* Interactive segmented filter bar */}
          <div
            role="tablist"
            aria-label="Filter technical skills by category"
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-xl border border-[rgba(168,180,224,0.14)] bg-[#0C1226] p-1 lg:self-end"
          >
            {FILTER_OPTIONS.map((option) => {
              const selected = activeCategory === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => setActiveCategory(option.id)}
                  className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    selected
                      ? 'bg-[#7A5AF8] text-white'
                      : 'text-[#A0AAC8] hover:text-[#F2F4FB]'
                  }`}
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* All view: Balanced 12-col editorial Bento of all 5 category cards (3 on top, 2 wide on bottom) */}
        {activeCategory === 'all' ? (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12">
            {SKILL_GROUPS.map((group, idx) => {
              const GroupIcon = GROUP_ICONS[group.iconKey];
              const isBottomWide = idx >= 3;
              const colSpan = isBottomWide
                ? 'lg:col-span-6'
                : 'lg:col-span-4';

              return (
                <motion.article
                  key={group.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.38,
                    delay: idx * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`flex flex-col rounded-2xl border border-[rgba(168,180,224,0.12)] bg-[#0C1226] p-6 transition-colors duration-200 hover:border-[rgba(139,107,255,0.4)] sm:p-7 ${colSpan} ${
                    idx === 4 ? 'md:col-span-2 lg:col-span-6' : ''
                  }`}
                >
                  {/* Category Header */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex items-center gap-3.5">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#141C3A] text-[#B7A2FF]">
                        <GroupIcon className="h-5 w-5" aria-hidden />
                      </div>
                      <div>
                        <p className="font-mono text-xs text-[#8B6BFF] tabular-nums">
                          {group.index} · {group.skills.length}{' '}
                          {group.skills.length === 1 ? 'skill' : 'skills'}
                        </p>
                        <h3 className="mt-0.5 font-display text-lg font-semibold tracking-tight text-[#F4F6FD]">
                          {group.title}
                        </h3>
                      </div>
                    </div>
                  </div>

                  <p className="mt-3 text-xs leading-relaxed text-[#8D98BA]">
                    {group.subtitle}
                  </p>

                  <div
                    aria-hidden="true"
                    className="mt-5 h-px w-full bg-gradient-to-r from-[#8B6BFF]/45 via-[rgba(168,180,224,0.12)] to-transparent"
                  />

                  {/* Clean hairline-divided skill items with icons — zero nested boxes or fake percentages */}
                  <ul
                    className={`mt-2 flex-1 ${
                      isBottomWide && group.skills.length === 3
                        ? 'grid grid-cols-1 divide-y divide-[rgba(168,180,224,0.08)] sm:grid-cols-3 sm:gap-6 sm:divide-y-0 sm:pt-4'
                        : isBottomWide && group.skills.length === 2
                          ? 'grid grid-cols-1 divide-y divide-[rgba(168,180,224,0.08)] sm:grid-cols-2 sm:gap-6 sm:divide-y-0 sm:pt-4'
                          : 'divide-y divide-[rgba(168,180,224,0.08)]'
                    }`}
                  >
                    {group.skills.map((skill) => {
                      const SkillIcon = SKILL_ICONS[skill.iconKey];
                      return (
                        <li
                          key={skill.id}
                          className={`flex items-start gap-3.5 ${
                            isBottomWide ? 'py-4 sm:flex-col sm:gap-2.5 sm:py-1' : 'py-4'
                          }`}
                        >
                          <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#111834] text-[#C4B5FD]">
                            <SkillIcon className="h-4 w-4" aria-hidden />
                          </div>
                          <div className="min-w-0">
                            <p className="font-display text-base font-semibold text-[#F2F4FB]">
                              {skill.name}
                            </p>
                            <p className="mt-0.5 text-xs leading-[1.6] text-[#9AA4C4]">
                              {skill.summary}
                            </p>
                          </div>
                        </li>
                      );
                    })}
                  </ul>
                </motion.article>
              );
            })}
          </div>
        ) : (
          /* Filtered single-category view: crisp individual skill cards */
          activeGroup && (
            <div className="mt-12">
              <div className="mb-6 flex flex-wrap items-baseline justify-between gap-2 text-xs text-[#8D98BA]">
                <span>
                  <span className="font-medium text-[#E4E8F8]">
                    {activeGroup.title}
                  </span>
                  <span aria-hidden="true" className="mx-2 text-[#525D80]">
                    ·
                  </span>
                  <span>{activeGroup.subtitle}</span>
                </span>
                <span className="font-mono tabular-nums text-[#B7A2FF]">
                  {activeGroup.skills.length} skills
                </span>
              </div>

              <div
                className={`grid grid-cols-1 gap-6 ${
                  activeGroup.skills.length === 2
                    ? 'md:grid-cols-2'
                    : 'md:grid-cols-3'
                }`}
              >
                {activeGroup.skills.map((skill, idx) => {
                  const SkillIcon = SKILL_ICONS[skill.iconKey];
                  return (
                    <motion.article
                      key={skill.id}
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: 0.28,
                        delay: idx * 0.04,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="flex flex-col justify-between rounded-2xl border border-[rgba(168,180,224,0.14)] bg-[#0C1226] p-7 transition-colors duration-200 hover:border-[rgba(139,107,255,0.45)]"
                    >
                      <div>
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#141C3A] text-[#B7A2FF]">
                            <SkillIcon className="h-5 w-5" aria-hidden />
                          </div>
                          <span className="text-xs text-[#8D98BA]">
                            {skill.categoryLabel}
                          </span>
                        </div>

                        <h3 className="mt-5 font-display text-2xl font-semibold tracking-tight text-[#F4F6FD]">
                          {skill.name}
                        </h3>

                        <div
                          aria-hidden="true"
                          className="mt-4 h-px w-full bg-gradient-to-r from-[#8B6BFF]/45 via-[rgba(168,180,224,0.12)] to-transparent"
                        />

                        <p className="mt-4 text-sm leading-[1.7] text-[#A4AECB]">
                          {skill.summary}
                        </p>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            </div>
          )
        )}

        {/* Quiet unboxed summary line */}
        <div className="mt-10 flex flex-col gap-2 border-t border-[rgba(168,180,224,0.1)] pt-6 text-xs text-[#8994B5] sm:flex-row sm:items-center sm:justify-between">
          <p>
            <span className="font-medium text-[#CFD5EC]">All Categories: </span>
            {SKILL_GROUPS.map((g) => g.title).join(' · ')}
          </p>
          <p className="font-mono tabular-nums text-[#7C87A8]">
            {SKILLS.length} technologies across {SKILL_GROUPS.length} categories
          </p>
        </div>
      </div>
    </section>
  );
}
