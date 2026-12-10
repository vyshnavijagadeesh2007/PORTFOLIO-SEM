import { ArrowUp } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

const FOOTER_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#about', label: 'About' },
  { href: '#education', label: 'Education' },
  { href: '#skills', label: 'Skills' },
  { href: '#projects', label: 'Projects' },
  { href: '#certifications', label: 'Certifications' },
  { href: '#achievements', label: 'Achievements' },
  { href: '#resume', label: 'Resume' },
  { href: '#contact', label: 'Contact' },
];

export function Footer() {
  return (
    <footer className="no-print border-t border-[rgba(168,180,224,0.12)] bg-[#050814] py-12">
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div>
            <a
              href="#home"
              className="font-display text-lg font-semibold tracking-tight text-[#F2F4FB] hover:text-[#B7A2FF] transition-colors duration-150"
            >
              {PROFILE.fullName}
            </a>
            <p className="mt-1 text-xs text-[#7E89AA]">
              {PROFILE.role} · {PROFILE.location}
            </p>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#9AA4C4]"
          >
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="transition-colors duration-150 hover:text-[#F2F4FB] whitespace-nowrap"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href="#home"
            className="inline-flex min-h-[38px] items-center gap-1.5 self-start text-xs font-medium text-[#B7A2FF] transition-colors duration-150 hover:text-white whitespace-nowrap md:self-auto"
          >
            <span>Back to top</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-[rgba(168,180,224,0.08)] pt-6 text-xs text-[#6F7A9C] sm:flex-row sm:items-center sm:justify-between">
          <p className="font-mono tabular-nums">
            © 2026 {PROFILE.fullName}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href={`mailto:${PROFILE.email}`}
              className="transition-colors duration-150 hover:text-[#CFD5EC]"
            >
              Email
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noreferrer noopener"
              className="transition-colors duration-150 hover:text-[#CFD5EC]"
            >
              LinkedIn
            </a>
            <span aria-hidden="true">·</span>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer noopener"
              className="transition-colors duration-150 hover:text-[#CFD5EC]"
            >
              GitHub
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
