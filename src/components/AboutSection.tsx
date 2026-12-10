import { motion } from 'motion/react';
import { ABOUT_PARAGRAPHS, FOCUS_AREAS, PROFILE } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

export function AboutSection() {
  return (
    <section id="about" className="py-24 lg:py-28">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs text-[#B7A2FF] tabular-nums">
              01 · About Me
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F4F6FD] sm:text-4xl">
              Curious about how machines learn and how software works.
            </h2>
          </div>
        </div>

        {/* 2-column split: workspace visual + narrative */}
        <div className="mt-12 grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.figure
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:col-span-5"
          >
            <div className="relative flex-1 overflow-hidden rounded-2xl border border-[rgba(168,180,224,0.12)] bg-[#0C1226] aspect-[4/3] lg:aspect-auto">
              <ResilientImage
                src={PROFILE.aboutImage}
                alt="Evening engineering study desk with laptop and notebook"
                fallbackTitle="Study & Experimentation"
                fallbackSubtitle="Notes, mathematics, and code"
                className="h-full w-full object-cover"
              />
            </div>
            <figcaption className="mt-3 flex items-center justify-between text-xs text-[#7E89AA]">
              <span>Engineering study &amp; AI exploration</span>
              <span>REVA University, Bengaluru</span>
            </figcaption>
          </motion.figure>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between gap-6 lg:col-span-7"
          >
            <div className="space-y-5 text-[15px] leading-[1.78] text-[#B0B8D4] sm:text-base">
              {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={`max-w-[68ch] ${
                    paragraph.startsWith('[')
                      ? 'text-[#8F9ABB] italic'
                      : 'text-[#B0B8D4]'
                  }`}
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <div className="mt-2 grid grid-cols-1 gap-x-8 gap-y-4 border-t border-[rgba(168,180,224,0.12)] pt-6 text-sm sm:grid-cols-3">
              <div>
                <p className="text-xs text-[#7E89AA]">Degree</p>
                <p className="mt-1 font-medium text-[#E8ECF8]">
                  {PROFILE.degreeShort}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#7E89AA]">Location</p>
                <p className="mt-1 font-medium text-[#E8ECF8]">
                  {PROFILE.location}
                </p>
              </div>
              <div>
                <p className="text-xs text-[#7E89AA]">Institution</p>
                <p className="mt-1 font-medium text-[#E8ECF8]">
                  {PROFILE.collegeShort}
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Hairline-separated 4-column focus grid */}
        <div className="mt-16 grid grid-cols-1 gap-8 border-t border-[rgba(168,180,224,0.12)] pt-12 sm:grid-cols-2 lg:grid-cols-4">
          {FOCUS_AREAS.map((area) => (
            <div key={area.number} className="flex flex-col">
              <span className="font-mono text-xs text-[#8B6BFF] tabular-nums">
                {area.number}
              </span>
              <h3 className="mt-2.5 font-display text-lg font-semibold text-[#F2F4FB]">
                {area.title}
              </h3>
              <p className="mt-2 text-sm leading-[1.68] text-[#9AA4C4]">
                {area.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
