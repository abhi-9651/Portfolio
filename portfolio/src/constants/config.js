/**
 * config.js — Project NOVA
 *
 * Site-wide configuration and content data.
 * This is the single place to update personal information.
 *
 * Used by: Hero, About, Contact, Footer, SEO meta, Loader sequence.
 * PRD Reference: PRD.md §8 — Story Narrative, §11 — Section Specifications
 */

import resumePdf from '../assets/resume.pdf';

/* ── SITE IDENTITY ────────────────────────────────────────────── */
/**
 * Core identity information.
 * Consumed by meta tags, Hero heading, About section, and Footer.
 */
export const SITE_CONFIG = {
  // Personal
  name:        'Abhijeet Kushwaha',
  role:        'Frontend Developer',
  roles:       ['Frontend Developer', 'CSE Student', 'Problem Solver'], /* Rotating subtitle */
  tagline:     'Building Digital Experiences',

  // SEO
  siteTitle:   'Abhijeet Kushwaha — Frontend Developer',
  description: 'Cinematic portfolio of Abhijeet Kushwaha — Frontend Developer and B.Tech CSE student at MMMUT, building modern digital experiences with React, GSAP, and creative engineering.',

  // Education
  college:     'MMMUT',                                  /* Madan Mohan Malaviya University of Technology */
  collegeFull: 'Madan Mohan Malaviya University of Technology, Gorakhpur',
  degree:      'B.Tech, Computer Science and Engineering',
  cgpa:        '8.55',
  graduationYear: '2028',

  // Contact
  email:       'abhijeetkushwaha8318@gmail.com',
  collegeEmail:'2024021301@mmmut.ac.in',
  github:      'https://github.com/abhi-9651',
  linkedin:    'https://www.linkedin.com/in/abhi831866',
  leetcode:    'https://leetcode.com/u/Abhi9651/',
  codechef:    'https://www.codechef.com/users/abhi9651',
  resume:      resumePdf,

  // Copyright
  copyrightYear: '2026',
  builtWith:     'React, GSAP & Tailwind CSS',
};


/* ── LOADER / HERO SEQUENCE ───────────────────────────────────── */
/**
 * DS §21 / PRD §9 — AI initialization sequence text.
 * Chapter One: System Initialization.
 *
 * @property {string} text  - Text displayed during initialization
 * @property {number} delay - Seconds from sequence start
 * @property {string} [className] - Optional additional styling class
 */
export const LOADER_SEQUENCE = [
  {
    id:        'init',
    text:      'SYSTEM INITIALIZING...',
    delay:     0.2,
  },
  {
    id:        'neural',
    text:      'Loading Neural Interface...',
    delay:     0.6,
  },
  {
    id:        'scan',
    text:      'Scanning Identity...',
    delay:     1.0,
  },
  {
    id:        'connect',
    text:      'Connecting NOVA...',
    delay:     1.4,
  },
  {
    id:        'granted',
    text:      'ACCESS GRANTED',
    delay:     2.0,
    highlight: true,
  },
  {
    id:        'welcome',
    text:      'Welcome Commander.',
    delay:     2.4,
  }
];

/**
 * Total duration of the loader sequence before Hero is revealed (seconds).
 */
export const LOADER_DURATION = 3.0;


/* ── HERO ANIMATION TIMELINE ──────────────────────────────────── */
/**
 * PRD §11 — Hero Animation Timeline.
 * Defines when each element appears (in seconds from sequence start).
 */
export const HERO_TIMELINE = {
  videoStart:   0,
  initializing: 0.5,
  connecting:   2.0,
  accessGranted:3.5,
  nameReveal:   4.5,
  subtitleReveal:5.2,
  ctaReveal:    6.0,
  idleAnimation:6.5,
};


/* ── ABOUT SECTION DATA ───────────────────────────────────────── */
/**
 * PRD §11 — About Section.
 * Quick facts displayed in glass cards.
 */
