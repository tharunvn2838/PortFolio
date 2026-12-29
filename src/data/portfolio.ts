export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface SkillGroup {
  index: string;
  category: string;
  filterKey: 'backend' | 'frontend' | 'data' | 'devops';
  subtitle: string;
  items: string[];
}

export interface ProjectMetric {
  value: string;
  label: string;
  detail: string;
}

export interface ProjectItem {
  index: string;
  id: string;
  title: string;
  tagline: string;
  summary: string;
  stack: string[];
  capabilities: string[];
  metrics: ProjectMetric[];
  highlights: string[];
  repoUrl: string;
  repoLabel: string;
  architectureVariant: 'crypto' | 'realtime';
}

export interface EducationItem {
  period: string;
  institution: string;
  shortName?: string;
  degree: string;
  detail: string;
  location: string;
}

export const PROFILE = {
  name: 'THARUN V N',
  monogram: 'TVN',
  rolePrimary: 'JAVA BACKEND DEVELOPER',
  roleSecondary: 'COMPUTER SCIENCE  |  FULL-STACK DEVELOPMENT',
  availability: 'Available for Opportunities',
  location: 'Karnataka, India',
  graduation: '2027',
  cgpa: '8.3',
  college: 'SJC Institute of Technology',
  degree: 'B.E. Computer Science & Engineering',
  phoneDisplay: '+91 97312 02838',
  phoneHref: 'tel:+919731202838',
  email: 'tharunvn.2838@gmail.com',
  githubUrl: 'https://github.com/tharunvn2838/',
  githubHandle: 'github.com/tharunvn2838',
  linkedinUrl: 'https://www.linkedin.com/in/tharun-v-n',
  linkedinHandle: 'linkedin.com/in/tharun-v-n',
  resumePath: '/resume/Tharun_VN_Resume.pdf',
  resumeDownloadName: 'Tharun_VN_Resume.pdf',
  resumePending: false,
  resumeUpdated: '2026',
  certification: {
    title: 'Industry-Ready Java, Spring Boot, React & Gen AI',
    issuer: 'Telusko',
    verifyUrl: 'https://courses.telusko.com/learn/certificate/13623673-252979',
  },
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'HOME', href: '#home', id: 'home' },
  { label: 'ABOUT', href: '#about', id: 'about' },
  { label: 'SKILLS', href: '#skills', id: 'skills' },
  { label: 'PROJECTS', href: '#projects', id: 'projects' },
  { label: 'EDUCATION', href: '#education', id: 'education' },
  { label: 'RESUME', href: '#resume', id: 'resume' },
  { label: 'CONTACT', href: '#contact', id: 'contact' },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    index: '01',
    category: 'Languages',
    filterKey: 'backend',
    subtitle: 'Core Programming',
    items: ['Java', 'Python', 'JavaScript', 'SQL', 'C'],
  },
  {
    index: '02',
    category: 'Backend & APIs',
    filterKey: 'backend',
    subtitle: 'Architecture & Auth',
    items: ['Spring Boot', 'Spring Security', 'REST APIs', 'JWT'],
  },
  {
    index: '03',
    category: 'Frontend',
    filterKey: 'frontend',
    subtitle: 'Interface Engineering',
    items: ['React', 'TypeScript', 'HTML', 'CSS'],
  },
  {
    index: '04',
    category: 'Databases',
    filterKey: 'data',
    subtitle: 'Relational Persistence',
    items: ['PostgreSQL', 'Microsoft SQL Server'],
  },
  {
    index: '05',
    category: 'Testing & QA',
    filterKey: 'data',
    subtitle: 'Automated Verification',
    items: ['JUnit', 'Selenium', 'Postman'],
  },
  {
    index: '06',
    category: 'DevOps & Systems',
    filterKey: 'devops',
    subtitle: 'Build & Environment',
    items: ['Git', 'GitHub', 'Maven', 'Docker', 'Jenkins', 'Linux'],
  },
];

export const CORE_FOUNDATIONS = [
  'Data Structures & Algorithms',
  'Object-Oriented Programming',
  'DBMS',
  'Operating Systems',
  'Computer Networks',
  'API & Unit Testing',
];

