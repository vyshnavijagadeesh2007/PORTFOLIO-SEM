import { GraduationCap } from 'lucide-react';
import { motion } from 'motion/react';
import { EDUCATION } from '../data/portfolio';

export function EducationSection() {
  const edu = EDUCATION[0];

  return (
    <section
      id="education"
      className="border-t border-[rgba(168,180,224,0.1)] bg-[#080D1E]/75 py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs text-[#B7A2FF] tabular-nums">
            02 · Education
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F4F6FD] sm:text-4xl">
            Academic foundation in mathematics, algorithms, and AI.
          </h2>
          <p className="mt-3 text-[15px] leading-[1.7] text-[#9AA4C4]">
            Engineering studies pairing machine learning fundamentals with practical programming in Python, C, SQL, and web technologies.
          </p>
        </div>

        {/* Clean single-elevation architectural feature card */}
        <motion.article
          initial={{ opacity: 0, y: 14 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="mt-12 overflow-hidden rounded-2xl border border-[rgba(168,180,224,0.14)] bg-[#0C1226]"
        >
          {/* Subtle top violet accent hairline */}
          <div
            aria-hidden="true"
            className="h-px w-full bg-gradient-to-r from-transparent via-[#8B6BFF]/60 to-transparent"
          />

          <div className="p-7 sm:p-10 lg:p-12">
            {/* Primary degree header */}
            <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-2xl">
                <div className="flex items-center gap-2.5 text-sm font-medium text-[#B7A2FF]">
                  <GraduationCap className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>
                    {edu.institution}, {edu.location}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-semibold tracking-tight text-[#F4F6FD] sm:text-3xl">
                  {edu.degree}
                </h3>

                <p className="mt-1.5 text-base font-medium text-[#D2D7EE] sm:text-lg">
                  {edu.branch}
                </p>
              </div>

              <div className="lg:text-right shrink-0">
                <p className="text-xs text-[#7E89AA]">Current Status</p>
                <p className="mt-1 text-sm font-medium text-[#E8ECF8]">
                  {edu.status}
                </p>
              </div>
            </div>

            {/* Structured hairline-divided metadata strip */}
            <dl className="mt-9 grid grid-cols-1 gap-6 border-y border-[rgba(168,180,224,0.12)] py-6 sm:grid-cols-2 lg:grid-cols-4">
              <div>
                <dt className="text-xs text-[#7E89AA]">College</dt>
                <dd className="mt-1.5 text-sm font-medium text-[#F2F4FB]">
                  {edu.institution}, {edu.location}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#7E89AA]">Degree</dt>
                <dd className="mt-1.5 text-sm font-medium text-[#F2F4FB]">
                  {edu.degree}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#7E89AA]">Branch</dt>
                <dd className="mt-1.5 text-sm font-medium text-[#F2F4FB]">
                  {edu.branch}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-[#7E89AA]">Status</dt>
                <dd className="mt-1.5 text-sm font-medium text-[#B7A2FF]">
                  {edu.status}
                </dd>
              </div>
            </dl>

            {/* Narrative + 3 clean academic focus columns */}
            <div className="mt-8">
              <p className="max-w-[70ch] text-[15px] leading-[1.75] text-[#A4AECB]">
                {edu.description}
              </p>

              <div className="mt-8 grid grid-cols-1 gap-8 border-t border-[rgba(168,180,224,0.1)] pt-8 md:grid-cols-3">
                {edu.academicFocus.map((item) => (
                  <div key={item.index}>
                    <span className="font-mono text-xs text-[#8B6BFF] tabular-nums">
                      {item.index}
                    </span>
                    <h4 className="mt-2 font-display text-base font-semibold text-[#F2F4FB]">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-[1.68] text-[#9AA4C4]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Clean unboxed coursework line */}
            <div className="mt-8 border-t border-[rgba(168,180,224,0.1)] pt-5 text-xs leading-relaxed text-[#8994B5]">
              <span className="font-medium text-[#CFD5EC]">
                Relevant Coursework:{' '}
              </span>
              {edu.coursework.join(' · ')}
            </div>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
