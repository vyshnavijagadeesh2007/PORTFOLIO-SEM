import {
  ACHIEVEMENTS,
  CERTIFICATIONS,
  EDUCATION,
  PROFILE,
  PROJECTS,
  SKILL_GROUPS,
  type AchievementItem,
  type CertificationItem,
} from '../data/portfolio';

/**
 * Generates a real, standards-compliant single-page PDF 1.4 resume binary
 * in pure TypeScript with zero external dependencies, using built-in
 * Helvetica and Helvetica-Bold PostScript fonts.
 */
function sanitizePdfText(input: string): string {
  return input
    .replace(/[\u2013\u2014]/g, '-')
    .replace(/[\u2018\u2019]/g, "'")
    .replace(/[\u201C\u201D]/g, '"')
    .replace(/\u00B7/g, '|')
    .replace(/\u00D7/g, 'x')
    .replace(/[^\x20-\x7E]/g, '')
    .replace(/\\/g, '\\\\')
    .replace(/\(/g, '\\(')
    .replace(/\)/g, '\\)');
}

function wrapText(text: string, maxChars: number): string[] {
  const words = text.split(/\s+/);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxChars) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function buildResumePdfBytes(
  certifications: CertificationItem[],
  achievements: AchievementItem[]
): Uint8Array {
  const pageWidth = 595; // A4 width in pt
  const pageHeight = 842; // A4 height in pt
  const marginX = 46;
  const contentRight = pageWidth - marginX;
  const ops: string[] = [];

  let y = pageHeight - 48;

  const setColor = (r: number, g: number, b: number) => {
    ops.push(`${r.toFixed(3)} ${g.toFixed(3)} ${b.toFixed(3)} rg`);
  };

  const drawText = (
    text: string,
    x: number,
    yPos: number,
    size: number,
    bold = false,
    color: [number, number, number] = [0.09, 0.11, 0.19]
  ) => {
    setColor(color[0], color[1], color[2]);
    const fontKey = bold ? '/F2' : '/F1';
    ops.push(
      `BT ${fontKey} ${size} Tf 1 0 0 1 ${x.toFixed(1)} ${yPos.toFixed(1)} Tm (${sanitizePdfText(text)}) Tj ET`
    );
  };

  const drawRule = (
    yPos: number,
    color: [number, number, number] = [0.84, 0.86, 0.92],
    width = 0.75
  ) => {
    ops.push(
      `${width} w ${color[0].toFixed(3)} ${color[1].toFixed(3)} ${color[2].toFixed(3)} RG ${marginX} ${yPos.toFixed(1)} m ${contentRight} ${yPos.toFixed(1)} l S`
    );
  };

  const drawSectionHeading = (title: string) => {
    y -= 10;
    drawText(title, marginX, y, 10.5, true, [0.36, 0.24, 0.78]);
    y -= 4;
    drawRule(y, [0.76, 0.71, 0.94], 0.8);
    y -= 13;
  };

  // Top dark navy-violet accent band (subtle editorial top rule)
  ops.push('0.055 0.078 0.169 rg 0 834 595 8 re f');

  // Header
  drawText(PROFILE.fullName, marginX, y, 21, true, [0.055, 0.078, 0.169]);
  y -= 16;
  drawText(PROFILE.role, marginX, y, 10.5, false, [0.36, 0.24, 0.78]);
  y -= 14;
  drawText(
    `${PROFILE.email}  |  ${PROFILE.linkedinHandle}  |  ${PROFILE.githubHandle}  |  ${PROFILE.location}`,
    marginX,
    y,
    8.2,
    false,
    [0.32, 0.36, 0.48]
  );
  y -= 10;
  drawRule(y, [0.82, 0.84, 0.90], 0.8);
  y -= 14;

  // Summary
  const summaryLines = wrapText(
    'Undergraduate Artificial Intelligence & Machine Learning engineering student with strong foundations in Python, supervised and deep learning, SQL databases, C programming, and responsive web development. Seeking AI/ML or software engineering internship opportunities to build reliable, interpretable, and data-driven products.',
    98
  );
  for (const line of summaryLines) {
    drawText(line, marginX, y, 8.9, false, [0.18, 0.21, 0.30]);
    y -= 12.2;
  }

  // Education
  drawSectionHeading('EDUCATION');
  for (const edu of EDUCATION) {
    drawText(
      `${edu.degree} - ${edu.branch}`,
      marginX,
      y,
      9.4,
      true,
      [0.08, 0.10, 0.18]
    );
    y -= 11.8;
    drawText(
      `${edu.institution}, ${edu.location}  |  ${edu.status}`,
      marginX,
      y,
      8.5,
      false,
      [0.30, 0.34, 0.45]
    );
    y -= 11.5;
    const cwLines = wrapText(
      `Relevant Coursework: ${edu.coursework.join(', ')}`,
      98
    );
    for (const line of cwLines) {
      drawText(line, marginX, y, 8.1, false, [0.24, 0.27, 0.38]);
      y -= 10.6;
    }
    y -= 4;
  }

  // Technical Skills
  drawSectionHeading('TECHNICAL SKILLS');
  for (const group of SKILL_GROUPS) {
    drawText(`${group.title}:`, marginX, y, 8.5, true, [0.09, 0.11, 0.19]);
    const value = group.skills.map((s) => s.name).join(', ');
    const wrapped = wrapText(value, 74);
    wrapped.forEach((line, idx) => {
      drawText(line, marginX + 124, y - idx * 10.8, 8.4, false, [0.22, 0.25, 0.35]);
    });
    y -= wrapped.length * 10.8 + 2.8;
  }

  // Projects
  drawSectionHeading('PROJECTS');
  for (const project of PROJECTS) {
    drawText(
      `${project.title} - ${project.category}`,
      marginX,
      y,
      9.2,
      true,
      [0.08, 0.10, 0.18]
    );
    y -= 11.2;
    drawText(
      `Technologies: ${project.stack.join(' | ')}`,
      marginX,
      y,
      8.0,
      false,
      [0.36, 0.24, 0.78]
    );
    y -= 11;
    const descLines = wrapText(project.summary, 99);
    for (const line of descLines) {
      drawText(line, marginX, y, 8.3, false, [0.20, 0.23, 0.33]);
      y -= 10.8;
    }
    const bulletLines = wrapText(`- ${project.highlights[0]}`, 97);
    for (const line of bulletLines) {
      drawText(line, marginX + 6, y, 8.0, false, [0.26, 0.29, 0.40]);
      y -= 10.4;
    }
    if (project.githubUrl) {
      drawText(
        `Repository: ${project.githubUrl}`,
        marginX + 6,
        y,
        7.8,
        false,
        [0.36, 0.24, 0.78]
      );
      y -= 10.2;
    }
    y -= 5;
  }

  // Certifications
  drawSectionHeading('CERTIFICATIONS');
  const realCerts = certifications.filter((c) => !c.isPlaceholder);
  if (realCerts.length === 0) {
    drawText(
      '[Add completed certifications with certificate name, platform, and completion date]',
      marginX,
      y,
      8.1,
      false,
      [0.42, 0.46, 0.56]
    );
    y -= 12;
  } else {
    for (const cert of realCerts.slice(0, 6)) {
      drawText(
        `${cert.title} - ${cert.platform}`,
        marginX,
        y,
        8.3,
        true,
        [0.10, 0.12, 0.21]
      );
      drawText(
        cert.completionDate,
        contentRight - Math.min(cert.completionDate.length * 4.6, 86),
        y,
        8.0,
        false,
        [0.35, 0.38, 0.50]
      );
      y -= 11.2;
    }
  }

  // Achievements
  drawSectionHeading('ACHIEVEMENTS');
  const realAchievements = achievements.filter((a) => !a.isPlaceholder);
  if (realAchievements.length === 0) {
    drawText(
      '[Add academic achievements, awards, and accomplishments]',
      marginX,
      y,
      8.1,
      false,
      [0.42, 0.46, 0.56]
    );
    y -= 12;
  } else {
    for (const ach of realAchievements.slice(0, 5)) {
      drawText(
        `${ach.title} - ${ach.organization}`,
        marginX,
        y,
        8.3,
        true,
        [0.10, 0.12, 0.21]
      );
      drawText(
        ach.date,
        contentRight - Math.min(ach.date.length * 4.6, 86),
        y,
        8.0,
        false,
        [0.35, 0.38, 0.50]
      );
      y -= 10.6;
      const achLines = wrapText(ach.description, 98);
      for (const line of achLines.slice(0, 2)) {
        drawText(line, marginX, y, 7.9, false, [0.26, 0.29, 0.40]);
        y -= 9.8;
      }
      y -= 2.5;
    }
  }

  // Footer
  drawRule(34, [0.86, 0.88, 0.93], 0.5);
  drawText(
    `Updated ${PROFILE.resumeUpdated}  |  ${PROFILE.fullName}  |  ${PROFILE.email}`,
    marginX,
    22,
    7.5,
    false,
    [0.45, 0.48, 0.58]
  );

  const streamContent = ops.join('\n');
  const objects: string[] = [
    '1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n',
    '2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n',
    `3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${pageWidth} ${pageHeight}] /Contents 4 0 R /Resources << /Font << /F1 5 0 R /F2 6 0 R >> >> >>\nendobj\n`,
    `4 0 obj\n<< /Length ${streamContent.length} >>\nstream\n${streamContent}\nendstream\nendobj\n`,
    '5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n',
    '6 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold >>\nendobj\n',
  ];

  let pdf = '%PDF-1.4\n';
  const offsets: number[] = [0];

  for (const obj of objects) {
    offsets.push(pdf.length);
    pdf += obj;
  }

  const xrefOffset = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += '0000000000 65535 f \n';
  for (let i = 1; i < offsets.length; i++) {
    pdf += `${String(offsets[i]).padStart(10, '0')} 00000 n \n`;
  }

  pdf += `trailer\n<< /Size ${objects.length + 1} /Root 1 0 R >>\nstartxref\n${xrefOffset}\n%%EOF`;

  return new TextEncoder().encode(pdf);
}

