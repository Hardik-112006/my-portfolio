/**
 * Central portfolio data — built from Hardik Talwar's resume (RESUME.pdf) and verified profile details.
 * Every fact on the site comes from this file.
 */

export type Palette = { from: string; via: string; to: string; accent: string };

/** Single source of truth for resume and flagship project links across all four profiles. */
export const RESUME_CONFIG = {
  url: '/assets/Hardik_Talwar_Resume.pdf',
  downloadName: 'Hardik_Talwar_Resume.pdf',
} as const;

export const RECEIPTMIND_LINKS = {
  liveDemo: 'https://receiptmind-eu57.onrender.com/',
  github: 'https://github.com/Hardik-112006/RECEIPTMIND.git',
} as const;

export const BRIEFREADY_LINKS = {
  liveDemo: 'https://briefready-one-iota.vercel.app/',
  github: 'https://github.com/Hardik-112006/BREIFREADY.git',
} as const;

export const profile = {
  fullName: 'Hardik Talwar',
  displayName: 'Hardik Talwar',
  firstName: 'HARDIK TALWAR',
  seriesTag: 'SOFTWARE ENGINEER',
  /** Fictional studio card shown at the very start of the opening sequence. */
  originalLabel: 'A TALWAR ORIGINAL',
  role: 'Software Engineer Intern Candidate | Full Stack & Python Full Stack',
  heroTagline: 'Engineering Ideas Into Real-World Applications.',
  aboutQuote: 'I build scalable applications, solve real-world problems, and turn ideas into working products.',
  tagline: ['Full Stack Developer', 'Python Full Stack', 'Open Source Contributor'],
  intro:
    'Third-year B.Tech CSE student at Babu Banarasi Das University (CGPA: 8.02/10). I build and deploy full-stack applications using React, TypeScript, Django REST Framework, FastAPI, Node.js, Express.js, and PostgreSQL, covering REST API design, AI requirement analysis, and multimodal LLM integration.',
  summaryParagraphs: [
    'I am a third-year B.Tech Computer Science and Engineering student at Babu Banarasi Das University with a CGPA of 8.02/10.',
    'I build and deploy full-stack web applications using React, Next.js, TypeScript, Node.js, Express.js, Django REST Framework, FastAPI, and PostgreSQL.',
    'My recent builds include BriefReady (AI-powered project brief & freelancer collaboration platform), ReceiptMind (7-agent AI budget management with Gemma 4, JWT, and PayPal APIs), and TechNeekX (RBAC community reporting with DRF and pytest).',
    'I am an open-source contributor through Elite Coders Winter of Code (EWOC 2026) with 10+ merged PRs, about 150 DSA problems solved, and strong foundations in OOP.',
    'As Managing Director of TechNeekX, I lead a 3,000+ member tech community behind 5+ hackathons and technical events.',
  ],
  location: 'Lucknow, Uttar Pradesh, India',
  email: 'hardiktalwar2006@gmail.com',
  phone: '+91 7706859594',
  links: {
    linkedin: 'https://www.linkedin.com/in/hardik-talwar-66b362335',
    github: 'https://github.com/Hardik-112006',
    leetcode: 'https://leetcode.com/u/hardik112006/',
  },
  resumePdf: RESUME_CONFIG.url,
  resumeDownloadName: RESUME_CONFIG.downloadName,
  portrait: {
    src: '/assets/portrait-720.webp',
    srcSet: '/assets/portrait-420.webp 420w, /assets/portrait-720.webp 720w, /assets/portrait-1100.webp 1100w',
    alt: 'Portrait of Hardik Talwar',
  },
  interests: ['Full-Stack Architecture', 'Open Source', 'LLM Integration', 'System Design'],
  coursework: [
    'Data Structures & Algorithms',
    'Object-Oriented Programming',
    'Database Management Systems',
    'Operating Systems',
    'Computer Networks',
  ],
};

export const education = [
  {
    school: 'Babu Banarasi Das University',
    place: 'Lucknow, Uttar Pradesh',
    degree: 'B.Tech, Computer Science and Engineering',
    period: '2024 – 2028',
    score: 'CGPA: 8.02/10',
  },
  {
    school: 'Christ Church College',
    place: 'Lucknow, Uttar Pradesh',
    degree: 'Senior Secondary (Class X & XII)',
    period: '2024',
    score: 'Percentage: 90%',
  },
];

