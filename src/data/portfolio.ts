export type SkillCategory =
  | 'all'
  | 'languages'
  | 'web'
  | 'database'
  | 'ai-ml'
  | 'tools';

export type ProjectCategory =
  | 'All'
  | 'AI & ML'
  | 'NLP'
  | 'Python'
  | 'Web App';

export type SkillIconKey =
  | 'python'
  | 'c'
  | 'html'
  | 'css'
  | 'javascript'
  | 'sql'
  | 'mysql'
  | 'ml'
  | 'nlp'
  | 'git'
  | 'github'
  | 'vscode';

export type SkillGroupIconKey =
  | 'languages'
  | 'web'
  | 'database'
  | 'ai-ml'
  | 'tools';

export interface SkillItem {
  id: string;
  name: string;
  category: Exclude<SkillCategory, 'all'>;
  categoryLabel: string;
  iconKey: SkillIconKey;
  summary: string;
}

export interface SkillGroup {
  id: Exclude<SkillCategory, 'all'>;
  index: string;
  title: string;
  shortLabel: string;
  subtitle: string;
  iconKey: SkillGroupIconKey;
  skills: SkillItem[];
}

export interface EducationItem {
  id: string;
  degree: string;
  branch: string;
  institution: string;
  location: string;
  status: string;
  description: string;
  coursework: string[];
  academicFocus: { index: string; title: string; detail: string }[];
}

export interface ProjectItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  category: Exclude<ProjectCategory, 'All'>;
  image?: string;
  diagramType?: 'student-analyzer' | 'todo-app' | 'smart-campus-analytics';
  imageAlt: string;
  summary: string;
  overview: string;
  approach: string;
  stack: string[];
  highlights: string[];
  githubUrl?: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  platform: string;
  completionDate: string;
  note?: string;
  credentialUrl?: string;
  isPlaceholder?: boolean;
}

export type AchievementCategory =
  | 'Academic'
  | 'Award'
  | 'Hackathon'
  | 'Leadership'
  | 'Accomplishment';

export interface AchievementItem {
  id: string;
  category: AchievementCategory;
  title: string;
  organization: string;
  date: string;
  description: string;
  isPlaceholder?: boolean;
}

export const PROFILE = {
  name: 'Vyshnavi',
  fullName: 'Vyshnavi Jagadeesh',
  role: 'AI & Machine Learning Engineering Student',
  headline: "Hello, I'm Vyshnavi.",
  subheadline:
    'Building thoughtful machine learning models and clean software from first principles.',
  intro:
    'I am an undergraduate engineering student specializing in Artificial Intelligence and Machine Learning. I enjoy turning mathematical theory into practical software—from financial anomaly detection and Twitter sentiment analysis to Python data utilities and responsive web applications.',
  location: 'Bengaluru, India',
  degreeShort: 'B.E. (AIML)',
  collegeShort: 'REVA University, Bengaluru',
  availability: 'Open to AI/ML & Software Engineering Internships',
  email: 'vyshnavijagadeesh2007@gmail.com',
  linkedin: 'https://www.linkedin.com/in/vyshnavi-aiml',
  linkedinHandle: 'linkedin.com/in/vyshnavi-aiml',
  github: 'https://github.com/vyshnavi-aiml',
  githubHandle: 'github.com/vyshnavi-aiml',
  heroImage: '/assets/aistudio/123_5770ea1e.jpeg',
  aboutImage: '/src/assets/images/about_study_workspace_1796621292552.jpg',
  resumeFileName: 'Vyshnavi_AIML_Resume.pdf',
  resumeUpdated: 'December 2026',
};

export const HERO_HIGHLIGHTS = [
  {
    value: 'B.E. AIML',
    label: 'REVA University',
    detail: 'Bengaluru, India',
  },
  {
    value: '12 Skills',
    label: '5 Skill Categories',
    detail: 'Code, AI, SQL & Tools',
  },
  {
    value: '5 Projects',
    label: 'AI, ML & Web',
    detail: 'Analytics, NLP, Python & JS',
  },
  {
    value: 'AIML Focus',
    label: 'Undergraduate',
    detail: 'ML, NLP & Web Dev',
  },
];

export const ABOUT_PARAGRAPHS = [
  'My curiosity for Artificial Intelligence started with a simple question: how can linear algebra, probability, and clean code enable software to recognize patterns humans instinctively perceive? Today, as an AI & Machine Learning engineering student, I spend my time exploring how deep learning models learn, fail, and generalize on real-world datasets.',
  'Beyond training models in Python, I care deeply about strong computer science fundamentals. Writing memory-conscious algorithms in C, structuring clean relational queries in SQL, and crafting accessible web interfaces with HTML, CSS, and JavaScript allow me to carry an idea all the way from exploratory notebooks to something people can actually use.',
  'On campus, I actively participate in technical paper reading circles, hackathons, and peer coding study groups—always eager to learn from challenging problems and collaborative engineering teams.',
];

