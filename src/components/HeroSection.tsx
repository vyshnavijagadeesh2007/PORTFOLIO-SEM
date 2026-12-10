import { ArrowDownRight, Download } from 'lucide-react';
import { motion } from 'motion/react';
import {
  HERO_HIGHLIGHTS,
  MARQUEE_ITEMS,
  PROFILE,
} from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onDownloadResume: () => void;
}

export function HeroSection({ onDownloadResume }: HeroSectionProps) {
  return (
    <section id="home" className="relative pt-28 pb-0 lg:pt-32">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        {/* Balanced 2-column editorial split */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Typographic hierarchy */}
          <motion.div
            initial={{ opacity: 0.92, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between py-1 lg:col-span-7"
          >
            <div>
              <p className="text-sm font-medium text-[#B7A2FF]">
                {PROFILE.welcome}
                <span aria-hidden="true" className="mx-2.5 text-[#5D688A]">
                  ·
                </span>
                <span className="text-[#99A4C4]">{PROFILE.role}</span>
              </p>

              <h1 className="mt-5 font-display text-[clamp(2.6rem,5vw,4.35rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[#F5F7FF]">
                {PROFILE.headline}
              </h1>

              <p className="mt-5 max-w-[34ch] font-display text-xl font-medium leading-[1.35] text-[#D7DCF0] sm:text-2xl">
                {PROFILE.subheadline}
              </p>

              <p className="mt-5 max-w-[60ch] text-[15px] leading-[1.7] text-[#A4AECB] sm:text-base">
                {PROFILE.intro}
              </p>
            </div>

            <div className="mt-9 flex flex-col gap-6 pt-2">
              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#7A5AF8] px-6 py-3 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#8B6BFF] active:scale-[0.99] whitespace-nowrap shrink-0"
                >
                  <span>Explore Projects</span>
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={onDownloadResume}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[rgba(168,180,224,0.22)] bg-[#0C1226] px-5 py-3 text-sm font-medium text-[#E4E8F8] transition-colors duration-150 hover:border-[#8B6BFF]/60 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Download className="h-4 w-4 text-[#B7A2FF]" aria-hidden="true" />
                  <span>Download Resume</span>
                </button>
              </div>

              <p className="text-xs text-[#8994B5]">
                {PROFILE.availability}
              </p>
            </div>
          </motion.div>

          {/* Right column: Actual profile photograph in a clean rounded rectangular frame */}
          <motion.div
            initial={{ opacity: 0.9, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-2xl border border-[rgba(183,162,255,0.24)] bg-[#0C1226] lg:aspect-auto lg:h-full lg:max-w-none lg:min-h-[460px]">
              <ResilientImage
                src={PROFILE.heroImage}
                alt="Portrait photograph of Vyshnavi, AI and Machine Learning engineering student"
                fallbackTitle={PROFILE.fullName}
                fallbackSubtitle={PROFILE.role}
                loading="eager"
                className="h-full w-full object-cover object-[50%_72%]"
              />
              {/* Subtle base vignette to blend the lower edge smoothly into the dark navy layout without altering the subject */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#060916]/40 to-transparent"
              />
            </div>
          </motion.div>
        </div>

        {/* Full-width 4-column summary strip below the hero split */}
        <div className="mt-14 grid grid-cols-2 border-y border-[rgba(168,180,224,0.12)] sm:grid-cols-4">
          {HERO_HIGHLIGHTS.map((item, idx) => (
            <div
              key={item.label}
              className={`py-6 ${
                idx % 2 === 0 ? 'pr-4 sm:pr-6' : 'pl-4 border-l border-[rgba(168,180,224,0.12)] sm:px-6'
              } ${
                idx >= 2
                  ? 'border-t border-[rgba(168,180,224,0.12)] sm:border-t-0 sm:border-l sm:px-6'
                  : ''
              } ${idx === 0 ? 'sm:pl-0' : ''} ${idx === 3 ? 'sm:pr-0' : ''}`}
            >
              <p className="font-mono text-xl font-medium tracking-tight text-[#F4F6FD] tabular-nums sm:text-2xl">
                {item.value}
              </p>
              <p className="mt-1 text-sm font-medium text-[#CFD5EC]">
                {item.label}
              </p>
              <p className="mt-0.5 text-xs text-[#7E89AA]">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Subtle architectural marquee divider */}
      <div
        aria-hidden="true"
        className="mt-14 overflow-hidden border-b border-[rgba(168,180,224,0.08)] bg-[#090E1F]/60 py-3.5"
      >
        <div className="marquee-track">
          {[...MARQUEE_ITEMS, ...MARQUEE_ITEMS].map((item, index) => (
            <span
              key={`${item}-${index}`}
              className="inline-flex items-center text-xs font-medium tracking-wide text-[#7D88A9] whitespace-nowrap"
            >
              <span className="px-5">{item}</span>
              <span className="text-[#8B6BFF]/60">·</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