export function downloadResumePdf(
  certifications: CertificationItem[] = CERTIFICATIONS,
  achievements: AchievementItem[] = ACHIEVEMENTS
): void {
  const bytes = buildResumePdfBytes(certifications, achievements);
  const blob = new Blob([bytes.buffer as ArrayBuffer], {
    type: 'application/pdf',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = PROFILE.resumeFileName;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}

export function downloadResumeText(
  certifications: CertificationItem[] = CERTIFICATIONS,
  achievements: AchievementItem[] = ACHIEVEMENTS
): void {
  const realCerts = certifications.filter((c) => !c.isPlaceholder);
  const realAchievements = achievements.filter((a) => !a.isPlaceholder);

  const sections = [
    `${PROFILE.fullName.toUpperCase()}`,
    PROFILE.role,
    `${PROFILE.email} | ${PROFILE.linkedin} | ${PROFILE.github} | ${PROFILE.location}`,
    '',
    'EDUCATION',
    ...EDUCATION.map(
      (e) =>
        `- ${e.degree} — ${e.branch} | ${e.institution}, ${e.location} | ${e.status}`
    ),
    '',
    'TECHNICAL SKILLS',
    ...SKILL_GROUPS.map(
      (g) => `- ${g.title}: ${g.skills.map((s) => s.name).join(', ')}`
    ),
    '',
    'PROJECTS',
    ...PROJECTS.map(
      (p) =>
        `- ${p.title} [${p.stack.join(', ')}]\n  ${p.summary}${
          p.githubUrl ? `\n  URL: ${p.githubUrl}` : ''
        }`
    ),
    '',
    'CERTIFICATIONS',
    ...(realCerts.length > 0
      ? realCerts.map(
          (c) => `- ${c.title} — ${c.platform} (${c.completionDate})`
        )
      : ['- [Add completed certifications: Name, Platform, Completion Date]']),
    '',
    'ACHIEVEMENTS',
    ...(realAchievements.length > 0
      ? realAchievements.map(
          (a) =>
            `- ${a.title} (${a.category}) — ${a.organization} (${a.date})\n  ${a.description}`
        )
      : ['- [Add academic achievements, awards, and accomplishments]']),
  ];

  const blob = new Blob([sections.join('\n')], {
    type: 'text/plain;charset=utf-8',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'Vyshnavi_AIML_Resume.txt';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  setTimeout(() => URL.revokeObjectURL(url), 1500);
}
