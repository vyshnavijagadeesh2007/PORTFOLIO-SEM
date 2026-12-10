import { useEffect, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  BadgeCheck,
  Calendar,
  Building2,
  Pencil,
  Plus,
  Trash2,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { CertificationItem } from '../data/portfolio';

interface CertificationsSectionProps {
  items: CertificationItem[];
  onSaveItem: (item: CertificationItem) => void;
  onDeleteItem: (id: string) => void;
  onNotify: (msg: string) => void;
}

function isSafeHttpUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function CertificationsSection({
  items,
  onSaveItem,
  onDeleteItem,
  onNotify,
}: CertificationsSectionProps) {
  const [editing, setEditing] = useState<CertificationItem | null>(null);
  const [isNew, setIsNew] = useState(false);

  const [title, setTitle] = useState('');
  const [platform, setPlatform] = useState('');
  const [completionDate, setCompletionDate] = useState('');
  const [note, setNote] = useState('');
  const [credentialUrl, setCredentialUrl] = useState('');
  const [formError, setFormError] = useState<string | null>(null);

  useEffect(() => {
    if (!editing) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setEditing(null);
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [editing]);

  const openEditModal = (item: CertificationItem) => {
    setIsNew(false);
    setEditing(item);
    setTitle(item.isPlaceholder ? '' : item.title);
    setPlatform(item.isPlaceholder ? '' : item.platform);
    setCompletionDate(item.isPlaceholder ? '' : item.completionDate);
    setNote(item.isPlaceholder ? '' : item.note ?? '');
    setCredentialUrl(item.credentialUrl ?? '');
    setFormError(null);
  };

  const openAddModal = () => {
    const draft: CertificationItem = {
      id: `cert-${Date.now()}`,
      title: '',
      platform: '',
      completionDate: '',
      note: '',
      credentialUrl: '',
      isPlaceholder: false,
    };
    setIsNew(true);
    setEditing(draft);
    setTitle('');
    setPlatform('');
    setCompletionDate('');
    setNote('');
    setCredentialUrl('');
    setFormError(null);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!editing) return;

    const cleanTitle = title.trim();
    const cleanPlatform = platform.trim();
    const cleanDate = completionDate.trim();
    const cleanNote = note.trim();
    const cleanUrl = credentialUrl.trim();

    if (!cleanTitle || !cleanPlatform || !cleanDate) {
      setFormError(
        'Please enter the certificate name, platform, and completion date.'
      );
      return;
    }

    if (cleanUrl && !isSafeHttpUrl(cleanUrl)) {
      setFormError('Credential link must start with https:// or http://');
      return;
    }

    onSaveItem({
      id: editing.id,
      title: cleanTitle,
      platform: cleanPlatform,
      completionDate: cleanDate,
      note: cleanNote || undefined,
      credentialUrl: cleanUrl || undefined,
      isPlaceholder: false,
    });
    setEditing(null);
    onNotify(isNew ? 'Certification added.' : 'Certification updated.');
  };

  const handleDelete = () => {
    if (!editing || isNew) return;
    onDeleteItem(editing.id);
    setEditing(null);
    onNotify('Certification slot removed.');
  };

  const filledCount = items.filter((c) => !c.isPlaceholder).length;

  return (
    <section
      id="certifications"
      className="border-t border-[rgba(168,180,224,0.1)] py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="font-mono text-xs text-[#B7A2FF] tabular-nums">
              05 · Certifications
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F4F6FD] sm:text-4xl">
              Completed courses and certifications.
            </h2>
            <p className="mt-3 text-[15px] leading-[1.7] text-[#9AA4C4]">
              Editable certification cards displaying each certificate name, issuing platform, and completion date. Select any card to fill in or update your own credentials.
            </p>
          </div>

          <button
            type="button"
            onClick={openAddModal}
            className="inline-flex min-h-[42px] items-center gap-2 self-start rounded-lg border border-[rgba(168,180,224,0.2)] bg-[#0C1226] px-4 py-2 text-xs font-medium text-[#E8ECF8] transition-colors duration-150 hover:border-[#8B6BFF]/65 hover:text-white cursor-pointer whitespace-nowrap shrink-0 lg:self-end"
          >
            <Plus className="h-4 w-4 text-[#B7A2FF]" aria-hidden="true" />
            <span>Add Certification</span>
          </button>
        </div>

        {/* 3-column professional certification cards */}
        {items.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-[rgba(168,180,224,0.14)] bg-[#0C1226] p-10 text-center">
            <p className="font-display text-lg font-semibold text-[#F2F4FB]">
              No certifications listed yet
            </p>
            <p className="mt-1.5 text-sm text-[#9AA4C4]">
              Click “Add Certification” to add your first completed course or credential.
            </p>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((cert, idx) => {
              const indexLabel = String(idx + 1).padStart(2, '0');
              const safeLink =
                cert.credentialUrl && isSafeHttpUrl(cert.credentialUrl)
                  ? cert.credentialUrl
                  : null;

              return (
                <motion.article
                  key={cert.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.36,
                    delay: Math.min(idx * 0.04, 0.16),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group flex flex-col justify-between rounded-2xl border border-[rgba(168,180,224,0.14)] bg-[#0C1226] p-6 transition-colors duration-200 hover:border-[rgba(139,107,255,0.45)] sm:p-7"
                >
                  <div>
                    <div className="flex items-start justify-between gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#141C3A] text-[#B7A2FF]">
                        <BadgeCheck className="h-5 w-5" aria-hidden="true" />
                      </div>

                      <div className="flex items-center gap-3">
                        <span className="font-mono text-xs text-[#7E89AA] tabular-nums">
                          {indexLabel}
                          {cert.isPlaceholder ? ' · Editable slot' : ''}
                        </span>
                        <button
                          type="button"
                          onClick={() => openEditModal(cert)}
                          aria-label={`Edit certification ${indexLabel}`}
                          className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#8D98BA] transition-colors duration-150 hover:bg-[#141D3D] hover:text-[#B7A2FF] cursor-pointer"
                        >
                          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    </div>

                    <h3
                      className={`mt-5 font-display text-xl font-semibold leading-snug tracking-tight ${
                        cert.isPlaceholder
                          ? 'text-[#D7DCF0]/80'
                          : 'text-[#F4F6FD]'
                      }`}
                    >
                      {cert.isPlaceholder ? `[${cert.title}]` : cert.title}
                    </h3>

                    {cert.note && (
                      <p
                        className={`mt-2.5 text-sm leading-[1.68] ${
                          cert.isPlaceholder
                            ? 'text-[#7E89AA] italic'
                            : 'text-[#A4AECB]'
                        }`}
                      >
                        {cert.isPlaceholder ? `[${cert.note}]` : cert.note}
                      </p>
                    )}
                  </div>

                  {/* Clean structured fields: Platform & Completion Date */}
                  <div className="mt-7 border-t border-[rgba(168,180,224,0.1)] pt-4">
                    <dl className="space-y-2.5 text-xs">
                      <div className="flex items-center justify-between gap-3">
                        <dt className="inline-flex items-center gap-1.5 text-[#7E89AA]">
                          <Building2 className="h-3.5 w-3.5 text-[#8B6BFF]" aria-hidden="true" />
                          <span>Platform</span>
                        </dt>
                        <dd
                          className={`truncate font-medium ${
                            cert.isPlaceholder
                              ? 'text-[#9AA4C4] italic'
                              : 'text-[#E4E8F8]'
                          }`}
                        >
                          {cert.isPlaceholder ? `[${cert.platform}]` : cert.platform}
                        </dd>
                      </div>

                      <div className="flex items-center justify-between gap-3">
                        <dt className="inline-flex items-center gap-1.5 text-[#7E89AA]">
                          <Calendar className="h-3.5 w-3.5 text-[#8B6BFF]" aria-hidden="true" />
                          <span>Completed</span>
                        </dt>
                        <dd
                          className={`font-mono tabular-nums ${
                            cert.isPlaceholder
                              ? 'text-[#9AA4C4] italic'
                              : 'text-[#CFD5EC]'
                          }`}
                        >
                          {cert.isPlaceholder
                            ? `[${cert.completionDate}]`
                            : cert.completionDate}
                        </dd>
                      </div>
                    </dl>

                    <div className="mt-4 flex items-center justify-between border-t border-[rgba(168,180,224,0.08)] pt-3">
                      <button
                        type="button"
                        onClick={() => openEditModal(cert)}
                        className="text-xs font-medium text-[#B7A2FF] transition-colors duration-150 hover:text-white cursor-pointer"
                      >
                        {cert.isPlaceholder ? 'Fill in details' : 'Edit entry'}
                      </button>

                      {safeLink && (
                        <a
                          href={safeLink}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="inline-flex items-center gap-1 text-xs font-medium text-[#CFD5EC] transition-colors duration-150 hover:text-white"
                        >
                          <span>Verify</span>
                          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-2 text-xs text-[#7E89AA]">
          <p>
            Edits are saved locally in your browser and synced with your downloadable resume.
          </p>
          <p className="font-mono tabular-nums">
            {filledCount > 0
              ? `${filledCount} customized · ${items.length} total`
              : `${items.length} editable placeholder cards`}
          </p>
        </div>
      </div>

      {/* Add / Edit Certification Modal */}
      <AnimatePresence>
        {editing && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cert-edit-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => setEditing(null)}
            className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#040610]/85 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, y: 14, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.985 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg rounded-2xl border border-[rgba(168,180,224,0.2)] bg-[#0B1024] p-6 sm:p-8"
            >
              <button
                type="button"
                onClick={() => setEditing(null)}
                aria-label="Close certification editor"
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#A0AAC8] hover:bg-[#141D3D] hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <p className="font-mono text-xs text-[#B7A2FF]">Certifications</p>
              <h3
                id="cert-edit-title"
                className="mt-1.5 font-display text-2xl font-semibold text-[#F4F6FD]"
              >
                {isNew ? 'Add Certification' : 'Edit Certification'}
              </h3>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div>
                  <label
                    htmlFor="cert-name"
                    className="block text-xs font-medium text-[#CFD5EC]"
                  >
                    Certificate Name
                  </label>
                  <input
                    id="cert-name"
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="e.g., Python Programming Fundamentals"
                    className="mt-1.5 w-full rounded-lg border border-[rgba(168,180,224,0.18)] bg-[#070B19] px-3.5 py-2.5 text-sm text-[#F4F6FD] placeholder:text-[#5C6687] focus:border-[#8B6BFF] focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="cert-platform"
                      className="block text-xs font-medium text-[#CFD5EC]"
                    >
                      Platform / Organization
                    </label>
                    <input
                      id="cert-platform"
                      type="text"
                      required
                      value={platform}
                      onChange={(e) => setPlatform(e.target.value)}
                      placeholder="e.g., Coursera, NPTEL, Udemy"
                      className="mt-1.5 w-full rounded-lg border border-[rgba(168,180,224,0.18)] bg-[#070B19] px-3.5 py-2.5 text-sm text-[#F4F6FD] placeholder:text-[#5C6687] focus:border-[#8B6BFF] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="cert-date"
                      className="block text-xs font-medium text-[#CFD5EC]"
                    >
                      Completion Date
                    </label>
                    <input
                      id="cert-date"
                      type="text"
                      required
                      value={completionDate}
                      onChange={(e) => setCompletionDate(e.target.value)}
                      placeholder="e.g., March 2026"
                      className="mt-1.5 w-full rounded-lg border border-[rgba(168,180,224,0.18)] bg-[#070B19] px-3.5 py-2.5 text-sm text-[#F4F6FD] placeholder:text-[#5C6687] focus:border-[#8B6BFF] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="cert-note"
                    className="block text-xs font-medium text-[#CFD5EC]"
                  >
                    Short Description (optional)
                  </label>
                  <textarea
                    id="cert-note"
                    rows={2}
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Key topics learned or capstone completed..."
                    className="mt-1.5 w-full resize-y rounded-lg border border-[rgba(168,180,224,0.18)] bg-[#070B19] px-3.5 py-2.5 text-sm text-[#F4F6FD] placeholder:text-[#5C6687] focus:border-[#8B6BFF] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="cert-url"
                    className="block text-xs font-medium text-[#CFD5EC]"
                  >
                    Certificate Link (optional)
                  </label>
                  <input
                    id="cert-url"
                    type="url"
                    value={credentialUrl}
                    onChange={(e) => setCredentialUrl(e.target.value)}
                    placeholder="https://..."
                    className="mt-1.5 w-full rounded-lg border border-[rgba(168,180,224,0.18)] bg-[#070B19] px-3.5 py-2.5 text-sm text-[#F4F6FD] placeholder:text-[#5C6687] focus:border-[#8B6BFF] focus:outline-none"
                  />
                </div>

                {formError && (
                  <p role="alert" className="text-xs font-medium text-[#FDA4AF]">
                    {formError}
                  </p>
                )}

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[rgba(168,180,224,0.12)] pt-5">
                  {!isNew ? (
                    <button
                      type="button"
                      onClick={handleDelete}
                      className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-medium text-[#FDA4AF] transition-colors duration-150 hover:bg-[#3B1824]/50 cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Remove</span>
                    </button>
                  ) : (
                    <span />
                  )}

                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setEditing(null)}
                      className="inline-flex min-h-[40px] items-center rounded-lg border border-[rgba(168,180,224,0.2)] px-4 py-2 text-xs font-medium text-[#D7DCF0] hover:bg-[#141D3D] cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="inline-flex min-h-[40px] items-center rounded-lg bg-[#7A5AF8] px-5 py-2 text-xs font-semibold text-white hover:bg-[#8B6BFF] cursor-pointer"
                    >
                      Save
                    </button>
                  </div>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
