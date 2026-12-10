import { useEffect, useState } from 'react';
import { Download, Eye, FileText, Printer, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import {
  EDUCATION,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type AchievementItem,
  type CertificationItem,
} from '../data/portfolio';
import { downloadResumePdf, downloadResumeText } from '../utils/resumePdf';

interface ResumeSectionProps {
  certifications: CertificationItem[];
  achievements: AchievementItem[];
  onNotify: (msg: string) => void;
}

export function ResumeSection({
  certifications,
  achievements,
  onNotify,
}: ResumeSectionProps) {
  const [previewOpen, setPreviewOpen] = useState(false);
  const realCerts = certifications.filter((c) => !c.isPlaceholder);
  const realAchievements = achievements.filter((a) => !a.isPlaceholder);

  useEffect(() => {
    if (!previewOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setPreviewOpen(false);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [previewOpen]);

  const handleDownloadPdf = () => {
    downloadResumePdf(certifications, achievements);
    onNotify(`Downloaded ${PROFILE.resumeFileName}`);
  };

  const handleDownloadTxt = () => {
    downloadResumeText(certifications, achievements);
    onNotify('Downloaded plain-text ATS resume.');
  };

  const handlePrint = () => {
    setPreviewOpen(false);
    setTimeout(() => window.print(), 120);
  };

  return (
    <section
      id="resume"
      className="border-t border-[rgba(168,180,224,0.1)] py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Download summary & controls */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-mono text-xs text-[#B7A2FF] tabular-nums">
                07 · Resume
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F4F6FD] sm:text-4xl">
                One-page engineering curriculum vitae.
              </h2>
              <p className="mt-4 text-[15px] leading-[1.72] text-[#A4AECB]">
                Download a clean, ATS-friendly A4 PDF copy summarizing my education, technical stack, applied AI/ML projects, and verified certifications—ready for internship and academic applications.
              </p>

              <dl className="mt-8 grid grid-cols-2 gap-x-6 gap-y-4 border-y border-[rgba(168,180,224,0.12)] py-5 text-sm">
                <div>
                  <dt className="text-xs text-[#7E89AA]">File Format</dt>
                  <dd className="mt-1 font-mono text-xs font-medium text-[#E8ECF8]">
                    PDF · A4 Single Page
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#7E89AA]">Last Updated</dt>
                  <dd className="mt-1 font-mono text-xs font-medium text-[#E8ECF8] tabular-nums">
                    {PROFILE.resumeUpdated}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#7E89AA]">Filename</dt>
                  <dd className="mt-1 truncate font-mono text-xs text-[#B7A2FF]">
                    {PROFILE.resumeFileName}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs text-[#7E89AA]">Availability</dt>
                  <dd className="mt-1 text-xs font-medium text-[#E8ECF8]">
                    AI/ML Internships
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 flex flex-col gap-3">
              <button
                type="button"
                onClick={handleDownloadPdf}
                className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-lg bg-[#7A5AF8] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#8B6BFF] cursor-pointer sm:w-auto sm:self-start"
              >
                <Download className="h-4 w-4" aria-hidden="true" />
                <span>Download Resume (PDF)</span>
              </button>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs font-medium text-[#A4AECB]">
                <button
                  type="button"
                  onClick={() => setPreviewOpen(true)}
                  className="inline-flex min-h-[36px] items-center gap-1.5 transition-colors duration-150 hover:text-[#F4F6FD] cursor-pointer"
                >
                  <Eye className="h-3.5 w-3.5 text-[#B7A2FF]" aria-hidden="true" />
                  <span>Preview Full Sheet</span>
                </button>
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex min-h-[36px] items-center gap-1.5 transition-colors duration-150 hover:text-[#F4F6FD] cursor-pointer"
                >
                  <Printer className="h-3.5 w-3.5 text-[#B7A2FF]" aria-hidden="true" />
                  <span>Print View</span>
                </button>
                <button
                  type="button"
                  onClick={handleDownloadTxt}
                  className="inline-flex min-h-[36px] items-center gap-1.5 transition-colors duration-150 hover:text-[#F4F6FD] cursor-pointer"
                >
                  <FileText className="h-3.5 w-3.5 text-[#B7A2FF]" aria-hidden="true" />
                  <span>Plain Text (.txt)</span>
                </button>
              </div>
            </div>
          </div>

          {/* Right column: Crisp interactive editorial CV preview sheet */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="h-full rounded-2xl border border-[rgba(168,180,224,0.16)] bg-[#0C1226] p-7 sm:p-9">
              {/* Document Header */}
              <div className="flex flex-col gap-1 border-b border-[rgba(168,180,224,0.14)] pb-5 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#F4F6FD]">
                    {PROFILE.fullName}
                  </h3>
                  <p className="text-sm text-[#B7A2FF]">{PROFILE.role}</p>
                </div>
                <div className="text-xs text-[#8D98BA] sm:text-right">
                  <p>{PROFILE.email}</p>
                  <p className="mt-0.5">{PROFILE.location}</p>
                </div>
              </div>

              {/* Education snapshot */}
              <div className="mt-5 border-b border-[rgba(168,180,224,0.1)] pb-5">
                <p className="font-mono text-xs text-[#8B6BFF]">Education</p>
                <div className="mt-2 flex flex-col justify-between gap-1 sm:flex-row sm:items-baseline">
                  <p className="text-sm font-medium text-[#ECEFFD]">
                    {EDUCATION[0].degree} · {EDUCATION[0].branch}
                  </p>
                </div>
                <p className="mt-1 text-xs text-[#8590B2]">
                  {EDUCATION[0].institution}, {EDUCATION[0].location} · {EDUCATION[0].status}
                </p>
              </div>

              {/* Core skills snapshot */}
              <div className="mt-5 border-b border-[rgba(168,180,224,0.1)] pb-5">
                <p className="font-mono text-xs text-[#8B6BFF]">Technical Skills</p>
                <div className="mt-2.5 space-y-1.5 text-xs leading-relaxed">
                  {SKILL_GROUPS.map((group) => (
                    <p key={group.id} className="text-[#A4AECB]">
                      <span className="font-medium text-[#E4E8F8]">
                        {group.title}:{' '}
                      </span>
                      {group.skills.map((s) => s.name).join(' · ')}
                    </p>
                  ))}
                </div>
              </div>

              {/* Selected projects snapshot */}
              <div className="mt-5 border-b border-[rgba(168,180,224,0.1)] pb-5">
                <p className="font-mono text-xs text-[#8B6BFF]">Selected Projects</p>
                <ul className="mt-2.5 space-y-2.5">
                  {PROJECTS.map((proj) => (
                    <li
                      key={proj.id}
                      className="flex flex-col justify-between gap-0.5 sm:flex-row sm:items-baseline"
                    >
                      <span className="text-sm text-[#E4E8F8]">
                        <span className="font-medium">{proj.title}</span>
                      </span>
                      <span className="font-mono text-xs text-[#B7A2FF] shrink-0">
                        {proj.category}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Certifications & Achievements snapshot */}
              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <div className="space-y-1">
                  <p className="font-mono text-xs text-[#8B6BFF]">
                    Certifications &amp; Achievements
                  </p>
                  <p className="text-xs leading-relaxed text-[#A4AECB]">
                    {realCerts.length > 0
                      ? realCerts.map((c) => c.title).join(' · ')
                      : '[Add certifications in section 05 to populate automatically]'}
                  </p>
                  {realAchievements.length > 0 && (
                    <p className="text-xs leading-relaxed text-[#8D98BA]">
                      {realAchievements.map((a) => a.title).join(' · ')}
                    </p>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => setPreviewOpen(true)}
                  className="self-start text-xs font-medium text-[#B7A2FF] underline-offset-4 hover:underline whitespace-nowrap shrink-0 cursor-pointer sm:self-end"
                >
                  Open full preview
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Full White Paper A4 Resume Preview Modal */}
      <AnimatePresence>
        {previewOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="resume-preview-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setPreviewOpen(false)}
            className="no-print fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#040610]/88 p-4 backdrop-blur-sm sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.985 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="my-auto flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[rgba(168,180,224,0.2)] bg-[#0B1024]"
            >
              {/* Modal toolbar */}
              <div className="flex items-center justify-between gap-4 border-b border-[rgba(168,180,224,0.14)] px-6 py-4">
                <span
                  id="resume-preview-title"
                  className="truncate font-mono text-xs text-[#CFD5EC]"
                >
                  {PROFILE.resumeFileName}
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handleDownloadPdf}
                    className="inline-flex min-h-[36px] items-center gap-1.5 rounded-lg bg-[#7A5AF8] px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-[#8B6BFF] cursor-pointer whitespace-nowrap"
                  >
                    <Download className="h-3.5 w-3.5" />
                    <span>Download PDF</span>
                  </button>
                  <button
                    type="button"
                    onClick={handlePrint}
                    className="hidden sm:inline-flex min-h-[36px] items-center gap-1.5 rounded-lg border border-[rgba(168,180,224,0.22)] px-3 py-1.5 text-xs font-medium text-[#E4E8F8] hover:bg-[#141D3D] cursor-pointer whitespace-nowrap"
                  >
                    <Printer className="h-3.5 w-3.5" />
                    <span>Print</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setPreviewOpen(false)}
                    aria-label="Close resume preview"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg text-[#A0AAC8] hover:bg-[#141D3D] hover:text-white cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Clean crisp white paper view */}
              <div className="overflow-y-auto bg-[#151C36] p-4 sm:p-8">
                <div className="mx-auto max-w-[680px] rounded-md bg-white p-7 text-[#111827] shadow-lg sm:p-10">
                  <div className="border-b border-[#D8DDE8] pb-4">
                    <h4 className="font-display text-2xl font-bold text-[#0F172A]">
                      {PROFILE.fullName}
                    </h4>
                    <p className="text-sm font-medium text-[#5B3EE4]">
                      {PROFILE.role}
                    </p>
                    <p className="mt-1.5 text-xs text-[#475569]">
                      {PROFILE.email} · {PROFILE.linkedinHandle} · {PROFILE.githubHandle} ·{' '}
                      {PROFILE.location}
                    </p>
                  </div>

                  <div className="mt-4">
                    <p className="text-xs leading-relaxed text-[#334155]">
                      Undergraduate AI &amp; Machine Learning engineering student with strong foundations in Python, supervised and deep learning, SQL databases, C programming, and responsive web development. Seeking internship opportunities to apply machine learning and clean software engineering to real-world problems.
                    </p>
                  </div>

                  <div className="mt-5">
                    <h5 className="border-b border-[#DDD6FE] pb-1 text-xs font-bold tracking-wide text-[#5B3EE4]">
                      Education
                    </h5>
                    <div className="mt-2.5 space-y-2.5">
                      {EDUCATION.map((edu) => (
                        <div key={edu.id}>
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <p className="text-xs font-semibold text-[#0F172A]">
                              {edu.degree} — {edu.branch}
                            </p>
                            <span className="text-[11px] font-medium text-[#5B3EE4] shrink-0">
                              {edu.status}
                            </span>
                          </div>
                          <p className="text-[11px] text-[#475569]">
                            {edu.institution}, {edu.location}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5">
                    <h5 className="border-b border-[#DDD6FE] pb-1 text-xs font-bold tracking-wide text-[#5B3EE4]">
                      Technical Skills
                    </h5>
                    <div className="mt-2 space-y-1 text-xs leading-relaxed text-[#334155]">
                      {SKILL_GROUPS.map((group) => (
                        <p key={group.id}>
                          <span className="font-semibold text-[#0F172A]">
                            {group.title}:{' '}
                          </span>
                          {group.skills.map((s) => s.name).join(', ')}
                        </p>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5">
                    <h5 className="border-b border-[#DDD6FE] pb-1 text-xs font-bold tracking-wide text-[#5B3EE4]">
                      Projects
                    </h5>
                    <div className="mt-2.5 space-y-3">
                      {PROJECTS.map((proj) => (
                        <div key={proj.id}>
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <p className="text-xs font-semibold text-[#0F172A]">
                              {proj.title}
                            </p>
                            <span className="text-[11px] font-medium text-[#5B3EE4] shrink-0">
                              {proj.stack.slice(0, 4).join(' · ')}
                            </span>
                          </div>
                          <p className="mt-0.5 text-[11px] leading-relaxed text-[#334155]">
                            {proj.summary}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-5">
                    <h5 className="border-b border-[#DDD6FE] pb-1 text-xs font-bold tracking-wide text-[#5B3EE4]">
                      Certifications
                    </h5>
                    {realCerts.length > 0 ? (
                      <ul className="mt-2 space-y-1 text-[11px] text-[#334155]">
                        {realCerts.map((c) => (
                          <li key={c.id} className="flex justify-between gap-4">
                            <span>
                              <span className="font-semibold text-[#0F172A]">
                                {c.title}
                              </span>{' '}
                              — {c.platform}
                            </span>
                            <span className="font-mono text-[#64748B] tabular-nums shrink-0">
                              {c.completionDate}
                            </span>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-2 text-[11px] italic text-[#64748B]">
                        [Add your completed certifications in the Certifications section to include them here.]
                      </p>
                    )}
                  </div>

                  <div className="mt-5">
                    <h5 className="border-b border-[#DDD6FE] pb-1 text-xs font-bold tracking-wide text-[#5B3EE4]">
                      Achievements
                    </h5>
                    {realAchievements.length > 0 ? (
                      <ul className="mt-2 space-y-1.5 text-[11px] text-[#334155]">
                        {realAchievements.map((a) => (
                          <li key={a.id}>
                            <div className="flex justify-between gap-4">
                              <span>
                                <span className="font-semibold text-[#0F172A]">
                                  {a.title}
                                </span>{' '}
                                — {a.organization}
                              </span>
                              <span className="font-mono text-[#64748B] tabular-nums shrink-0">
                                {a.date}
                              </span>
                            </div>
                            <p className="text-[10.5px] text-[#475569]">
                              {a.description}
                            </p>
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <p className="mt-2 text-[11px] italic text-[#64748B]">
                        [Add your academic achievements, awards, and accomplishments in the Achievements section.]
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
