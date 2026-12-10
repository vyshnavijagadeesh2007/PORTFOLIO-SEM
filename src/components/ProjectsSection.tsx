import { useEffect, useState } from 'react';
import { ArrowUpRight, Check, Copy, Github, Mail, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/portfolio';
import { ProjectDiagram } from './ProjectDiagrams';
import { ResilientImage } from './ResilientImage';

const CATEGORIES: ProjectCategory[] = [
  'All',
  'AI & ML',
  'NLP',
  'Python',
  'Web App',
];

interface ProjectsSectionProps {
  onNotify?: (msg: string) => void;
}

export function ProjectsSection({ onNotify }: ProjectsSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const filtered =
    selectedCategory === 'All'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === selectedCategory);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeProject]);

  const handleCopyRepo = async (project: ProjectItem) => {
    if (!project.githubUrl) return;
    const command = `git clone ${project.githubUrl}.git`;
    try {
      await navigator.clipboard.writeText(command);
      setCopiedId(project.id);
      onNotify?.(`Copied clone command for ${project.title}.`);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      onNotify?.(`Repository: ${project.githubUrl}`);
    }
  };

  return (
    <section
      id="projects"
      className="border-t border-[rgba(168,180,224,0.1)] bg-[#080D1E]/75 py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="font-mono text-xs text-[#B7A2FF] tabular-nums">
              04 · Projects
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F4F6FD] sm:text-4xl">
              Selected AI, machine learning, and web projects.
            </h2>
            <p className="mt-3 text-[15px] leading-[1.7] text-[#9AA4C4]">
              A curated collection of hands-on builds spanning anomaly detection, natural language processing, Python utilities, campus analytics, and web development. Select any card for a closer overview.
            </p>
          </div>

          {/* Interactive segmented filter bar */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1 self-start rounded-xl border border-[rgba(168,180,224,0.14)] bg-[#0C1226] p-1 lg:self-end"
          >
            {CATEGORIES.map((category) => {
              const isSelected = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setSelectedCategory(category)}
                  className={`min-h-[38px] rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#7A5AF8] text-white'
                      : 'text-[#A0AAC8] hover:text-[#F2F4FB]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Balanced Bento Grid: spans wide if odd total so there's never an orphan blank column */}
        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          {filtered.map((project, idx) => {
            const isOddLastWide =
              filtered.length % 2 === 1 && idx === filtered.length - 1;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.4,
                  delay: Math.min(idx * 0.05, 0.2),
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-[rgba(168,180,224,0.12)] bg-[#0C1226] transition-colors duration-200 hover:border-[rgba(139,107,255,0.45)] ${
                  isOddLastWide
                    ? 'md:col-span-2 md:grid md:grid-cols-12 md:items-stretch'
                    : ''
                }`}
              >
                {/* Visual frame */}
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  aria-label={`Open overview for ${project.title}`}
                  className={`relative block w-full overflow-hidden bg-[#0A1023] text-left cursor-pointer ${
                    isOddLastWide
                      ? 'aspect-[4/3] md:col-span-6 md:aspect-auto md:min-h-[320px]'
                      : 'aspect-[4/3]'
                  }`}
                >
                  {project.image ? (
                    <ResilientImage
                      src={project.image}
                      alt={project.imageAlt}
                      fallbackTitle={project.title}
                      fallbackSubtitle={project.category}
                      className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                    />
                  ) : (
                    <ProjectDiagram
                      type={project.diagramType ?? 'student-analyzer'}
                      className="h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02]"
                    />
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C1226]/70 via-transparent to-transparent"
                  />
                </button>

                {/* Editorial copy, unboxed technology tags, and optional direct GitHub repository link */}
                <div
                  className={`flex flex-1 flex-col justify-between p-6 sm:p-8 ${
                    isOddLastWide ? 'md:col-span-6' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setActiveProject(project)}
                    className="block w-full text-left cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-4 text-xs text-[#8D98BA]">
                      <span>
                        <span className="font-mono text-[#B7A2FF] tabular-nums">
                          {project.number}
                        </span>
                        <span aria-hidden="true" className="mx-2 text-[#525D80]">
                          ·
                        </span>
                        <span>{project.category}</span>
                      </span>
                      <ArrowUpRight
                        className="h-4 w-4 text-[#8D98BA] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#B7A2FF]"
                        aria-hidden="true"
                      />
                    </div>

                    <h3 className="mt-3 font-display text-xl font-semibold leading-snug tracking-tight text-[#F4F6FD] transition-colors duration-150 group-hover:text-white sm:text-2xl">
                      {project.title}
                    </h3>

                    <p className="mt-1.5 text-sm font-medium text-[#C8CEEA]">
                      {project.subtitle}
                    </p>

                    <p className="mt-3.5 text-sm leading-[1.72] text-[#A4AECB]">
                      {project.summary}
                    </p>
                  </button>

                  {/* Clean unboxed technology tag line + repository link when provided */}
                  <div className="mt-7 border-t border-[rgba(168,180,224,0.1)] pt-4">
                    <p className="font-mono text-xs leading-relaxed text-[#B7A2FF]/90">
                      {project.stack.map((tech, tIdx) => (
                        <span key={tech}>
                          <span className="text-[#CFD5EC]">{tech}</span>
                          {tIdx < project.stack.length - 1 && (
                            <span
                              aria-hidden="true"
                              className="mx-2 text-[#8B6BFF]/60"
                            >
                              ·
                            </span>
                          )}
                        </span>
                      ))}
                    </p>

                    {project.githubUrl && (
                      <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(168,180,224,0.08)] pt-3.5">
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex min-w-0 items-center gap-2 text-xs font-medium text-[#B7A2FF] transition-colors duration-150 hover:text-white"
                        >
                          <Github className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          <span className="truncate font-mono">
                            {project.githubUrl.replace(/^https?:\/\//, '')}
                          </span>
                          <ArrowUpRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        </a>

                        <button
                          type="button"
                          onClick={() => setActiveProject(project)}
                          className="text-xs font-medium text-[#A4AECB] transition-colors duration-150 hover:text-[#F4F6FD] whitespace-nowrap cursor-pointer"
                        >
                          Overview
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Project detail modal — shows GitHub link only when project defines one */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setActiveProject(null)}
            className="no-print fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#040610]/85 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 16, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.985 }}
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative my-auto max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[rgba(168,180,224,0.2)] bg-[#0B1024]"
            >
              {/* Modal visual banner */}
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#070B19]">
                {activeProject.image ? (
                  <ResilientImage
                    src={activeProject.image}
                    alt={activeProject.imageAlt}
                    fallbackTitle={activeProject.title}
                    fallbackSubtitle={activeProject.category}
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <ProjectDiagram
                    type={activeProject.diagramType ?? 'student-analyzer'}
                    className="h-full w-full"
                  />
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B1024] via-transparent to-[#040610]/40"
                />
                <button
                  type="button"
                  onClick={() => setActiveProject(null)}
                  aria-label="Close project overview"
                  className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[rgba(255,255,255,0.18)] bg-[#060916]/80 text-[#F2F4FB] backdrop-blur-md transition-colors duration-150 hover:bg-[#141D3D] cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="p-6 sm:p-9">
                <p className="text-xs text-[#9AA4C4]">
                  <span className="font-mono text-[#B7A2FF] tabular-nums">
                    {activeProject.number}
                  </span>
                  <span aria-hidden="true" className="mx-2 text-[#525D80]">
                    ·
                  </span>
                  <span>{activeProject.category}</span>
                </p>

                <h3
                  id="project-modal-title"
                  className="mt-2 font-display text-2xl font-semibold tracking-tight text-[#F4F6FD] sm:text-3xl"
                >
                  {activeProject.title}
                </h3>
                <p className="mt-1.5 text-base text-[#CFD5EC]">
                  {activeProject.summary}
                </p>

                {/* Overview & Approach */}
                <div className="mt-7 grid grid-cols-1 gap-6 border-t border-[rgba(168,180,224,0.12)] pt-6 sm:grid-cols-2">
                  <div>
                    <h4 className="font-display text-sm font-semibold text-[#F2F4FB]">
                      Project Overview
                    </h4>
                    <p className="mt-2 text-sm leading-[1.72] text-[#A4AECB]">
                      {activeProject.overview}
                    </p>
                  </div>
                  <div>
                    <h4 className="font-display text-sm font-semibold text-[#F2F4FB]">
                      Technical Approach
                    </h4>
                    <p className="mt-2 text-sm leading-[1.72] text-[#A4AECB]">
                      {activeProject.approach}
                    </p>
                  </div>
                </div>

                {/* Key capabilities */}
                <div className="mt-7 border-t border-[rgba(168,180,224,0.1)] pt-6">
                  <h4 className="font-display text-sm font-semibold text-[#F2F4FB]">
                    Core Capabilities
                  </h4>
                  <ul className="mt-3 space-y-2.5 text-sm leading-[1.68] text-[#B0B8D4]">
                    {activeProject.highlights.map((item, i) => (
                      <li key={i} className="flex gap-3">
                        <span className="font-mono text-xs text-[#8B6BFF] tabular-nums pt-0.5">
                          0{i + 1}
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Technologies & Actions */}
                <div className="mt-8 flex flex-col gap-5 border-t border-[rgba(168,180,224,0.12)] pt-6 sm:flex-row sm:items-center sm:justify-between">
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[#E4E8F8]">
                      Technologies Used
                    </p>
                    <p className="mt-1 font-mono text-xs text-[#A4AECB]">
                      {activeProject.stack.join(' · ')}
                    </p>
                  </div>

                  {activeProject.githubUrl ? (
                    <div className="flex flex-wrap items-center gap-3 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleCopyRepo(activeProject)}
                        className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[rgba(168,180,224,0.2)] bg-[#101833] px-3.5 py-2 text-xs font-medium text-[#E4E8F8] transition-colors duration-150 hover:border-[#8B6BFF]/60 cursor-pointer whitespace-nowrap"
                      >
                        {copiedId === activeProject.id ? (
                          <Check className="h-3.5 w-3.5 text-[#B7A2FF]" />
                        ) : (
                          <Copy className="h-3.5 w-3.5 text-[#9AA4C4]" />
                        )}
                        <span>
                          {copiedId === activeProject.id ? 'Copied' : 'Copy git clone'}
                        </span>
                      </button>

                      <a
                        href={activeProject.githubUrl}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#7A5AF8] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#8B6BFF] whitespace-nowrap"
                      >
                        <Github className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>View on GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  ) : (
                    <a
                      href="#contact"
                      onClick={() => setActiveProject(null)}
                      className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-2 rounded-lg bg-[#7A5AF8] px-4 py-2 text-xs font-semibold text-white transition-colors duration-150 hover:bg-[#8B6BFF] whitespace-nowrap"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Ask About This Project</span>
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