export const ABOUT_QUICK_FACTS = [
  {
    id:    'degree',
    label: 'Degree',
    value: 'B.Tech CSE',
    icon:  'graduation',
  },
  {
    id:    'college',
    label: 'University',
    value: 'MMMUT',
    icon:  'university',
  },
  {
    id:    'graduation',
    label: 'Graduation',
    value: '2028',
    icon:  'calendar',
  },
  {
    id:    'location',
    label: 'Location',
    value: 'Gorakhpur, India',
    icon:  'map-pin',
  },
  {
    id:    'interests',
    label: 'Interests',
    value: 'DSA, MERN, AI/ML',
    icon:  'star',
  },
  {
    id:    'learning',
    label: 'CGPA',
    value: '8.55 (till 4th Sem)',
    icon:  'book',
  },
];


/* ── PROJECT DATA ─────────────────────────────────────────────── */
/**
 * PRD §11 — Projects Section (Mission Archive).
 * Data-driven: adding a new project requires editing only this file.
 *
 * @property {string}   id          - Unique project identifier
 * @property {string}   title       - Project name
 * @property {string}   description - Short overview (2-3 sentences)
 * @property {string[]} tech        - Technology stack tags
 * @property {string}   github      - GitHub repository URL
 * @property {string}   [live]      - Live demo URL (optional)
 * @property {string}   status      - 'featured' | 'completed' | 'in-progress'
 * @property {string}   [image]     - Project screenshot path (from /public)
 */
export const PROJECTS = [
  {
    id:          'setu-ai',
    title:       'Setu-AI',
    description: 'Logistics intelligence platform for North East India (MMMUT Internal SIH 2026) featuring road-network and fleet management with segment risk scoring. Contributed to frontend UI, backend API integration, and resource management.',
    tech:        ['Next.js', 'React', 'Node.js', 'Express', 'PostgreSQL (PostGIS)', 'Redis', 'FastAPI'],
    github:      null,
    live:        'https://setu-ai-frontend.vercel.app/',
    status:      'FEATURED',
    period:      'SIH 2026',
    image:       null,
  },
  {
    id:          'hirehub',
    title:       'HireHub',
    description: 'Job and internship portal where I led a 4-member team to build the frontend. Implemented protected routes and reusable UI for Dashboard, Smart Match, Resume Studio, and Career Copilot.',
    tech:        ['React.js', 'Vite', 'Tailwind CSS', 'React Router', 'Axios'],
    github:      'https://github.com/abhi-9651/HIREHUB',
    live:        'https://hirehub-nova.vercel.app/',
    status:      'FEATURED',
    period:      'June 2026',
    image:       '/images/projects/hirehub.png',
  },
  {
    id:          'edusmaraan',
    title:       'EduSmaraan',
    description: 'Curriculum activity and attendance app by Team AniBot. Ranked 17 of 118 teams in the MMMUT internal hackathon, qualifying for SIH 2025 national level. Handled research, UI finalization, video editing, and presentation.',
    tech:        ['React', 'UI/UX', 'Research', 'Presentation'],
    github:      null,
    live:        'https://edusmaran.vercel.app/',
    status:      'QUALIFIED',
    period:      'SIH 2025',
    image:       null,
  },
];


/* ── ACHIEVEMENTS DATA ────────────────────────────────────────── */
/**
 * PRD §11 — Achievements Section (Mission Records).
 * Displayed as a vertical timeline with a glowing connecting line.
 *
 * @property {string} id       - Unique identifier
 * @property {string} title    - Achievement name
 * @property {string} org      - Organizing body or institution
 * @property {string} year     - Year achieved
 * @property {string} description - Brief detail
 * @property {string} type     - 'hackathon' | 'certification' | 'contest' | 'award' | 'experience'
 * @property {string} [link]   - Optional external profile/reference link
 */
