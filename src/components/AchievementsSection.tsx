import { useEffect, useState, type ComponentType, type FormEvent } from 'react';
import {
  Award,
  BookmarkCheck,
  Calendar,
  Code2,
  GraduationCap,
  Landmark,
  Pencil,
  Plus,
  Trash2,
  Trophy,
  X,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import type { AchievementCategory, AchievementItem } from '../data/portfolio';

type IconComponent = ComponentType<{ className?: string; 'aria-hidden'?: boolean }>;

const CATEGORY_ICONS: Record<AchievementCategory, IconComponent> = {
  Academic: GraduationCap,
  Award: Trophy,
  Hackathon: Code2,
  Leadership: Award,
  Accomplishment: BookmarkCheck,
};

const CATEGORY_OPTIONS: AchievementCategory[] = [
  'Academic',
  'Award',
  'Hackathon',
  'Leadership',
  'Accomplishment',
];

interface AchievementsSectionProps {
  items: AchievementItem[];
  onSaveItem: (item: AchievementItem) => void;
  onDeleteItem: (id: string) => void;
  onNotify: (msg: string) => void;
}

export function AchievementsSection({
  items,
  onSaveItem,
  onDeleteItem,
  onNotify,
}: AchievementsSectionProps) {
  const [editing, setEditing] = useState<AchievementItem | null>(null);
  const [isNew, setIsNew] = useState(false);

  const [category, setCategory] = useState<AchievementCategory>('Academic');
  const [title, setTitle] = useState('');
  const [organization, setOrganization] = useState('');
  const [date, setDate] = useState('');
  const [description, setDescription] = useState('');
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

  const openEditModal = (item: AchievementItem) => {
    setIsNew(false);
    setEditing(item);
    setCategory(item.category);
    setTitle(item.isPlaceholder ? '' : item.title);
    setOrganization(item.isPlaceholder ? '' : item.organization);
    setDate(item.isPlaceholder ? '' : item.date);
    setDescription(item.isPlaceholder ? '' : item.description);
    setFormError(null);
  };

  const openAddModal = () => {
    const draft: AchievementItem = {
      id: `ach-${Date.now()}`,
      category: 'Academic',
      title: '',
      organization: '',
      date: '',
      description: '',
      isPlaceholder: false,
    };
    setIsNew(true);
    setEditing(draft);
    setCategory('Academic');
    setTitle('');
    setOrganization('');
    setDate('');
    setDescription('');
    setFormError(null);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!editing) return;

    const cleanTitle = title.trim();
    const cleanOrg = organization.trim();
    const cleanDate = date.trim();
    const cleanDesc = description.trim();

    if (!cleanTitle || !cleanOrg || !cleanDate || !cleanDesc) {
      setFormError('Please fill in the title, organization, date, and description.');
      return;
    }

    onSaveItem({
      id: editing.id,
      category,
      title: cleanTitle,
      organization: cleanOrg,
      date: cleanDate,
      description: cleanDesc,
      isPlaceholder: false,
    });
    setEditing(null);
    onNotify(isNew ? 'Achievement added.' : 'Achievement updated.');
  };

  const handleDelete = () => {
    if (!editing || isNew) return;
    onDeleteItem(editing.id);
    setEditing(null);
    onNotify('Achievement slot removed.');
  };

  const filledCount = items.filter((a) => !a.isPlaceholder).length;

  return (
    <section
      id="achievements"
      className="border-t border-[rgba(168,180,224,0.1)] bg-[#080D1E]/75 py-24 lg:py-28"
    >
      <div className="mx-auto max-w-[1200px] px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="font-mono text-xs text-[#B7A2FF] tabular-nums">
              06 · Achievements
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#F4F6FD] sm:text-4xl">
              Academic honors, awards, and accomplishments.
            </h2>
            <p className="mt-3 text-[15px] leading-[1.7] text-[#9AA4C4]">
              Dedicated space for your verified academic milestones, competition awards, hackathons, and campus contributions. Click any card to customize.
            </p>
          </div>

          <button
            type="button"
            onClick={openAddModal}
            className="inline-flex min-h-[42px] items-center gap-2 self-start rounded-lg border border-[rgba(168,180,224,0.2)] bg-[#0C1226] px-4 py-2 text-xs font-medium text-[#E8ECF8] transition-colors duration-150 hover:border-[#8B6BFF]/65 hover:text-white cursor-pointer whitespace-nowrap shrink-0 lg:self-end"
          >
            <Plus className="h-4 w-4 text-[#B7A2FF]" aria-hidden="true" />
            <span>Add Achievement</span>
          </button>
        </div>

        {/* 3-column achievement cards */}
        {items.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-[rgba(168,180,224,0.14)] bg-[#0C1226] p-10 text-center">
            <p className="font-display text-lg font-semibold text-[#F2F4FB]">
              No achievements listed yet
            </p>
            <p className="mt-1.5 text-sm text-[#9AA4C4]">
              Click “Add Achievement” to showcase an academic honor, award, or milestone.
            </p>
          </div>
        ) : (
          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {items.map((item, idx) => {
              const Icon = CATEGORY_ICONS[item.category];
              const indexLabel = String(idx + 1).padStart(2, '0');

              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.12 }}
                  transition={{
                    duration: 0.36,
                    delay: Math.min(idx * 0.04, 0.16),
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-[rgba(168,180,224,0.14)] bg-[#0C1226] transition-colors duration-200 hover:border-[rgba(139,107,255,0.45)]"
                >
                  {/* Subtle top hairline accent */}
                  <div
                    aria-hidden="true"
                    className="h-px w-full bg-gradient-to-r from-transparent via-[#8B6BFF]/45 to-transparent"
                  />

                  <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                    <div>
                      <div className="flex items-start justify-between gap-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#141C3A] text-[#B7A2FF]">
                            <Icon className="h-5 w-5" aria-hidden />
                          </div>
                          <div>
                            <p className="font-mono text-xs text-[#B7A2FF] tabular-nums">
                              {indexLabel} · {item.category}
                            </p>
                            {item.isPlaceholder && (
                              <p className="text-[11px] text-[#7E89AA]">
                                Editable placeholder
                              </p>
                            )}
                          </div>
                        </div>

                        <button
                          type="button"
                          onClick={() => openEditModal(item)}
                          aria-label={`Edit achievement ${indexLabel}`}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-[#8D98BA] transition-colors duration-150 hover:bg-[#141D3D] hover:text-[#B7A2FF] cursor-pointer"
                        >
                          <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>

                      <h3
                        className={`mt-5 font-display text-xl font-semibold leading-snug tracking-tight ${
                          item.isPlaceholder
                            ? 'text-[#D7DCF0]/80'
                            : 'text-[#F4F6FD]'
                        }`}
                      >
                        {item.isPlaceholder ? `[${item.title}]` : item.title}
                      </h3>

                      <p
                        className={`mt-2.5 text-sm leading-[1.7] ${
                          item.isPlaceholder
                            ? 'text-[#7E89AA] italic'
                            : 'text-[#A4AECB]'
                        }`}
                      >
                        {item.isPlaceholder
                          ? `[${item.description}]`
                          : item.description}
                      </p>
                    </div>

                    <div className="mt-7 border-t border-[rgba(168,180,224,0.1)] pt-4">
                      <dl className="space-y-2.5 text-xs">
                        <div className="flex items-center justify-between gap-3">
                          <dt className="inline-flex items-center gap-1.5 text-[#7E89AA]">
                            <Landmark className="h-3.5 w-3.5 text-[#8B6BFF]" aria-hidden="true" />
                            <span>Issued by</span>
                          </dt>
                          <dd
                            className={`truncate font-medium ${
                              item.isPlaceholder
                                ? 'text-[#9AA4C4] italic'
                                : 'text-[#E4E8F8]'
                            }`}
                          >
                            {item.isPlaceholder
                              ? `[${item.organization}]`
                              : item.organization}
                          </dd>
                        </div>

                        <div className="flex items-center justify-between gap-3">
                          <dt className="inline-flex items-center gap-1.5 text-[#7E89AA]">
                            <Calendar className="h-3.5 w-3.5 text-[#8B6BFF]" aria-hidden="true" />
                            <span>Date</span>
                          </dt>
                          <dd
                            className={`font-mono tabular-nums ${
                              item.isPlaceholder
                                ? 'text-[#9AA4C4] italic'
                                : 'text-[#CFD5EC]'
                            }`}
                          >
                            {item.isPlaceholder ? `[${item.date}]` : item.date}
                          </dd>
                        </div>
                      </dl>

                      <div className="mt-4 border-t border-[rgba(168,180,224,0.08)] pt-3">
                        <button
                          type="button"
                          onClick={() => openEditModal(item)}
                          className="text-xs font-medium text-[#B7A2FF] transition-colors duration-150 hover:text-white cursor-pointer"
                        >
                          {item.isPlaceholder ? 'Fill in details' : 'Edit entry'}
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}

        <div className="mt-8 flex flex-wrap items-center justify-between gap-2 text-xs text-[#7E89AA]">
          <p>
            No sample awards are invented—replace placeholders with your verified accomplishments anytime.
          </p>
          <p className="font-mono tabular-nums">
            {filledCount > 0
              ? `${filledCount} customized · ${items.length} total`
              : `${items.length} editable placeholder cards`}
          </p>
        </div>
      </div>

      {/* Add / Edit Achievement Modal */}
      <AnimatePresence>
        {editing && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="ach-edit-title"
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
                aria-label="Close achievement editor"
                className="absolute right-4 top-4 inline-flex h-10 w-10 items-center justify-center rounded-lg text-[#A0AAC8] hover:bg-[#141D3D] hover:text-white cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>

              <p className="font-mono text-xs text-[#B7A2FF]">Achievements</p>
              <h3
                id="ach-edit-title"
                className="mt-1.5 font-display text-2xl font-semibold text-[#F4F6FD]"
              >
                {isNew ? 'Add Achievement' : 'Edit Achievement'}
              </h3>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="ach-category"
                      className="block text-xs font-medium text-[#CFD5EC]"
                    >
                      Category
                    </label>
                    <select
                      id="ach-category"
                      value={category}
                      onChange={(e) =>
                        setCategory(e.target.value as AchievementCategory)
                      }
                      className="mt-1.5 w-full rounded-lg border border-[rgba(168,180,224,0.18)] bg-[#070B19] px-3.5 py-2.5 text-sm text-[#F4F6FD] focus:border-[#8B6BFF] focus:outline-none"
                    >
                      {CATEGORY_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="ach-date"
                      className="block text-xs font-medium text-[#CFD5EC]"
                    >
                      Date
                    </label>
                    <input
                      id="ach-date"
                      type="text"
                      required
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      placeholder="e.g., April 2026"
                      className="mt-1.5 w-full rounded-lg border border-[rgba(168,180,224,0.18)] bg-[#070B19] px-3.5 py-2.5 text-sm text-[#F4F6FD] placeholder:text-[#5C6687] focus:border-[#8B6BFF] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="ach-title"
                    className="block text-xs font-medium text-[#CFD5EC]"
                  >
                    Achievement / Award Title
                  </label>
                  <input
                    id="ach-title"
                    type="text"
                    required
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter your award or accomplishment title"
                    className="mt-1.5 w-full rounded-lg border border-[rgba(168,180,224,0.18)] bg-[#070B19] px-3.5 py-2.5 text-sm text-[#F4F6FD] placeholder:text-[#5C6687] focus:border-[#8B6BFF] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="ach-org"
                    className="block text-xs font-medium text-[#CFD5EC]"
                  >
                    Institution / Event / Organization
                  </label>
                  <input
                    id="ach-org"
                    type="text"
                    required
                    value={organization}
                    onChange={(e) => setOrganization(e.target.value)}
                    placeholder="e.g., REVA University, Bengaluru"
                    className="mt-1.5 w-full rounded-lg border border-[rgba(168,180,224,0.18)] bg-[#070B19] px-3.5 py-2.5 text-sm text-[#F4F6FD] placeholder:text-[#5C6687] focus:border-[#8B6BFF] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="ach-desc"
                    className="block text-xs font-medium text-[#CFD5EC]"
                  >
                    Description
                  </label>
                  <textarea
                    id="ach-desc"
                    rows={3}
                    required
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Briefly describe the achievement or recognition..."
                    className="mt-1.5 w-full resize-y rounded-lg border border-[rgba(168,180,224,0.18)] bg-[#070B19] px-3.5 py-2.5 text-sm text-[#F4F6FD] placeholder:text-[#5C6687] focus:border-[#8B6BFF] focus:outline-none"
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
