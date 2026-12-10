import { useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
} from 'lucide-react';
import { motion } from 'motion/react';
import { PROFILE } from '../data/portfolio';

interface ContactSectionProps {
  onNotify: (msg: string) => void;
}

export function ContactSection({ onNotify }: ContactSectionProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Internship Opportunity');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopiedEmail(true);
      onNotify('Email address copied to clipboard.');
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      onNotify(`Email: ${PROFILE.email}`);
    }
  };

  const buildMailtoHref = () => {
    const subject = encodeURIComponent(
      `[Portfolio] ${topic}${name.trim() ? ` — from ${name.trim()}` : ''}`
    );
    const body = encodeURIComponent(
      `${message.trim()}\n\n—\n${name.trim() || 'Visitor'}\n${email.trim()}`
    );
    return `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please complete your name, email address, and message.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    setError(null);
    setSubmitted(true);
    onNotify('Message draft prepared—ready to send via email.');
  };

  const handleReset = () => {
    setName('');
    setEmail('');
    setTopic('Internship Opportunity');
    setMessage('');
    setSubmitted(false);
    setError(null);
  };

  return (
    <section
      id="contact"
      className="border-t border-[rgba(168,180,224,0.1)] bg-[#080D1E]/75 py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left column: Direct contact channels */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-mono text-xs text-[#B7A2FF] tabular-nums">
                08 · Contact
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F4F6FD] sm:text-4xl">
                Let’s connect on AI, internships, or projects.
              </h2>
              <p className="mt-4 max-w-[46ch] text-[15px] leading-[1.72] text-[#A4AECB]">
                Whether you’re reaching out about a machine learning internship, student research collaboration, hackathon team, or simply want to talk engineering, feel free to write.
              </p>

              {/* Hairline-separated direct links */}
              <div className="mt-10 divide-y divide-[rgba(168,180,224,0.12)] border-y border-[rgba(168,180,224,0.12)]">
                {/* Email row */}
                <div className="flex items-center justify-between gap-4 py-5">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="group flex min-w-0 items-center gap-3.5"
                  >
                    <Mail
                      className="h-4 w-4 shrink-0 text-[#B7A2FF]"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-xs text-[#838EB0]">Email</p>
                      <p className="truncate text-sm font-medium text-[#F2F4FB] transition-colors duration-150 group-hover:text-[#B7A2FF]">
                        {PROFILE.email}
                      </p>
                    </div>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-10 shrink-0 items-center gap-1.5 rounded-lg border border-[rgba(168,180,224,0.18)] bg-[#0C1226] px-3 text-xs font-medium text-[#CFD5EC] transition-colors duration-150 hover:border-[#8B6BFF]/60 hover:text-white cursor-pointer whitespace-nowrap"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#B7A2FF]" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#8D98BA]" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* LinkedIn row */}
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group flex min-h-[68px] items-center justify-between gap-4 py-5 transition-colors duration-150"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <Linkedin
                      className="h-4 w-4 shrink-0 text-[#B7A2FF]"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-xs text-[#838EB0]">LinkedIn</p>
                      <p className="truncate text-sm font-medium text-[#F2F4FB] transition-colors duration-150 group-hover:text-[#B7A2FF]">
                        {PROFILE.linkedinHandle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#7E89AA] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#B7A2FF]"
                    aria-hidden="true"
                  />
                </a>

                {/* GitHub row */}
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="group flex min-h-[68px] items-center justify-between gap-4 py-5 transition-colors duration-150"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <Github
                      className="h-4 w-4 shrink-0 text-[#B7A2FF]"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <p className="text-xs text-[#838EB0]">GitHub</p>
                      <p className="truncate text-sm font-medium text-[#F2F4FB] transition-colors duration-150 group-hover:text-[#B7A2FF]">
                        {PROFILE.githubHandle}
                      </p>
                    </div>
                  </div>
                  <ArrowUpRight
                    className="h-4 w-4 shrink-0 text-[#7E89AA] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#B7A2FF]"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            <p className="mt-8 text-xs text-[#7E89AA]">
              Based in {PROFILE.location} · Typical reply within 1–2 days.
            </p>
          </div>

          {/* Right column: Clean message composer */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7"
          >
            <div className="rounded-2xl border border-[rgba(168,180,224,0.14)] bg-[#0C1226] p-7 sm:p-9">
              {submitted ? (
                <div className="py-6">
                  <p className="font-mono text-xs text-[#B7A2FF]">
                    Draft Prepared
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-[#F4F6FD]">
                    Thank you, {name.trim()}.
                  </h3>
                  <p className="mt-3 max-w-[50ch] text-sm leading-[1.7] text-[#A4AECB]">
                    Since this is a static portfolio without a mail server, click below to open your message directly in your default email app addressed to{' '}
                    <span className="text-[#E4E8F8]">{PROFILE.email}</span>.
                  </p>

                  <div className="mt-6 border-y border-[rgba(168,180,224,0.12)] py-4 text-sm text-[#CFD5EC]">
                    <p className="text-xs text-[#838EB0]">
                      Subject: [Portfolio] {topic}
                    </p>
                    <p className="mt-2 whitespace-pre-line text-sm leading-relaxed text-[#B8C0DA]">
                      {message.trim()}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#7A5AF8] px-5 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#8B6BFF] whitespace-nowrap"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Open in Email Client</span>
                    </a>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="inline-flex min-h-[44px] items-center rounded-lg border border-[rgba(168,180,224,0.2)] px-4 py-2.5 text-sm font-medium text-[#D7DCF0] transition-colors duration-150 hover:border-[#8B6BFF]/60 hover:text-white cursor-pointer whitespace-nowrap"
                    >
                      Write Another Note
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div>
                    <h3 className="font-display text-xl font-semibold text-[#F4F6FD]">
                      Send a message
                    </h3>
                    <p className="mt-1 text-xs text-[#8994B5]">
                      Compose a note below and dispatch it straight to my inbox.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-medium text-[#CFD5EC]"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Aarav Sharma"
                        className="mt-2 w-full rounded-lg border border-[rgba(168,180,224,0.18)] bg-[#070B19] px-3.5 py-2.5 text-sm text-[#F4F6FD] placeholder:text-[#5C6687] transition-colors duration-150 focus:border-[#8B6BFF] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-xs font-medium text-[#CFD5EC]"
                      >
                        Email Address
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="mt-2 w-full rounded-lg border border-[rgba(168,180,224,0.18)] bg-[#070B19] px-3.5 py-2.5 text-sm text-[#F4F6FD] placeholder:text-[#5C6687] transition-colors duration-150 focus:border-[#8B6BFF] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-topic"
                      className="block text-xs font-medium text-[#CFD5EC]"
                    >
                      Topic
                    </label>
                    <select
                      id="contact-topic"
                      value={topic}
                      onChange={(e) => setTopic(e.target.value)}
                      className="mt-2 w-full rounded-lg border border-[rgba(168,180,224,0.18)] bg-[#070B19] px-3.5 py-2.5 text-sm text-[#F4F6FD] transition-colors duration-150 focus:border-[#8B6BFF] focus:outline-none"
                    >
                      <option value="Internship Opportunity">
                        Internship Opportunity
                      </option>
                      <option value="AI / ML Project Collaboration">
                        AI / ML Project Collaboration
                      </option>
                      <option value="Hackathon or Research">
                        Hackathon or Research
                      </option>
                      <option value="General Inquiry">General Inquiry</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block text-xs font-medium text-[#CFD5EC]"
                    >
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share a quick note about the role, project, or question..."
                      className="mt-2 w-full resize-y rounded-lg border border-[rgba(168,180,224,0.18)] bg-[#070B19] px-3.5 py-2.5 text-sm leading-relaxed text-[#F4F6FD] placeholder:text-[#5C6687] transition-colors duration-150 focus:border-[#8B6BFF] focus:outline-none"
                    />
                  </div>

                  {error && (
                    <p
                      role="alert"
                      className="text-xs font-medium text-[#FDA4AF]"
                    >
                      {error}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#7A5AF8] px-6 py-2.5 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#8B6BFF] cursor-pointer whitespace-nowrap"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Prepare Message</span>
                    </button>
                    <p className="text-xs text-[#7B86A8]">
                      No spam or third-party tracking.
                    </p>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