export const experience = [
  {
    company: 'Elite Coders Winter of Code (EWOC 2026)',
    role: 'Open Source Contributor',
    place: 'Remote',
    period: 'January 2026 – March 2026',
    points: [
      'Submitted 10+ pull requests across open-source repositories during the 3-month program.',
      'Contributed bug fixes, new features, and technical documentation.',
      'Collaborated with project maintainers using Git and GitHub workflows.',
      'Participated in issue triage, feature branching, and peer code reviews.',
    ],
  },
  {
    company: 'TechNeekX',
    role: 'Managing Director',
    place: 'Lucknow, India',
    period: 'April 2026 – Present',
    points: [
      'Leading a 3,000+ member tech community behind 5+ hackathons and technical events engaging 500+ participants.',
      'Driving technical collaboration, peer mentorship, and hands-on community growth.',
    ],
  },
];

export type Metric = { value: string; label: string };

export type Project = {
  id: string;
  title: string;
  shortTitle: string;
  year: string;
  genre: string;
  logline: string;
  stack: string[];
  build: string[];
  features: string[];
  metrics: Metric[];
  github?: string;
  liveDemo?: string;
  palette: Palette;
  motif: 'shield' | 'flow' | 'tenants' | 'ai';
};

export const projects: Project[] = [
  {
    id: 'briefready',
    title: 'BriefReady – AI-Powered Project Brief & Freelancer Collaboration Platform',
    shortTitle: 'BriefReady',
    year: '2026',
    genre: 'AI & Full Stack Web Application',
    logline:
      'AI-powered project requirement intelligence and collaboration platform that turns unstructured client requests into evidence-backed, approved project briefs using Google Gemini.',
    stack: ['React.js', 'JavaScript', 'Tailwind CSS', 'Python', 'FastAPI', 'PostgreSQL', 'Google Gemini', 'React Flow', 'Pytest', 'Vercel'],
    build: [
      'Developed an AI-powered full-stack platform that transforms unstructured client project requests into structured, evidence-backed briefs classified into Confirmed, Unclear, and Missing requirements.',
      'Implemented Google Gemini requirement analysis, adaptive 2-round clarification MCQs with conditional ask_if branching, and automated Unclear-to-Confirmed promotion backed by verbatim client evidence.',
      'Built end-to-end client–freelancer collaboration workflows covering freelancer matching, brief versioning and approval locking, Build Plan phase tracking, and final website delivery.',
      'Engineered the React 18 + Tailwind CSS frontend (with React Flow traceability graphs) and FastAPI + SQLAlchemy backend with PostgreSQL storage and Pytest/Vitest test coverage.',
    ],
    features: [
      'Evidence-backed requirement classification (Confirmed, Unclear, Missing)',
      'Google Gemini AI analysis with rule-based fallback',
      'Adaptive 2-round clarification MCQs with conditional ask_if branching',
      'Client–freelancer matching, brief versioning & approval locking',
      'Interactive Build Plan tracking & website delivery workflow',
      'React Flow requirement traceability graph & Pytest/Vitest suites',
    ],
    metrics: [
      { value: '3-Stage', label: 'gated workflow' },
      { value: 'Gemini', label: 'requirement AI' },
      { value: '120+', label: 'adaptive MCQ bank' },
      { value: 'FastAPI', label: 'PostgreSQL backend' },
      { value: 'Vercel', label: 'live deployment' },
    ],
    liveDemo: BRIEFREADY_LINKS.liveDemo,
    github: BRIEFREADY_LINKS.github,
    palette: { from: '#16091f', via: '#3c185e', to: '#08060d', accent: '#c084fc' },
    motif: 'shield',
  },
  {
    id: 'receiptmind',
    title: 'ReceiptMind – AI-Powered Budget Management Platform',
    shortTitle: 'ReceiptMind',
    year: '2026',
    genre: 'AI & Full Stack Web Application',
    logline:
      'AI-powered budget management and receipt scanning platform featuring a 7-agent AI orchestrator, multimodal Gemma 4 extraction, PayPal workflows, and JWT-secured PostgreSQL analytics.',
    stack: ['TypeScript', 'React', 'Node.js', 'Express.js', 'PostgreSQL', 'Gemma 4 (OpenRouter)', 'JWT', 'PayPal APIs', 'GitHub Actions', 'Vercel'],
    build: [
      'Engineered a 7-agent AI architecture with an orchestrator coordinating expense extraction, cross-context insights, budget reallocation, emergency contribution planning, PayPal payment workflows, and audit verification.',
      'Integrated multimodal Gemma 4 through OpenRouter into a Node.js/Express.js backend, extracting merchant, amount, date, tax, and category data from receipt images and reducing manual entry.',
      'Implemented PostgreSQL-backed expense management with AI-assisted categorization, budget tracking, financial insights, and a spending dashboard, achieving 98% field-level extraction accuracy on a 20-receipt test set in 4–5 seconds.',
      'Secured backend access with JWT authentication and automated workflows with GitHub Actions.',
    ],
    features: [
      '7-agent AI orchestrator (extraction, insights, budget reallocation, PayPal workflows & audit)',
      'Multimodal Gemma 4 integration via OpenRouter (98% field-level accuracy, 4–5s processing)',
      'PostgreSQL-backed expense & budget management',
      'JWT authentication & GitHub Actions CI/CD workflows',
      'PayPal APIs integration for payment workflows',
      'Interactive spending dashboard & financial insights',
    ],
    metrics: [
      { value: '98%', label: 'field-level accuracy' },
      { value: '7-Agent', label: 'AI orchestrator' },
      { value: '4–5s', label: 'receipt processing' },
      { value: 'JWT + CI', label: 'GitHub Actions' },
      { value: 'Render', label: 'live deployment' },
    ],
    liveDemo: RECEIPTMIND_LINKS.liveDemo,
    github: RECEIPTMIND_LINKS.github,
    palette: { from: '#061712', via: '#0f4434', to: '#050a08', accent: '#34d399' },
    motif: 'ai',
  },
  {
    id: 'techneekx',
    title: 'TechNeekX – Community Reporting & Task Management System',
    shortTitle: 'TechNeekX',
    year: '2026',
    genre: 'Full Stack Web Application',
    logline:
      'A full-stack community reporting and task management platform designed to streamline hierarchical task allocation, submission, review, and performance tracking.',
    stack: ['Python', 'Django REST Framework', 'PostgreSQL', 'React', 'TypeScript', 'Tailwind CSS', 'pytest'],
    build: [
      'Designed REST APIs and PostgreSQL data models for task assignments, deadlines, progress tracking, evidence submissions, and approval workflows.',
      'Implemented Role-Based Access Control (RBAC) for Officials, Core Team Leads, and Members, with role-specific dashboards and permission-based task management.',
      'Developed a full-stack platform supporting hierarchical task allocation, submission, and review with status management, correction requests, activity history, and leaderboard-based scoring.',
      'Tested the application backend with pytest.',
    ],
    features: [
      'Hierarchical task allocation',
      'Role-Based Access Control (RBAC)',
      'Separate dashboards for Officials, Core Team Leads, and Members',
      'RESTful APIs & PostgreSQL database integration',
      'Task deadlines and progress tracking',
      'Evidence submission and review',
      'Approval and correction workflows',
      'Activity history, leaderboard scoring & pytest test suite',
    ],
    metrics: [
      { value: '3', label: 'RBAC dashboard roles' },
      { value: '3,000+', label: 'community members' },
      { value: 'DRF', label: 'RESTful API backend' },
      { value: 'pytest', label: 'automated test suite' },
      { value: 'PostgreSQL', label: 'relational database' },
    ],
    github: 'https://github.com/Hardik-112006/TECHNEEKX-REPORTING-SYSTEM',
    palette: { from: '#0c1118', via: '#1b2636', to: '#07090d', accent: '#60a5fa' },
    motif: 'tenants',
  },
  {
    id: 'qureflow',
    title: 'QureFlow – Doctor Appointment & Queue Management System',
    shortTitle: 'QureFlow',
    year: '2026',
    genre: 'Full Stack Web Application',
    logline:
      'A doctor appointment and queue management platform that simplifies appointment booking, digital token generation, and real-time patient queue tracking.',
    stack: ['Python', 'Django', 'Django REST Framework', 'PostgreSQL', 'JavaScript', 'HTML5', 'CSS3'],
    build: [
      'Built online appointment booking with digital token generation, real-time queue position updates, and estimated waiting times.',
      'Implemented role-based access control for four user roles (Patient, Doctor, Receptionist, Admin) across scheduling, walk-in queue management, consultation tracking, live updates, and prescription management.',
      'Designed 15+ REST API endpoints using Django REST Framework and PostgreSQL to power role-specific dashboards and workflows.',
    ],
    features: [
      'Online appointment booking & digital token generation',
      'Real-time queue tracking & estimated waiting times',
      'Four user roles: Patient, Doctor, Receptionist, Admin',
      'Doctor scheduling & walk-in queue management',
      'Consultation tracking & prescription management',
      '15+ REST API endpoints',
    ],
    metrics: [
      { value: '15+', label: 'REST API endpoints' },
      { value: '4', label: 'user roles (RBAC)' },
      { value: '5', label: 'hospital workflows' },
      { value: 'Real-time', label: 'queue & wait tracking' },
      { value: 'Render', label: 'live deployment' },
    ],
    liveDemo: 'https://qure-flow.vercel.app/',
    github: 'https://github.com/Hardik-112006/DOCTOR-APPOINTMENT-AND-QUEUE-MANAGEMENT',
    palette: { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' },
    motif: 'flow',
  },
];

export type Achievement = {
  id: string;
  title: string;
  org: string;
  detail: string;
  laurel: string;
  link?: string;
};

export const achievements: Achievement[] = [
  {
    id: 'tech-quest',
    title: '1st Position',
    org: 'Tech-Quest 2026 · Allahabad University',
    detail: 'Ranked 1st among 5,000+ participants (Top 0.02%).',
    laurel: 'Top 0.02%',
  },
  {
    id: 'unstop-daily',
    title: '22nd Rank',
    org: 'Unstop Daily Series 2026',
    detail: 'Secured 22nd rank in the Management & Tech Series.',
    laurel: 'National Rank',
  },
  {
    id: 'codeslayer',
    title: 'Top 50 Finalist',
    org: 'CodeSlayer 2K26 · NIT Delhi',
    detail: 'Selected among Top 50 Finalists in the national hackathon.',
    laurel: 'Hackathon Finalist',
  },
  {
    id: 'shaastra',
    title: 'Reverse Coding X',
    org: 'Shaastra 2026 · IIT Madras',
    detail: 'Participated in Reverse Coding X at IIT Madras.',
    laurel: 'IIT Madras',
  },
  {
    id: 'tata-crucible',
    title: 'Campus Competitor',
    org: 'Tata Crucible Campus 2025',
    detail: 'Competed in the Tata Crucible Campus Quiz 2025.',
    laurel: 'Tata Crucible',
  },
  {
    id: 'dsa-leetcode',
    title: '150+ DSA Problems',
    org: 'LeetCode · Coding Platforms',
    detail: 'Solved about 150 Data Structures & Algorithms problems across coding platforms.',
    laurel: 'Problem Solving',
    link: 'https://leetcode.com/u/hardik112006/',
  },
  {
    id: 'virtual-programs',
    title: '4 Programs Completed',
    org: 'Deloitte • AWS • TCS • J.P. Morgan',
    detail: 'Completed four industry Virtual Experience Programs.',
    laurel: 'Industry Exposure',
  },
];

export type Certification = { issuer: string; name: string; link?: string };

export const certifications: Certification[] = [
  { issuer: 'Deloitte', name: 'Virtual Experience Program' },
  { issuer: 'AWS', name: 'Virtual Experience Program' },
  { issuer: 'TCS', name: 'Virtual Experience Program' },
  { issuer: 'J.P. Morgan', name: 'Virtual Experience Program' },
  { issuer: 'EWOC 2026', name: 'Open Source Contributor (10+ PRs)' },
  { issuer: 'TechNeekX', name: 'Managing Director — 3,000+ Member Community' },
];

export type Skill = { name: string; mono: string; note?: string };
export type SkillCategory = { id: string; title: string; subtitle: string; skills: Skill[] };

export const skillCategories: SkillCategory[] = [
  {
    id: 'languages',
    title: 'Programming Languages',
    subtitle: 'Systems, backend & web languages',
    skills: [
      { name: 'Java', mono: 'Jv' },
      { name: 'C++', mono: 'C+' },
      { name: 'C', mono: 'C' },
      { name: 'Python', mono: 'Py' },
      { name: 'JavaScript (ES6+)', mono: 'Js' },
      { name: 'TypeScript', mono: 'Ts' },
      { name: 'SQL', mono: 'Sq' },
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    subtitle: 'Modern React & responsive UI',
    skills: [
      { name: 'Next.js (App Router)', mono: 'Nx' },
      { name: 'React.js', mono: 'Re' },
      { name: 'Tailwind CSS', mono: 'Tw' },
      { name: 'HTML5', mono: 'H5' },
      { name: 'CSS3', mono: 'C3' },
      { name: 'Responsive Web Design', mono: 'Rw' },
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    subtitle: 'APIs, auth & server frameworks',
    skills: [
      { name: 'Node.js', mono: 'No' },
      { name: 'Express.js', mono: 'Ex' },
      { name: 'Django', mono: 'Dj' },
      { name: 'Django REST Framework', mono: 'Dr' },
      { name: 'RESTful APIs', mono: 'Ap' },
      { name: 'JWT Authentication', mono: 'Jw' },
      { name: 'OAuth 2.0', mono: 'Oa' },
    ],
  },
  {
    id: 'databases-ai',
    title: 'Databases & AI',
    subtitle: 'Data modeling & LLM integration',
    skills: [
      { name: 'PostgreSQL', mono: 'Pg' },
      { name: 'MySQL', mono: 'My' },
      { name: 'Database Design', mono: 'Dd' },
      { name: 'JSON', mono: 'Js' },
      { name: 'LLM API Integration', mono: 'Ai' },
      { name: 'Groq SDK', mono: 'Gq' },
      { name: 'OpenRouter', mono: 'Or' },
    ],
  },
  {
    id: 'tools',
    title: 'Developer Tools',
    subtitle: 'Version control, testing & deployment',
    skills: [
      { name: 'Git', mono: 'Gt' },
      { name: 'GitHub', mono: 'Gh' },
      { name: 'GitHub Actions', mono: 'Ga' },
      { name: 'pytest', mono: 'Pt' },
      { name: 'Vercel', mono: 'Vc' },
      { name: 'Render', mono: 'Rd' },
      { name: 'Netlify', mono: 'Nl' },
      { name: 'VS Code', mono: 'Vs' },
    ],
  },
  {
    id: 'coursework',
    title: 'CS Fundamentals',
    subtitle: 'Core academic coursework',
    skills: [
      { name: 'Data Structures & Algorithms', mono: 'Ds' },
      { name: 'Object-Oriented Programming', mono: 'Oo' },
      { name: 'DBMS', mono: 'Db' },
      { name: 'Operating Systems', mono: 'Os' },
      { name: 'Computer Networks', mono: 'Cn' },
    ],
  },
];

/**
 * Factual cross-references shown when a skill card is hovered/tapped.
 */
export const skillEvidence: Record<string, string[]> = {
  Python: ['BriefReady', 'TechNeekX', 'QureFlow'],
  TypeScript: ['ReceiptMind', 'TechNeekX'],
  'React.js': ['BriefReady', 'ReceiptMind', 'TechNeekX'],
  'Tailwind CSS': ['BriefReady', 'TechNeekX'],
  'Node.js': ['ReceiptMind'],
  'Express.js': ['ReceiptMind'],
  'Django REST Framework': ['TechNeekX', 'QureFlow'],
  Django: ['QureFlow'],
  PostgreSQL: ['BriefReady', 'ReceiptMind', 'TechNeekX', 'QureFlow'],
  'JWT Authentication': ['BriefReady', 'ReceiptMind'],
  'LLM API Integration': ['BriefReady (Google Gemini)', 'ReceiptMind (7-Agent Gemma 4)'],
  OpenRouter: ['ReceiptMind'],
  'JavaScript (ES6+)': ['BriefReady', 'QureFlow'],
  HTML5: ['QureFlow'],
  CSS3: ['QureFlow'],
  'RESTful APIs': ['BriefReady', 'TechNeekX', 'QureFlow (15+ endpoints)'],
  Git: ['EWOC 2026 (10+ PRs)'],
  GitHub: ['EWOC 2026', 'BriefReady', 'ReceiptMind', 'TechNeekX', 'QureFlow'],
  'GitHub Actions': ['BriefReady', 'ReceiptMind'],
  pytest: ['BriefReady', 'TechNeekX'],
  Vercel: ['BriefReady Live'],
  Render: ['ReceiptMind Live', 'QureFlow Live'],
};

export type Episode = {
  code: string;
  title: string;
  description: string;
  tags: string[];
  runtime: string;
  palette: Palette;
  liveDemo?: string;
  github?: string;
};

export type Season = {
  number: number;
  title: string;
  period: string;
  synopsis: string;
  episodes: Episode[];
};

const crimson: Palette = { from: '#24060b', via: '#6e0d1d', to: '#09070a', accent: '#ff3d5a' };
const amber: Palette = { from: '#1c1003', via: '#6b3c06', to: '#0a0806', accent: '#ffb547' };
const ocean: Palette = { from: '#04121f', via: '#0f4c6e', to: '#05080d', accent: '#4cc9ff' };
const violet: Palette = { from: '#120822', via: '#3d1a6e', to: '#07060c', accent: '#b98bff' };
const jade: Palette = { from: '#03150f', via: '#0d5a40', to: '#050a08', accent: '#46e3a8' };

export const seasons: Season[] = [
  {
    number: 1,
    title: 'Academic Foundation',
    period: '2024',
    synopsis: 'Completed Senior Secondary (Class X & XII) at Christ Church College with 90%, building strong analytical roots.',
    episodes: [
      {
        code: 'S01 E01',
        title: 'Christ Church College',
        description: 'Senior Secondary (Class X & XII) — graduated with 90% in 2024.',
        tags: ['90%', 'Senior Secondary'],
        runtime: '2024',
        palette: amber,
      },
    ],
  },
  {
    number: 2,
    title: 'B.Tech & Engineering Core',
    period: '2024 – 2028',
    synopsis: 'Third-year B.Tech student at Babu Banarasi Das University (CGPA: 8.02/10) mastering CS fundamentals and full-stack development.',
    episodes: [
      {
        code: 'S02 E01',
        title: 'Babu Banarasi Das University',
        description: 'Bachelor of Technology (B.Tech) with a CGPA of 8.02/10.',
        tags: ['B.Tech', 'CGPA 8.02/10'],
        runtime: '2024 – 2028',
        palette: violet,
      },
      {
        code: 'S02 E02',
        title: 'Core Coursework',
        description: 'Data Structures & Algorithms, OOP, DBMS, Operating Systems, and Computer Networks.',
        tags: ['DSA', 'OOP', 'DBMS', 'OS', 'CN'],
        runtime: 'CS Core',
        palette: ocean,
      },
    ],
  },
  {
    number: 3,
    title: 'Open Source & Experience',
    period: 'Jan 2026 – Mar 2026',
    synopsis: 'Open Source Contributor at Elite Coders Winter of Code (EWOC 2026), shipping production PRs and collaborating with maintainers.',
    episodes: [
      {
        code: 'S03 E01',
        title: 'EWOC 2026 Contributor',
        description: 'Submitted 10+ pull requests covering bug fixes, features, and documentation across open-source repositories.',
        tags: ['10+ PRs', 'Open Source', 'Git & GitHub'],
        runtime: 'Jan – Mar 2026',
        palette: jade,
      },
      {
        code: 'S03 E02',
        title: 'Maintainer Collaboration',
        description: 'Worked with Git/GitHub workflows, issue triage, branching strategies, and peer code reviews.',
        tags: ['Issue Triage', 'Code Reviews'],
        runtime: 'EWOC 2026',
        palette: ocean,
      },
    ],
  },
  {
    number: 4,
    title: 'Full-Stack Productions',
    period: '2026',
    synopsis: 'Designed, built, and deployed major full-stack applications with RBAC, RESTful APIs, OAuth 2.0, and PostgreSQL.',
    episodes: [
      {
        code: 'S04 E01',
        title: 'TechNeekX Platform',
        description: 'Community reporting & task management system with hierarchical task allocation, RBAC dashboards, and leaderboard scoring.',
        tags: ['React', 'TypeScript', 'DRF', 'PostgreSQL'],
        runtime: 'Full Stack',
        palette: crimson,
      },
      {
        code: 'S04 E02',
        title: 'QureFlow Live',
        description: 'Doctor appointment & real-time queue management system with 4 RBAC roles, digital tokens, and 15+ REST endpoints deployed on Render.',
        tags: ['Django', 'DRF', 'PostgreSQL', 'Render'],
        runtime: 'Live Demo',
        palette: ocean,
        liveDemo: 'https://qure-flow.vercel.app/',
      },
      {
        code: 'S04 E03',
        title: 'ReceiptMind',
        description: '7-agent AI budget management platform with Gemma 4 extraction (98% accuracy), JWT auth, PayPal APIs, and PostgreSQL analytics.',
        tags: ['TypeScript', 'React', 'Node.js', 'Express.js', 'PostgreSQL', 'Gemma 4', 'JWT', 'PayPal APIs'],
        runtime: 'Full Stack',
        palette: jade,
        liveDemo: RECEIPTMIND_LINKS.liveDemo,
        github: RECEIPTMIND_LINKS.github,
      },
      {
        code: 'S04 E04',
        title: 'BriefReady',
        description: 'AI project requirement intelligence & client–freelancer collaboration platform with Google Gemini analysis, adaptive MCQs, and brief locking.',
        tags: ['React.js', 'Python', 'FastAPI', 'PostgreSQL', 'Google Gemini', 'Pytest', 'Vercel'],
        runtime: 'Live Demo',
        palette: violet,
        liveDemo: BRIEFREADY_LINKS.liveDemo,
        github: BRIEFREADY_LINKS.github,
      },
    ],
  },
  {
    number: 5,
    title: 'Leadership & Recognition',
    period: '2025 – Present',
    synopsis: 'Leading TechNeekX as Managing Director and competing at national hackathons and tech events.',
    episodes: [
      {
        code: 'S05 E01',
        title: 'Managing Director — TechNeekX',
        description: 'Leading a 3,000+ member tech community and organizing 5+ hackathons & technical events engaging 500+ participants.',
        tags: ['Leadership', '3,000+ Members', '500+ Participants'],
        runtime: 'Apr 2026 – Present',
        palette: crimson,
      },
      {
        code: 'S05 E02',
        title: 'National Competitions',
        description: '1st of 5,000+ at Tech-Quest 2026 (Allahabad University), Rank 22 in Unstop Daily Series 2026, Top 50 Finalist at CodeSlayer 2K26 (NIT Delhi).',
        tags: ['Top 0.02%', 'NIT Delhi', 'IIT Madras'],
        runtime: 'Achievements',
        palette: amber,
      },
    ],
  },
];

export type TopPick = { label: string; title: string; detail: string; palette: Palette };

export const topPicks: TopPick[] = [
  { label: 'AI Platform', title: 'BriefReady', detail: 'Google Gemini • Adaptive MCQs • FastAPI • Live on Vercel', palette: violet },
  { label: 'AI Flagship', title: 'ReceiptMind', detail: '7-Agent AI • Gemma 4 • 98% Accuracy • Live on Render', palette: jade },
  { label: 'National Rank #1', title: 'Tech-Quest 2026', detail: '1st among 5,000+ participants • Top 0.02%', palette: crimson },
  { label: 'Full Stack Original', title: 'TechNeekX', detail: 'RBAC • React • TypeScript • DRF • pytest • PostgreSQL', palette: amber },
  { label: 'Live Production', title: 'QureFlow', detail: '15+ REST APIs • 4 Roles • Live on Render', palette: ocean },
  { label: 'Open Source', title: 'EWOC 2026', detail: '10+ Merged PRs • Jan – Mar 2026', palette: jade },
  { label: 'Leadership', title: 'Managing Director', detail: '3,000+ members • 5+ events • 500+ participants', palette: crimson },
  { label: 'DSA & Algorithms', title: '150+ Problems', detail: 'Solved across LeetCode & coding platforms', palette: violet },
  { label: 'National Hackathon', title: 'CodeSlayer 2K26', detail: 'Top 50 Finalist • NIT Delhi', palette: amber },
  { label: 'Competition', title: 'Shaastra 2026', detail: 'Reverse Coding X • IIT Madras', palette: ocean },
  { label: 'Academics', title: 'B.Tech CSE 8.02', detail: 'Babu Banarasi Das University • 2024–2028', palette: violet },
];

/** Slides for the "▶ Play Intro" cinematic sequence. */
export type IntroSlide = { kicker: string; title: string; lines: string[]; chips?: string[] };

export const introSlides: IntroSlide[] = [
  {
    kicker: 'Identity',
    title: 'Hardik Talwar',
    lines: ['Software Developer | Full Stack Developer', 'Lucknow, Uttar Pradesh, India'],
    chips: ['Next.js', 'React', 'TypeScript', 'Django', 'PostgreSQL'],
  },
  {
    kicker: 'Education',
    title: 'B.Tech · 8.02 CGPA',
    lines: ['Babu Banarasi Das University (2024–2028)', 'Christ Church College — 90% (2024)'],
    chips: ['DSA', 'OOP', 'DBMS', 'OS', 'CN'],
  },
  {
    kicker: 'Open Source',
    title: 'EWOC 2026',
    lines: ['Open Source Contributor · Jan 2026 – Mar 2026', 'Submitted 10+ pull requests · Issue triage & code reviews'],
  },
  {
    kicker: 'Projects',
    title: 'Flagship Full-Stack Builds',
    lines: [
      'BriefReady — AI Project Brief & Freelancer Collaboration (Gemini, FastAPI)',
      'ReceiptMind — 7-Agent AI Budget Management (98% accuracy, Gemma 4, JWT)',
      'TechNeekX — Hierarchical Task & Community Reporting (RBAC, DRF, pytest)',
    ],
  },
  {
    kicker: 'Leadership',
    title: 'TechNeekX Director',
    lines: ['Managing Director · April 2026 – Present', '3,000+ member community · 5+ events · 500+ participants'],
  },
  {
    kicker: 'Recognition',
    title: 'Top 0.02% Winner',
    lines: [
      '1st of 5,000+ at Tech-Quest 2026 (Allahabad University)',
      'Rank 22 Unstop Daily Series · Top 50 CodeSlayer 2K26 (NIT Delhi)',
    ],
  },
];

export type ProfileId = 'visitor' | 'recruiter' | 'developer' | 'client';
export type SectionId = 'about' | 'journey' | 'originals' | 'picks' | 'skills' | 'moments' | 'story';

export type ViewerProfile = {
  id: ProfileId;
  name: string;
  blurb: string;
  color: string;
  order: SectionId[];
  projectOrder: string[];
  defaultSeasonIndex: number;
  heroBadge: string;
  heroFocus: string;
  heroPrimaryCta: 'projects' | 'resume' | 'contact';
  projectsHeading: {
    kicker: string;
    title: string;
    description: string;
  };
};

export const viewerProfiles: ViewerProfile[] = [
  {
    id: 'visitor',
    name: 'General Visitor',
    blurb: 'Overview, highlights & flagship builds',
    color: '#e5132b',
    order: ['about', 'originals', 'picks', 'skills', 'moments', 'journey', 'story'],
    projectOrder: ['briefready', 'receiptmind', 'qureflow', 'techneekx'],
    defaultSeasonIndex: 4,
    heroBadge: 'GENERAL OVERVIEW · HIGHLIGHTS & BUILDS',
    heroFocus: 'Third-year B.Tech CSE builder crafting AI-powered platforms like BriefReady and ReceiptMind, full-stack web apps, and a 3,000+ developer community.',
    heroPrimaryCta: 'projects',
    projectsHeading: {
      kicker: `${projects.length} Originals · 2026`,
      title: 'FEATURED PROJECTS',
      description: 'An engaging tour of flagship AI and full-stack productions — BriefReady, ReceiptMind, QureFlow, and TechNeekX. Open any project for full details.',
    },
  },
  {
    id: 'recruiter',
    name: 'Recruiter',
    blurb: 'Resume, experience, skills & education first',
    color: '#4cc9ff',
    order: ['story', 'journey', 'skills', 'moments', 'originals', 'about', 'picks'],
    projectOrder: ['briefready', 'receiptmind', 'techneekx', 'qureflow'],
    defaultSeasonIndex: 2,
    heroBadge: 'RECRUITER BRIEF · B.TECH CSE · 8.02 CGPA',
    heroFocus: 'Software Engineer Intern candidate shipping AI & full-stack apps (BriefReady, ReceiptMind, TechNeekX), EWOC 2026 open-source PRs, 150+ DSA problems solved, and 3,000+ community leadership.',
    heroPrimaryCta: 'resume',
    projectsHeading: {
      kicker: 'Production Impact · Engineering Track',
      title: 'FLAGSHIP PROJECTS',
      description: 'Production-tested AI and full-stack systems built with React, TypeScript, FastAPI, Django REST Framework, Node.js, and PostgreSQL — ordered by engineering impact.',
    },
  },
  {
    id: 'developer',
    name: 'Developer',
    blurb: 'GitHub repos, architecture, stack & OSS first',
    color: '#46e3a8',
    order: ['originals', 'skills', 'journey', 'about', 'moments', 'picks', 'story'],
    projectOrder: ['receiptmind', 'briefready', 'techneekx', 'qureflow'],
    defaultSeasonIndex: 2,
    heroBadge: 'DEVELOPER MODE · ARCHITECTURE & SOURCE',
    heroFocus: 'RESTful APIs, 7-agent LLM orchestration (Gemma 4), Google Gemini requirement analysis, RBAC with DRF & pytest, JWT + GitHub Actions CI, and 10+ merged EWOC 2026 PRs.',
    heroPrimaryCta: 'projects',
    projectsHeading: {
      kicker: 'Source & Architecture · GitHub',
      title: 'ENGINEERING BUILDS',
      description: 'Deep-dive into ReceiptMind’s 7-agent orchestrator, BriefReady’s FastAPI + Gemini requirement engine, RBAC models, pytest suites, and open-source GitHub repositories.',
    },
  },
  {
    id: 'client',
    name: 'Client',
    blurb: 'Live demos, solutions & outcomes first',
    color: '#ffb547',
    order: ['originals', 'about', 'skills', 'picks', 'moments', 'journey', 'story'],
    projectOrder: ['briefready', 'receiptmind', 'qureflow', 'techneekx'],
    defaultSeasonIndex: 3,
    heroBadge: 'CLIENT VIEW · LIVE DEPLOYED SOLUTIONS',
    heroFocus: 'End-to-end web platforms shipped to production — from AI client brief intelligence (BriefReady) and 98%-accurate receipt automation (ReceiptMind) to real-time healthcare queues.',
    heroPrimaryCta: 'contact',
    projectsHeading: {
      kicker: 'Live Deployments · Real-World Outcomes',
      title: 'DEPLOYED SOLUTIONS',
      description: 'Production-ready web applications solving real operational problems — live on Vercel and Render with AI requirement intelligence, PayPal workflows, and role-based dashboards.',
    },
  },
];

export const sectionMeta: Record<SectionId, { nav: string; card: string; meta: string; palette: Palette }> = {
  about: { nav: 'About', card: 'About Me', meta: 'Summary • Education & Leadership', palette: violet },
  journey: { nav: 'Experience', card: 'Journey & Experience', meta: `${seasons.length} Seasons • EWOC & Leadership`, palette: amber },
  originals: { nav: 'Projects', card: 'Featured Projects', meta: `${projects.length} Full-Stack Builds • 2026`, palette: crimson },
  picks: { nav: 'Highlights', card: 'Top Highlights', meta: 'Top 10 milestones', palette: jade },
  skills: { nav: 'Skills', card: 'Technical Skills', meta: `${skillCategories.length} Categories`, palette: ocean },
  moments: { nav: 'Achievements', card: 'Achievements & Programs', meta: `${achievements.length} Honors • 4 Virtual Labs`, palette: crimson },
  story: { nav: 'Resume', card: 'Resume & Credentials', meta: 'View & download PDF', palette: violet },
};