export const ACHIEVEMENTS = [
  {
    id:          'gryork',
    title:       'TechPreneur Industrial Trainee',
    org:         'Gryork Consultants Pvt. Ltd.',
    year:        'June 2026',
    description: 'Completed a 4-week offline industrial training focused on technology, entrepreneurship, and innovation.',
    type:        'experience',
  },
  {
    id:          'leetcode',
    title:       'LeetCode — 312 Problems Solved',
    org:         'Rating 1556 (Max 1589)',
    year:        '2026',
    description: 'Maintained a 184-day streak consistently solving data structures and algorithmic challenges.',
    type:        'contest',
    link:        'https://leetcode.com/u/Abhi9651/',
  },
  {
    id:          'codechef',
    title:       'CodeChef — 2-Star Coder',
    org:         'Rating 1561 (Max 1618)',
    year:        '2026',
    description: 'Solved 455 competitive programming problems across 37 rated contests.',
    type:        'contest',
    link:        'https://www.codechef.com/users/abhi9651',
  },
  {
    id:          'sih-2025',
    title:       'Smart India Hackathon 2025 Qualifier',
    org:         'MMMUT Internal Hackathon · Team AniBot',
    year:        '2025',
    description: 'Ranked 17 of 118 teams with EduSmaraan, qualifying for the SIH 2025 national level.',
    type:        'hackathon',
  },
  {
    id:          'certifications',
    title:       'Certifications & Problem Solving',
    org:         'HackerRank & SAVE (IIT Kanpur)',
    year:        '2025 – 2026',
    description: 'HackerRank 5-star in C++ and JavaScript (Basic) certification; completed DSA by SAVE with IIT Kanpur.',
    type:        'certification',
  },
  {
    id:          'leadership-ngo',
    title:       'Leadership & Community Service',
    org:         'PW, Adi Yuvaan Foundation & IEEE',
    year:        '2024 – Present',
    description: 'Campus Ambassador (PW Channel Partner, MMMUT), Social Intern & Volunteer at Adi Yuvaan Foundation (80 hrs in 15 days), and Team Leader for Robokriti Workshop (TechSrijan 2024).',
    type:        'award',
  },
  {
    id:          'district-rank',
    title:       'District Rank 6 — Intermediate (12th)',
    org:         'UP Board · Gorakhpur District Topper List',
    year:        '2023',
    description: 'Scored 93.8% in Intermediate (Mahatma Gandhi Intermediate College) and 93.8% in High School (CBSE, 2021).',
    type:        'award',
  },
];


/* ── VIDEO SCENES ─────────────────────────────────────────────── */
/**
 * PRD §12 — Video Synchronization.
 * Maps each section to its background video file.
 * Videos are stored in /public/videos/.
 */
export const VIDEO_SCENES = {
  hero:         '/videos/scene-1-arrival.mp4',
  about:        '/videos/scene-2-identity.mp4',
  skills:       '/videos/scene-3-lab.mp4',
  projects:     '/videos/scene-4-archive.mp4',
  contact:      '/videos/scene-5-control.mp4',
};


/* ── SKILLS DATA ──────────────────────────────────────────────── */
/**
 * PRD §11 — Skills Section (Technology Laboratory).
 * Categorized and rendered as a responsive grid.
 *
 * proficiency: 1–5 (used for visual bar, not displayed as a number)
 * level: 'beginner' | 'intermediate' | 'advanced' | 'learning'
 */
