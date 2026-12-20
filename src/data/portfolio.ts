export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  category: string;
  featured: boolean;
  summary: string;
  details: string;
  tech: string[];
  image?: string;
  thumbVariant: 'oxblood' | 'slate-minimal';
  thumbEyebrow: string;
  thumbHeadline: string;
  thumbTag: string;
  liveUrl?: string;
  repoUrl?: string;
}

export interface ExperienceItem {
  role: string;
  organization: string;
  period: string;
  highlights: string[];
}

export interface EducationItem {
  degree: string;
  institution: string;
  period: string;
}

export interface SkillCategory {
  label: string;
  items: string;
}

export interface ProcessStep {
  index: string;
  title: string;
  description: string;
  icon: 'search' | 'lightbulb' | 'pen' | 'code' | 'send';
}

export interface StatItem {
  value: string;
  labelLine1: string;
  labelLine2: string;
}

export interface ContactItem {
  id: 'email' | 'github' | 'location';
  label: string;
  value: string;
  href?: string;
  isPlaceholder: boolean;
}

export const portfolioData = {
  meta: {
    topRolePrimary: 'AI Engineer',
    topRoleSecondary: 'Full-Stack Developer',
    availability: 'Open to Opportunities',
    heroWordmark: 'PORTFOLIO',
    greeting: "Hello, I'm",
    firstName: 'Saravanan',
    lastName: 'S.',
    nickname: 'Saro',
    role: 'AI Engineer & Full-Stack Developer',
    rightNote: 'Turning raw ideas into intelligent, quietly beautiful software.',
    bio: "I'm a final-year Computer and Communication Engineering student at Gojan School of Business and Technology. I build AI-powered tools, fine-tune language models, and craft custom web experiences with a focus on clean, minimal design.",
    locationPill: 'India · Available Worldwide',
    resumeUrl: '' as string, // e.g. '/resume.pdf' — drop the file in public/
    /**
     * To add your portrait photo later:
     * 1. Place your photo in `public/images/portrait.jpg`
     * 2. Set `portraitSrc` to `'/images/portrait.webp'`
     */
    portraitSrc: '/images/portrait.webp' as string,
    footerLaptopImage: '/images/footer-laptop.webp',
  },

  stats: [
    { value: '5+', labelLine1: 'Projects', labelLine2: 'Built' },
    { value: '3', labelLine1: 'AI Products', labelLine2: 'Shipped' },
    { value: '1', labelLine1: 'Fine-Tuned', labelLine2: 'LLM Model' },
  ] as StatItem[],

  projects: [
    {
      id: 'mit-bos-ai',
      index: '01',
      title: 'MIT BOS AI',
      category: 'Private RAG Platform & Brand Identity',
      featured: true,
      image: '/images/project-mitbos.webp',
      summary:
        'A private document-intelligence platform: people ask questions about their company’s documents and get answers that cite their sources, limited to what each person is cleared to see.',
      details:
        'Built end-to-end during my AI Engineer internship at Marzelet Info Technology, running entirely on the company’s own servers. Documents (PDF, Word, Excel, PowerPoint, scanned images via OCR) are chunked, embedded with BGE-M3, stored in Qdrant, reranked, and answered by a 4-bit Qwen2.5-7B model. Role- and attribute-based access control, MFA and an audit trail keep every answer within the asker’s clearance. It also includes workflow automation, analytics and an executive dashboard. I designed the MIT BOS Edu AI logo and brand identity as well.',
      tech: [
        'Python',
        'FastAPI',
        'React 19',
        'Vite',
        'Tailwind CSS',
        'Qdrant',
        'Qwen2.5-7B (4-bit)',
        'BGE-M3 + reranker',
        'SQLite + Alembic',
        'JWT + MFA',
        'Playwright',
        'nginx',
      ],
      thumbVariant: 'oxblood',
      thumbEyebrow: 'Marzelet · 2026',
      thumbHeadline: 'MIT BOS AI',
      thumbTag: 'Platform & Identity',
    },
    {
      id: 'devpilot-ai',
      index: '02',
      title: 'DevPilot AI',
      category: 'AI Coding Assistant',
      featured: true,
      image: '/images/project-devpilot.webp',
      summary:
        'An AI-powered coding assistant for code generation, debugging, and contextual guidance.',
      details:
        'Full-stack developer workspace combining prompt-driven code generation, debugging support, and context-aware guidance in a clean interface.',
      tech: [
        'React',
        'TypeScript',
        'Vite',
        'Tailwind CSS',
        'Node.js',
        'Express.js',
        'Supabase',
        'AI API',
      ],
      thumbVariant: 'slate-minimal',
      thumbEyebrow: 'Full-Stack AI',
      thumbHeadline: 'DevPilot AI',
      thumbTag: 'Code & Debug',
    },
    {
      id: 'linux-troubleshooting-assistant',
      index: '03',
      title: 'Linux Troubleshooting Assistant',
      category: 'Fine-Tuned LLM · Phi-2 / LoRA',
      featured: true,
      image: '/images/project-linux.webp',
      summary:
        'An LLM fine-tuned on AskUbuntu data to answer Linux troubleshooting questions.',
      details:
        'Fine-tuned Microsoft Phi-2 using LoRA adapters on curated AskUbuntu Q&A data, accelerated with CUDA to produce direct Linux diagnostic and command answers.',
      tech: ['Microsoft Phi-2', 'LoRA', 'Python', 'CUDA'],
      thumbVariant: 'slate-minimal',
      thumbEyebrow: 'Phi-2 · LoRA',
      thumbHeadline: 'Linux Assistant',
      thumbTag: 'AskUbuntu Dataset',
    },
    {
      id: 'marzelet-corporate-website',
      index: '04',
      title: 'Marzelet Corporate Website',
      category: 'Corporate Web Experience',
      featured: false,
      summary:
        'Corporate website with unique hero sections and a distinct visual language for each service page.',
      details:
        'Built service pages for Marzelet Info Technology with distinct hero compositions and tailored visual hierarchy aligned to the company brand.',
      tech: ['Web Design', 'Frontend', 'Service Pages'],
      thumbVariant: 'oxblood',
      thumbEyebrow: 'Marzelet Info Tech',
      thumbHeadline: 'Corporate Web',
      thumbTag: 'Service Pages',
    },
    {
      id: 'mentor-muse',
      index: '05',
      title: 'Mentor Muse',
      category: 'Mentoring Web Platform',
      featured: false,
      summary: 'A mentoring-focused web platform.',
      details:
        'Focused web platform built around mentoring workflows and structured learner guidance.',
      tech: [],
      thumbVariant: 'slate-minimal',
      thumbEyebrow: 'Web Platform',
      thumbHeadline: 'Mentor Muse',
      thumbTag: 'Mentoring',
    },
  ] as ProjectItem[],

  experience: [
    {
      role: 'AI Engineer Intern',
      organization: 'Marzelet Info Technology Pvt Ltd',
      period: 'Ended Oct 2026',
      highlights: [
        'Built MIT BOS AI from scratch',
        'Designed the MIT BOS Edu AI logo and brand identity',
        'Worked on the company website and service pages',
      ],
    },
  ] as ExperienceItem[],

  education: [
    {
      degree: 'B.E. Computer and Communication Engineering',
      institution: 'Gojan School of Business and Technology',
      period: 'Final Year',
    },
  ] as EducationItem[],

  skillCategories: [
    { label: 'Languages', items: 'Python, C, C++' },
    { label: 'AI / ML', items: 'LLM Development, RAG Pipelines, LoRA Fine-tuning, Phi-2, Qdrant' },
    { label: 'Frontend', items: 'React, TypeScript, Vite, Tailwind CSS' },
    { label: 'Backend & CMS', items: 'FastAPI, Node.js, Express.js, Supabase, WordPress' },
    { label: 'Testing & OS', items: 'Playwright, Linux, WSL, CUDA' },
  ] as SkillCategory[],

  process: [
    {
      index: '01',
      title: 'Discover',
      description: 'Define the problem, constraints, and what actually needs to be built.',
      icon: 'search',
    },
    {
      index: '02',
      title: 'Architect',
      description: 'Map data flows, model selection, and interface structure.',
      icon: 'lightbulb',
    },
    {
      index: '03',
      title: 'Design',
      description: 'Set type, hierarchy, and layout with zero unnecessary chrome.',
      icon: 'pen',
    },
    {
      index: '04',
      title: 'Build',
      description: 'Implement the full-stack app and fine-tune models cleanly.',
      icon: 'code',
    },
    {
      index: '05',
      title: 'Verify & Ship',
      description: 'Test critical paths with Playwright, tune speed, and deploy.',
      icon: 'send',
    },
  ] as ProcessStep[],

  quote: {
    text: 'Good engineering hides its complexity behind a quiet interface.',
    signature: 'Saro',
    footerTagline: 'Available for engineering roles & collaborations.',
  },

  footer: {
    headlineLine1: "Let's Work",
    headlineLine2: 'Together',
    copy: 'Currently completing my final year in CCE. Open to AI engineering, full-stack development, and focused project collaborations.',
    ctaText: 'Say Hello',
  },

  contacts: [
    {
      id: 'email',
      label: 'Email',
      value: 'saravanansuresh2736@gmail.com',
      href: 'mailto:saravanansuresh2736@gmail.com',
      isPlaceholder: false,
    },
    {
      id: 'github',
      label: 'GitHub',
      value: 'github.com/saravanan2736',
      href: 'https://github.com/saravanan2736',
      isPlaceholder: false,
    },
    {
      id: 'location',
      label: 'Based In',
      value: 'India · Open to Remote',
      isPlaceholder: false,
    },
  ] as ContactItem[],
};