export const PROJECTS: ProjectItem[] = [
  {
    index: '01',
    id: 'secure-share',
    title: 'SECURE SHARE',
    tagline: 'Multi-Layer Secure File Storage & Sharing System',
    summary:
      'A full-stack encrypted storage and sharing platform engineered with five-layer hybrid cryptography and steganographic key management — built to protect confidential assets with revocable, one-time access control.',
    stack: ['Java', 'Spring Boot', 'React', 'TypeScript', 'PostgreSQL'],
    capabilities: [
      'AES-256-GCM',
      'Blowfish',
      'ECC',
      'SHA-256',
      'JWT',
      'MFA',
      'RBAC',
    ],
    metrics: [
      {
        value: '10.2',
        label: 'MB/s Throughput',
        detail: 'Encryption pipeline performance',
      },
      {
        value: '14/14',
        label: 'Crypto Tests',
        detail: 'Automated benchmarks passing',
      },
      {
        value: '5-Layer',
        label: 'Hybrid Cipher',
        detail: 'With steganographic key handling',
      },
    ],
    highlights: [
      'Multi-layered hybrid encryption integrating AES-256-GCM, Blowfish, ECC, and SHA-256 integrity checks.',
      'Defense-in-depth access control combining JWT authentication, MFA verification, and granular RBAC.',
      'Supports secure, revocable, and one-time file sharing backed by automated cryptographic test benchmarks.',
    ],
    repoUrl: 'https://github.com/tharunvn2838/SecureShare',
    repoLabel: 'tharunvn2838/SecureShare',
    architectureVariant: 'crypto',
  },
  {
    index: '02',
    id: 'team-flow',
    title: 'TEAM FLOW',
    tagline: 'Real-Time Team Collaboration & Project Management System',
    summary:
      'A production-minded collaboration workspace unifying real-time WebSocket notifications, structured task assignment, and hardened multi-factor identity flows inside a low-latency Spring Boot architecture.',
    stack: ['Java', 'Spring Boot', 'React', 'TypeScript', 'PostgreSQL', 'WebSockets'],
    capabilities: [
      'Workspace Management',
      'Task Assignment',
      'WebSocket Notifications',
      'JWT',
      'Email OTP',
      'RBAC',
      'Refresh Token Rotation',
    ],
    metrics: [
      {
        value: '+130.5%',
        label: 'API Throughput',
        detail: 'Improved under load testing',
      },
      {
        value: '−93.8%',
        label: 'API Latency',
        detail: 'Reduced workspace response time',
      },
      {
        value: '153/153',
        label: 'Tests Passing',
        detail: '100% backend & frontend pass rate',
      },
    ],
    highlights: [
      'Real-time collaborative workspaces featuring live WebSocket event delivery and task assignment workflows.',
      'Hardened session architecture using JWT, email OTP verification, RBAC, and refresh token rotation.',
      'Engineered with multi-provider email integration and verified by 153 automated backend and frontend tests.',
    ],
    repoUrl: 'https://github.com/tharunvn2838/teamflow',
    repoLabel: 'tharunvn2838/teamflow',
    architectureVariant: 'realtime',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    period: '2023 — 2027',
    institution: 'SJC Institute of Technology',
    shortName: 'SJCIT',
    degree: 'B.E. Computer Science & Engineering',
    detail: 'CGPA 8.3',
    location: 'Chikkaballapura, Karnataka',
  },
  {
    period: '2020 — 2022',
    institution: 'Shree Vani Pre University College',
    degree: 'Pre-University — PCMB',
    detail: 'Physics · Chemistry · Mathematics · Biology',
    location: 'Doddaballapura, Karnataka',
  },
  {
    period: '2017 — 2020',
    institution: 'Nalanda High School',
    degree: 'Secondary Education',
    detail: 'Foundation in Science & Mathematics',
    location: 'Doddaballapura, Karnataka',
  },
];

export const PILLARS = [
  {
    numeral: 'I',
    title: 'Resilient Architecture',
    text: 'Every API contract, data schema, and auth lifecycle is structured for reliability and clarity from day one.',
  },
  {
    numeral: 'II',
    title: 'Measured Performance',
    text: 'Engineering decisions validated through load testing, cryptographic benchmarks, and automated verification.',
  },
  {
    numeral: 'III',
    title: 'Full-Stack Precision',
    text: 'From scalable Spring Boot services and PostgreSQL databases to responsive, refined TypeScript interfaces.',
  },
];

export const ENGINEERING_WORKFLOW = [
  {
    step: '01',
    title: 'Architect',
    desc: 'Model domains, API contracts, relational schemas, and access boundaries before writing code.',
  },
  {
    step: '02',
    title: 'Engineer',
    desc: 'Build clean Java Spring Boot services paired with maintainable React and TypeScript interfaces.',
  },
  {
    step: '03',
    title: 'Benchmark',
    desc: 'Profile latency, throughput, and pipeline bottlenecks under realistic load conditions.',
  },
  {
    step: '04',
    title: 'Verify',
    desc: 'Lock behavior in with automated JUnit, Selenium, and API integration test suites.',
  },
];