export const FOCUS_AREAS = [
  {
    number: '01',
    title: 'Supervised & Deep Learning',
    description:
      'Designing classification, regression, and convolutional neural network pipelines with careful cross-validation and explainability.',
  },
  {
    number: '02',
    title: 'Natural Language Processing',
    description:
      'Working with text preprocessing, TF-IDF representations, and transformer fine-tuning for sentiment and intent modeling.',
  },
  {
    number: '03',
    title: 'Data Modeling & SQL',
    description:
      'Cleaning messy tabular datasets, writing analytical SQL queries with joins and window functions, and building reproducible workflows.',
  },
  {
    number: '04',
    title: 'Frontend Engineering',
    description:
      'Translating model outputs into responsive, intuitive browser interfaces using semantic HTML, modern CSS, and JavaScript.',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    id: 'reva-be-aiml',
    degree: 'Bachelor of Engineering (B.E.)',
    branch: 'Artificial Intelligence and Machine Learning (AIML)',
    institution: 'REVA University',
    location: 'Bengaluru',
    status: 'Undergraduate Engineering Student',
    description:
      'Pursuing an undergraduate engineering degree dedicated to Artificial Intelligence and Machine Learning—combining mathematical foundations, classical computer science, database engineering, and practical hands-on modeling.',
    coursework: [
      'Machine Learning',
      'Data Structures & Algorithms',
      'Probability & Linear Algebra',
      'Database Management Systems (SQL)',
      'Python & C Programming',
      'Web Technologies (HTML, CSS, JS)',
      'Computer Vision Fundamentals',
      'Operating Systems',
    ],
    academicFocus: [
      {
        index: '01',
        title: 'AI & Statistical Modeling',
        detail:
          'Studying supervised learning, neural networks, evaluation methods, and the linear algebra behind modern models.',
      },
      {
        index: '02',
        title: 'Core Computer Science',
        detail:
          'Building problem-solving rigor through C programming, data structures, algorithmic thinking, and relational SQL databases.',
      },
      {
        index: '03',
        title: 'Applied Labs & Projects',
        detail:
          'Translating lecture concepts into working Python experiments, clean web interfaces, and collaborative campus builds.',
      },
    ],
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'languages',
    index: '01',
    title: 'Programming Languages',
    shortLabel: 'Languages',
    subtitle: 'Foundational scripting, problem-solving, and structured code.',
    iconKey: 'languages',
    skills: [
      {
        id: 'python',
        name: 'Python',
        category: 'languages',
        categoryLabel: 'Programming Languages',
        iconKey: 'python',
        summary: 'Data processing, scripting, machine learning, and NLP workflows.',
      },
      {
        id: 'c',
        name: 'C',
        category: 'languages',
        categoryLabel: 'Programming Languages',
        iconKey: 'c',
        summary: 'Core programming fundamentals, structured logic, and data structures.',
      },
    ],
  },
  {
    id: 'web',
    index: '02',
    title: 'Web Development',
    shortLabel: 'Web Dev',
    subtitle: 'Building responsive, accessible browser interfaces.',
    iconKey: 'web',
    skills: [
      {
        id: 'html',
        name: 'HTML',
        category: 'web',
        categoryLabel: 'Web Development',
        iconKey: 'html',
        summary: 'Semantic markup and clean document structure for web pages.',
      },
      {
        id: 'css',
        name: 'CSS',
        category: 'web',
        categoryLabel: 'Web Development',
        iconKey: 'css',
        summary: 'Responsive layouts, visual styling, typography, and transitions.',
      },
      {
        id: 'javascript',
        name: 'JavaScript',
        category: 'web',
        categoryLabel: 'Web Development',
        iconKey: 'javascript',
        summary: 'Interactive behavior, client-side logic, and DOM manipulation.',
      },
    ],
  },
  {
    id: 'ai-ml',
    index: '03',
    title: 'AI & Machine Learning',
    shortLabel: 'AI & ML',
    subtitle: 'Pattern recognition, anomaly detection, and language modeling.',
    iconKey: 'ai-ml',
    skills: [
      {
        id: 'machine-learning',
        name: 'Machine Learning',
        category: 'ai-ml',
        categoryLabel: 'AI & Machine Learning',
        iconKey: 'ml',
        summary: 'Supervised and unsupervised learning methods for pattern discovery.',
      },
      {
        id: 'nlp',
        name: 'Natural Language Processing',
        category: 'ai-ml',
        categoryLabel: 'AI & Machine Learning',
        iconKey: 'nlp',
        summary: 'Text preprocessing, feature extraction, and sentiment classification.',
      },
    ],
  },
  {
    id: 'database',
    index: '04',
    title: 'Database',
    shortLabel: 'Database',
    subtitle: 'Structured storage, relational schemas, and querying.',
    iconKey: 'database',
    skills: [
      {
        id: 'sql',
        name: 'SQL',
        category: 'database',
        categoryLabel: 'Database',
        iconKey: 'sql',
        summary: 'Writing relational queries, joins, filters, and data aggregations.',
      },
      {
        id: 'mysql',
        name: 'MySQL',
        category: 'database',
        categoryLabel: 'Database',
        iconKey: 'mysql',
        summary: 'Managing relational database tables, schemas, and queries.',
      },
    ],
  },
  {
    id: 'tools',
    index: '05',
    title: 'Tools',
    shortLabel: 'Tools',
    subtitle: 'Version control, collaboration, and daily development environment.',
    iconKey: 'tools',
    skills: [
      {
        id: 'git',
        name: 'Git',
        category: 'tools',
        categoryLabel: 'Tools',
        iconKey: 'git',
        summary: 'Tracking code history, branching, and managing project versions.',
      },
      {
        id: 'github',
        name: 'GitHub',
        category: 'tools',
        categoryLabel: 'Tools',
        iconKey: 'github',
        summary: 'Hosting repositories, sharing projects, and collaborating on code.',
      },
      {
        id: 'vs-code',
        name: 'VS Code',
        category: 'tools',
        categoryLabel: 'Tools',
        iconKey: 'vscode',
        summary: 'Primary code editor for Python, C, web development, and debugging.',
      },
    ],
  },
];

