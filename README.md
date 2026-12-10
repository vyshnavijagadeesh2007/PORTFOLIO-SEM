# Vyshnavi — Personal Portfolio

Personal portfolio website for **Vyshnavi**, an undergraduate B.E. student specializing in Artificial Intelligence and Machine Learning at **REVA University, Bengaluru**.

## Sections

1. **Home** — Welcome message, introduction, profile photograph, and summary highlights.
2. **About Me** — Background, interests, and career goals.
3. **Education** — B.E. in Artificial Intelligence and Machine Learning (AIML), REVA University, Bengaluru.
4. **Technical Skills** — Python, C, HTML, CSS, JavaScript, SQL, MySQL, Machine Learning, Natural Language Processing (NLP), Git, GitHub, and VS Code.
5. **Projects** — Real-Time Anomaly Detection in Financial Transactions, Sentiment Analysis on Twitter Data, Student Performance Analyzer, and To-Do List Web Application.
6. **Certifications** — Editable placeholder cards for certificate name, platform, and completion date.
7. **Achievements** — Editable placeholder cards for academic achievements, awards, and accomplishments.
8. **Resume** — Placeholder PDF resume generator, full preview modal, printable view, and support for attaching your actual PDF file.
9. **Contact** — Editable email, LinkedIn, and GitHub placeholders with a message draft composer.

## Customizing Your Details

- **Permanent edits in code**: Update `src/data/portfolio.ts` for your email, LinkedIn URL, GitHub URL, certifications, and achievements before pushing to GitHub.
- **Add your actual Resume PDF**: Save your resume file to `public/resume.pdf` and set `resumeUrl: '/resume.pdf'` inside `PROFILE` in `src/data/portfolio.ts`.
- **Quick preview edits**: Certifications, Achievements, Contact links, and a custom PDF resume can also be updated directly inside the running website (saved in browser storage).

## Local Development

```bash
npm install
npm run dev
```

## Build & Type Check

```bash
npm run lint
npm run build
npm run preview
```

## Deploy to Vercel

1. Push this repository to GitHub.
2. Go to [vercel.com](https://vercel.com) and import your GitHub repository.
3. Vercel automatically detects `vite` and `vercel.json` (`npm run build` → `dist`).
4. Click **Deploy**.