export const SKILLS = [
  /* Programming Languages */
  { id: 'cpp',      name: 'C++',          category: 'Languages',    proficiency: 5, level: 'advanced',     description: 'Primary language for DSA and competitive programming (HackerRank 5-star).', projects: 'LeetCode, CodeChef' },
  { id: 'c',        name: 'C',            category: 'Languages',    proficiency: 4, level: 'advanced',     description: 'Procedural programming, pointers, and low-level system fundamentals.', projects: 'Academic Coursework' },
  { id: 'js',       name: 'JavaScript',   category: 'Languages',    proficiency: 4, level: 'advanced',     description: 'Modern ES6+ scripting for interactive web apps (HackerRank certified).', projects: 'Setu-AI, HireHub, EduSmaraan' },
  { id: 'html',     name: 'HTML5',        category: 'Languages',    proficiency: 5, level: 'advanced',     description: 'Semantic markup for accessible and structured web interfaces.', projects: 'All Web Projects' },
  { id: 'css',      name: 'CSS3',         category: 'Languages',    proficiency: 4, level: 'advanced',     description: 'Responsive layouts, animations, and modern UI styling.', projects: 'All Web Projects' },
  { id: 'java',     name: 'Java (Basic)', category: 'Languages',    proficiency: 2, level: 'beginner',     description: 'Object-oriented fundamentals and basic Java programming.', projects: 'Coursework' },

  /* Frontend & Frameworks */
  { id: 'react',    name: 'React.js',     category: 'Frameworks',   proficiency: 4, level: 'advanced',     description: 'Component-driven UI development with hooks and protected routes.', projects: 'Setu-AI, HireHub, EduSmaraan' },
  { id: 'nextjs',   name: 'Next.js',      category: 'Frameworks',   proficiency: 3, level: 'intermediate', description: 'React framework used for production frontend architecture.', projects: 'Setu-AI' },
  { id: 'tailwind', name: 'Tailwind CSS', category: 'Frameworks',   proficiency: 4, level: 'advanced',     description: 'Utility-first CSS framework for clean, rapid UI engineering.', projects: 'HireHub, Project NOVA' },
  { id: 'vite',     name: 'Vite',         category: 'Frameworks',   proficiency: 4, level: 'advanced',     description: 'Fast modern build tooling and dev server for React applications.', projects: 'HireHub, Project NOVA' },
  { id: 'rn',       name: 'React Native', category: 'Frameworks',   proficiency: 2, level: 'learning',     description: 'Basic cross-platform mobile UI development with React.', projects: 'Mobile Learning' },

  /* Backend & APIs */
  { id: 'nodejs',   name: 'Node.js',      category: 'Backend',      proficiency: 3, level: 'intermediate', description: 'JavaScript runtime for backend APIs and service integration.', projects: 'Setu-AI' },
  { id: 'express',  name: 'Express.js',   category: 'Backend',      proficiency: 3, level: 'intermediate', description: 'RESTful backend routing and middleware integration.', projects: 'Setu-AI' },
  { id: 'fastapi',  name: 'FastAPI',      category: 'Backend',      proficiency: 3, level: 'intermediate', description: 'High-performance Python API framework used in team logistics stack.', projects: 'Setu-AI' },

  /* Databases */
  { id: 'mysql',    name: 'MySQL',        category: 'Databases',    proficiency: 4, level: 'intermediate', description: 'Relational schema design, SQL querying, and DBMS concepts.', projects: 'Core Database Skill' },
  { id: 'postgres', name: 'PostgreSQL',   category: 'Databases',    proficiency: 3, level: 'intermediate', description: 'Relational database with PostGIS spatial support for road networks.', projects: 'Setu-AI' },
  { id: 'redis',    name: 'Redis',        category: 'Databases',    proficiency: 3, level: 'intermediate', description: 'In-memory caching and fast data access layer.', projects: 'Setu-AI' },

  /* Developer Tools */
  { id: 'git',      name: 'Git',          category: 'Tools',        proficiency: 4, level: 'advanced',     description: 'Version control and collaborative branching workflows.', projects: 'All Projects' },
  { id: 'github',   name: 'GitHub',       category: 'Tools',        proficiency: 4, level: 'advanced',     description: 'Code hosting, pull requests, and team project management.', projects: 'All Projects' },
  { id: 'vscode',   name: 'VS Code',      category: 'Tools',        proficiency: 5, level: 'advanced',     description: 'Primary editor configured for fast full-stack development.', projects: 'All Projects' },

  /* Core CS & AI/ML */
  { id: 'dsa',      name: 'DSA & CP',     category: 'Core CS & AI', proficiency: 4, level: 'advanced',     description: '760+ problems solved across LeetCode & CodeChef; SAVE (IIT Kanpur).', projects: 'LeetCode, CodeChef' },
  { id: 'cs-core',  name: 'OS, CN, DBMS', category: 'Core CS & AI', proficiency: 4, level: 'intermediate', description: 'Coursework: OOP, COA, Operating Systems, Computer Networks, Compiler Design.', projects: 'B.Tech CSE' },
  { id: 'aiml',     name: 'ML & DL',      category: 'Core CS & AI', proficiency: 2, level: 'learning',     description: 'Coursework and area of interest in Machine Learning & Deep Learning.', projects: 'Area of Interest' },
];

/**
 * Ordered skill categories for tab/filter display.
 */
export const SKILL_CATEGORIES = [
  'Languages',
  'Frameworks',
  'Backend',
  'Databases',
  'Tools',
  'Core CS & AI',
];
