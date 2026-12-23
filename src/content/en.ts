import type { SiteContent } from './types'

export const en: SiteContent = {
  meta: {
    description:
      'Sérgio Almeida, software engineer in Porto. Backend and AI. Informatics and Computing Engineering student at FEUP.',
    ogDescription:
      'Software engineer in Porto. Backend and AI. FEUP student.',
  },

  ui: {
    skipToContent: 'Skip to content',
    open: 'Open',
    close: 'Close',
    backToTop: 'Back to top',
    menu: 'Menu',
    language: 'Language',
  },

  nav: {
    links: [
      { label: 'Work experience', href: '#work' },
      { label: 'Open source', href: '#open-source' },
      { label: 'Projects and competitions', href: '#projects' },
      { label: 'Skills', href: '#skills' },
      { label: 'Education', href: '#education' },
      { label: 'Contact', href: '#contact' },
    ],
    contact: 'Contact',
    cv: 'CV',
  },

  hero: {
    eyebrow: 'Software engineer · Porto',
    lede: 'I study Informatics Engineering at FEUP and work mostly on backend and AI.',
    primaryCta: 'See my work',
    cvCta: 'Download CV',
    contactCta: 'Contact',
  },

  now: {
    title: 'This week',
    window: 'last 7 days on GitHub',
    commits: 'commits',
    pullRequests: 'pull requests',
    issues: 'issues',
    reposLabel: 'Mostly in',
    status: 'Final year of my BSc · open to new opportunities',
    updated: 'Updated',
    unavailable: 'Activity not available at build time.',
  },

  internships: {
    title: 'Work experience',
    roles: [
      {
        org: 'WEBA',
        role: 'Software Engineer, summer internship',
        when: 'Jul 2026 – Sep 2026',
        summary:
          'App that reads invoices through QR codes and OCR, replacing manual data entry. I was the only developer, through to production.',
        stack: ['Angular', '.NET', 'C#', 'Docker', 'CI/CD', 'OCR'],
        detail: [
          'Angular frontend and .NET backend',
          'Data extraction from documents with different formats and layouts',
          'Docker, CI/CD and deployment',
          'Handles more than 10,000 invoices a year',
        ],
      },
      {
        org: 'ARMIS Group',
        role: 'AI Engineer, curricular internship',
        when: 'Feb 2026 – Jul 2026',
        summary:
          'Ticketing analysis and stadium occupancy forecasts for the Portuguese Football Federation and Liga Portugal. In a team of ten, I owned the API and the models.',
        stack: ['Python', 'C#', 'ASP.NET Core', 'Azure SQL', 'ML'],
        detail: [
          'Predictive models in Python, built on past ticket sales',
          'REST API in ASP.NET Core, backed by Azure SQL, that exposes the analysis to the product',
        ],
      },
    ],
  },

  contributions: {
    title: 'Open source',
    listLabel: 'Last contributions merged',
    merged: 'merged',
    more: 'More on GitHub',
    moreHref: 'https://github.com/SergioAlmeida29',
  },

  projects: {
    title: 'Projects and competitions',
    items: [
      {
        name: 'Voice assistant for blind users',
        kind: 'AI Critical Challenge, 2nd place',
        when: '2025',
        summary:
          'Assistant that listens, interprets the request and answers out loud, in real time. Built in under a week.',
        stack: ['Speech-to-text', 'LLMs', 'RAG', 'text-to-speech', 'Web Audio API'],
        detail: [
          'Team of two, against teams of five: I built the system, my teammate wrote the documentation',
          'Audio visualiser in Canvas, with no libraries',
          '€500 prize, in a challenge run by Critical Software and AEFEUP',
          'The challenge code is private; the frontend is public',
        ],
        links: [
          { label: 'Frontend demo', href: 'https://sergioalmeida29.github.io/Critical-FrontEnd/' },
          { label: 'Frontend code', href: 'https://github.com/SergioAlmeida29/Critical-FrontEnd' },
        ],
      },
      {
        name: 'sergioalmeida.dev',
        kind: 'Personal project, this site',
        when: '2026',
        summary:
          'This site runs on an old laptop at my house, with no cloud costs.',
        stack: ['React', 'TypeScript', 'Tailwind', 'Nginx', 'Cloudflare Tunnel', 'GitHub Actions'],
        detail: [
          'Cloudflare Tunnel in front of Nginx, with no exposed ports',
          'Separate staging and production, with atomic deploys from GitHub Actions',
          'Keyboard navigation and reduced motion support',
        ],
        links: [
          { label: 'Code', href: 'https://github.com/SergioAlmeida29/portfolio' },
        ],
      },
      {
        name: 'FiveM roleplay server',
        kind: 'Co-founder and developer',
        when: '2019 – 2023',
        summary:
          'Game server with custom systems, hundreds of accounts and more than 100 concurrent players.',
        stack: ['Lua', 'PHP', 'MySQL', 'Blender'],
        detail: [
          'Database and server scripts, with caching to cope with simultaneous writes',
          'Adapted and optimised 3D assets',
          'Managed the team, moderation and player support',
        ],
      },
      {
        name: 'iaedu',
        kind: 'Personal project',
        when: '2026',
        summary:
          'My faculty gives students an AI endpoint that only takes and returns text. This router adds tools, files and context management.',
        stack: ['Next.js', 'TypeScript', 'Prisma', 'Supabase', 'Vercel'],
        detail: [
          'Tool calling good enough to plug in a coding agent',
          'Images, PDFs and audio converted to text',
          'RAG over documents and web pages, with SSRF protection',
          'Effort levels that split a question into several passes',
          'Used daily during exam season, by me and a few friends',
        ],
        links: [
          { label: 'Demo', href: 'https://iafeup.vercel.app' },
          { label: 'Code', href: 'https://github.com/SergioAlmeida29/ai_interface' },
        ],
      },
      {
        name: 'FEUP Engineering Days',
        kind: 'Competition, 1st place',
        when: '2026',
        summary:
          'First place among more than 200 participants, in a series of engineering challenges.',
        stack: [],
        detail: [
          'Individual competition, with hands-on and problem-solving challenges',
          'Judged by panels from several companies',
        ],
      },
      {
        name: 'EBEC',
        kind: 'European competition',
        when: '2026',
        summary:
          'Robot that picks objects off a track, built by a team in 24 hours.',
        stack: ['Arduino', 'ultrasonic sensors', 'electronics', 'woodwork'],
        detail: [
          'Wooden frame, circuit and firmware made from scratch',
          'Parts bought with a fixed budget of points',
          'Pick-up driven by distance sensors',
        ],
      },
    ],
  },

  skills: {
    title: 'Skills',
    groups: [
      {
        label: 'Backend',
        items: ['Python', 'C#', 'ASP.NET Core', 'FastAPI', 'REST APIs', 'microservices', 'SQL', 'PostgreSQL', 'Azure SQL', 'Prisma'],
      },
      {
        label: 'Frontend',
        items: ['TypeScript', 'Angular', 'React', 'Next.js', 'Tailwind'],
      },
      {
        label: 'AI and data',
        items: ['LLMs', 'RAG', 'predictive models', 'computer vision', 'YOLO', 'OCR', 'Pandas'],
      },
      {
        label: 'Infrastructure',
        items: ['Docker', 'CI/CD', 'GitHub Actions', 'Nginx', 'Cloudflare'],
      },
    ],
  },

  education: {
    title: 'Education',
    rows: [
      {
        when: '2023 – 2027 (expected)',
        role: 'BSc in Informatics and Computing Engineering',
        org: 'FEUP',
        note: 'Programming, data structures, software engineering, databases and image processing.',
      },
      {
        when: '2023 – Present',
        role: 'Member',
        org: 'Tuna de Engenharia da U.Porto',
        note: 'Lead organiser of the XI Encontro Solidário de Tunas, with over a thousand people involved: budget, logistics and sponsors.',
      },
      {
        when: '2024 – Present',
        role: 'Technical support for events',
        org: 'FEUP',
        note: 'Setting up and running sound, video and lighting at live events.',
      },
    ],
    languagesLabel: 'Languages',
    languages: [
      'Portuguese — native',
      'English — C1, professional working proficiency',
    ],
  },

  notFound: {
    code: 'Error 404',
    title: 'Page not found',
    back: 'Back to home',
  },

  contact: {
    heading: "Let's talk.",
    email: 'sergioalmeida29.05@gmail.com',
    cv: 'Download CV',
    location: 'Porto, Portugal',
  },
}