export const SKILLS: SkillItem[] = SKILL_GROUPS.flatMap((group) => group.skills);

export const PROJECTS: ProjectItem[] = [
  {
    id: 'financial-anomaly-detection',
    number: '01',
    title: 'Real-Time Anomaly Detection in Financial Transactions',
    subtitle: 'Unsupervised machine learning for identifying irregular transaction activity',
    category: 'AI & ML',
    image: '/src/assets/images/project_pulsepredict_ml_1796621289555.jpg',
    imageAlt:
      'Dark navy topographical distribution grid with subtle violet contour lines representing anomaly detection surfaces',
    summary:
      'An AI/ML project that identifies unusual financial transactions using unsupervised machine learning techniques.',
    overview:
      'Financial systems process continuous streams of transactions where labeled examples of suspicious activity are often limited or unavailable. This project applies unsupervised machine learning to learn normal transaction behavior and highlight irregular patterns in real time.',
    approach:
      'Structured transaction features are preprocessed and scaled in Python before applying unsupervised outlier-detection models to distinguish baseline activity from atypical transactions worth closer review.',
    stack: ['Python', 'Machine Learning', 'Unsupervised Learning', 'Pandas', 'Scikit-Learn'],
    highlights: [
      'Detects unusual transaction patterns without relying on pre-labeled anomaly categories.',
      'Preprocesses and normalizes numerical transaction attributes for consistent modeling.',
      'Designed around real-time screening workflows for flagging outlier records.',
    ],
  },
  {
    id: 'twitter-sentiment-analysis',
    number: '02',
    title: 'Sentiment Analysis on Twitter Data',
    subtitle: 'Natural language processing for three-class social text classification',
    category: 'NLP',
    image: '/src/assets/images/project_sentimind_nlp_1796621288863.jpg',
    imageAlt:
      'Layered smoked optical glass panes refracting soft silver and royal violet light waves representing language semantics',
    summary:
      'An NLP project that classifies Twitter text into Positive, Negative and Neutral sentiments.',
    overview:
      'Social media posts contain informal phrasing, abbreviations, hashtags, and varied tones. This natural language processing project cleans raw Twitter text and categorizes opinions into Positive, Negative, and Neutral sentiment classes.',
    approach:
      'Built a structured text preprocessing pipeline followed by feature extraction and sentiment classification in Python to categorize tweets clearly by polarity.',
    stack: ['Python', 'NLP', 'Machine Learning', 'Text Processing', 'Scikit-Learn'],
    highlights: [
      'Cleans and normalizes noisy tweet text including punctuation, stopwords, and formatting.',
      'Classifies each post into Positive, Negative, or Neutral sentiment categories.',
      'Demonstrates core natural language processing and supervised text classification fundamentals.',
    ],
  },
  {
    id: 'student-performance-analyzer',
    number: '03',
    title: 'Student Performance Analyzer',
    subtitle: 'Automated academic score summary and evaluation utility in Python',
    category: 'Python',
    diagramType: 'student-analyzer',
    imageAlt:
      'Minimalist dark navy and violet schematic diagram illustrating subject mark bars, total calculation, and average score line',
    summary:
      "A Python project that calculates students' total marks, average marks and performance.",
    overview:
      'Calculating totals, averages, and qualitative performance evaluations across multiple subjects can be repetitive and error-prone manually. This Python utility streamlines academic score evaluation into a clear, repeatable workflow.',
    approach:
      'Written with modular Python functions and clean conditional logic to accept subject marks, validate inputs, compute aggregate totals and averages, and output a clear performance summary.',
    stack: ['Python', 'Data Analysis', 'Modular Functions', 'Conditional Logic'],
    highlights: [
      'Computes total marks and average score across student subjects automatically.',
      'Evaluates overall student performance based on calculated mark summaries.',
      'Emphasizes readable, structured Python code and straightforward user interaction.',
    ],
  },
  {
    id: 'todo-list-web-app',
    number: '04',
    title: 'To-Do List Web Application',
    subtitle: 'Responsive daily task manager built with core web technologies',
    category: 'Web App',
    diagramType: 'todo-app',
    imageAlt:
      'Minimalist dark navy and purple web application interface schematic showing daily task creation, checkboxes, and delete actions',
    summary:
      'A web application that allows users to add, manage and delete daily tasks.',
    overview:
      'A clean, browser-based productivity application designed to help organize everyday responsibilities without clutter. Users can quickly enter new items, manage active tasks, and remove completed ones in a smooth interface.',
    approach:
      'Developed using semantic HTML5 structure, responsive CSS styling, and interactive JavaScript DOM manipulation to keep task updates immediate and intuitive across screen sizes.',
    stack: ['HTML', 'CSS', 'JavaScript', 'DOM Manipulation'],
    highlights: [
      'Supports adding new daily tasks cleanly through a straightforward input control.',
      'Enables managing and tracking ongoing items directly inside the browser.',
      'Provides instant task deletion with responsive layout support for desktop and mobile.',
    ],
  },
  {
    id: 'smart-campus-analytics',
    number: '05',
    title: 'Smart Campus Analytics',
    subtitle: 'Data-driven insights and analytics for smarter campus operations',
    category: 'AI & ML',
    diagramType: 'smart-campus-analytics',
    imageAlt:
      'Dark navy and purple analytical schematic illustrating campus activity streams, trend curves, and structured data views',
    summary:
      'An analytics project focused on organizing and analyzing campus data to uncover meaningful patterns and support smarter decision-making.',
    overview:
      'Universities generate continuous streams of operational, academic, and facility usage data across departments. Smart Campus Analytics brings structured data processing and analytical modeling together to make campus trends easier to explore and understand.',
    approach:
      'Built around structured Python data workflows, clean exploratory analysis, and visual reporting patterns designed to transform raw campus records into actionable insights.',
    stack: ['Python', 'Data Analytics', 'Machine Learning', 'SQL', 'Visualization'],
    highlights: [
      'Structures and processes multi-source campus datasets for clear analytical review.',
      'Surfaces usage trends and patterns to support informed campus planning.',
      'Source code and project documentation published on GitHub.',
    ],
    githubUrl: 'https://github.com/vyshnavijagadeesh2007/smart-campus-analytics',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-slot-1',
    title: 'Certificate Name',
    platform: 'Issuing Platform',
    completionDate: 'Month Year',
    note: 'Add a short note about what this course or certification covered.',
    isPlaceholder: true,
  },
  {
    id: 'cert-slot-2',
    title: 'Certificate Name',
    platform: 'Issuing Platform',
    completionDate: 'Month Year',
    note: 'Add a short note about what this course or certification covered.',
    isPlaceholder: true,
  },
  {
    id: 'cert-slot-3',
    title: 'Certificate Name',
    platform: 'Issuing Platform',
    completionDate: 'Month Year',
    note: 'Add a short note about what this course or certification covered.',
    isPlaceholder: true,
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'ach-slot-1',
    category: 'Academic',
    title: 'Academic Achievement Title',
    organization: 'Institution or Department',
    date: 'Month Year',
    description:
      'Add details about an academic honor, merit recognition, or semester milestone.',
    isPlaceholder: true,
  },
  {
    id: 'ach-slot-2',
    category: 'Award',
    title: 'Award or Competition Title',
    organization: 'Event or Organization',
    date: 'Month Year',
    description:
      'Highlight an award, coding contest recognition, or hackathon participation.',
    isPlaceholder: true,
  },
  {
    id: 'ach-slot-3',
    category: 'Accomplishment',
    title: 'Accomplishment Title',
    organization: 'Club, Workshop, or Initiative',
    date: 'Month Year',
    description:
      'Share a technical workshop, student club contribution, or personal milestone.',
    isPlaceholder: true,
  },
];

export const MARQUEE_ITEMS = [
  'Python',
  'Machine Learning',
  'Computer Vision',
  'Natural Language Processing',
  'SQL & Relational Data',
  'C Programming',
  'HTML & CSS',
  'JavaScript',
  'Data Structures',
];
