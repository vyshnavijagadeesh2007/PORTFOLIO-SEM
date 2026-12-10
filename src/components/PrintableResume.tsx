import {
  EDUCATION,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type AchievementItem,
  type CertificationItem,
} from '../data/portfolio';

interface PrintableResumeProps {
  certifications: CertificationItem[];
  achievements: AchievementItem[];
}

export function PrintableResume({
  certifications,
  achievements,
}: PrintableResumeProps) {
  const realCerts = certifications.filter((c) => !c.isPlaceholder);
  const realAchievements = achievements.filter((a) => !a.isPlaceholder);

  return (
    <div className="print-only hidden bg-white p-8 text-[#111827]">
      <header className="border-b border-[#CBD5E1] pb-4">
        <h1 className="font-display text-3xl font-bold text-[#0F172A]">
          {PROFILE.fullName}
        </h1>
        <p className="text-sm font-medium text-[#5B3EE4]">{PROFILE.role}</p>
        <p className="mt-1 text-xs text-[#475569]">
          {PROFILE.email} · {PROFILE.linkedinHandle} · {PROFILE.githubHandle} ·{' '}
          {PROFILE.location}
        </p>
      </header>

      <section className="mt-4">
        <p className="text-xs leading-relaxed text-[#1E293B]">
          Undergraduate Artificial Intelligence &amp; Machine Learning engineering student skilled in Python, C, SQL, MySQL, Machine Learning, Natural Language Processing, HTML, CSS, and JavaScript.
        </p>
      </section>

      <section className="mt-5">
        <h2 className="border-b border-[#CBD5E1] pb-1 text-xs font-bold tracking-wide text-[#5B3EE4]">
          Education
        </h2>
        <div className="mt-2 space-y-2">
          {EDUCATION.map((edu) => (
            <div key={edu.id}>
              <div className="flex flex-wrap justify-between gap-2 text-xs font-semibold text-[#0F172A]">
                <span>
                  {edu.degree} — {edu.branch}
                </span>
                <span className="font-normal text-[#5B3EE4]">{edu.status}</span>
              </div>
              <p className="text-[11px] text-[#334155]">
                {edu.institution}, {edu.location}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-5">
        <h2 className="border-b border-[#CBD5E1] pb-1 text-xs font-bold tracking-wide text-[#5B3EE4]">
          Technical Skills
        </h2>
        <div className="mt-2 space-y-1 text-xs text-[#1E293B]">
          {SKILL_GROUPS.map((group) => (
            <p key={group.id}>
              <strong>{group.title}:</strong>{' '}
              {group.skills.map((s) => s.name).join(', ')}
            </p>
          ))}
        </div>
      </section>

      <section className="mt-5">
        <h2 className="border-b border-[#CBD5E1] pb-1 text-xs font-bold tracking-wide text-[#5B3EE4]">
          Projects
        </h2>
        <div className="mt-2 space-y-2.5">
          {PROJECTS.map((proj) => (
            <div key={proj.id}>
              <div className="flex flex-wrap justify-between gap-2 text-xs font-semibold text-[#0F172A]">
                <span>{proj.title}</span>
                <span className="font-normal text-[#5B3EE4]">
                  {proj.stack.slice(0, 4).join(' · ')}
                </span>
              </div>
              <p className="text-[11px] leading-relaxed text-[#334155]">
                {proj.summary}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-5">
        <h2 className="border-b border-[#CBD5E1] pb-1 text-xs font-bold tracking-wide text-[#5B3EE4]">
          Certifications
        </h2>
        {realCerts.length > 0 ? (
          <ul className="mt-2 space-y-1 text-[11px] text-[#334155]">
            {realCerts.map((c) => (
              <li key={c.id} className="flex justify-between gap-4">
                <span>
                  <strong>{c.title}</strong> — {c.platform}
                </span>
                <span>{c.completionDate}</span>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-[11px] italic text-[#64748B]">
            [Add completed certifications with certificate name, platform, and completion date.]
          </p>
        )}
      </section>

      <section className="mt-5">
        <h2 className="border-b border-[#CBD5E1] pb-1 text-xs font-bold tracking-wide text-[#5B3EE4]">
          Achievements
        </h2>
        {realAchievements.length > 0 ? (
          <ul className="mt-2 space-y-1.5 text-[11px] text-[#334155]">
            {realAchievements.map((a) => (
              <li key={a.id}>
                <div className="flex justify-between gap-4">
                  <span>
                    <strong>{a.title}</strong> — {a.organization}
                  </span>
                  <span>{a.date}</span>
                </div>
                <p className="text-[10.5px] text-[#475569]">{a.description}</p>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-2 text-[11px] italic text-[#64748B]">
            [Add academic achievements, awards, and accomplishments.]
          </p>
        )}
      </section>
    </div>
  );
}
