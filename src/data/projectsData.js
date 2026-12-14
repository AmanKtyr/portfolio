import lovenestImg from '../assets/lovenest_project.jpg';
import mafrooshImg from '../assets/mafroosh_storepilot_mockup.jpg';
import captionBrainImg from '../assets/captionbrainaiproject.jpeg';
import gurukulSetuImg from '../assets/gurukulsetuproject.png';
import bhattSquareImg from '../assets/bhattsquareproject.png';
import sipherWebTechImg from '../assets/sipherwebtechproject.png';
import sipherWebAcademyImg from '../assets/sipherwebacademyproject.png';
import attendStackImg from '../assets/attendstack.png';
import tailorImg from '../assets/tailor_project.jpg';

export const projectsData = [
  {
    id: 11,
    slug: 'tailor-ai-coding-agent',
    title: 'Tailor - AI Coding Agent & SDD Framework',
    category: 'Full Stack',
    previewImage: tailorImg,
    description: 'Open-source Spec-Driven Development (SDD) framework and MCP server with AST code reuse and progressive project memory (.ai/).',
    fullDescription: 'Tailor is an open-source AI engineering framework built to eliminate code bloat and excessive LLM token consumption. It unifies Spec-Driven Development (SDD), progressive project memory (.ai/), a 7-step pragmatism decision ladder, and deterministic AST semantic code reuse. Published on NPM and the Glama MCP registry, Tailor ships 17 production engineering skills and a native Model Context Protocol (MCP) server for Claude Code, Cursor, Windsurf, Roo Code, Antigravity, and Zed.',
    features: [
      'Spec-Driven Development (SDD): Converts product requirements into structured spec.md, plan.md, and tasks.md governed by .ai/CONSTITUTION.md',
      '7-Step Pragmatism Ladder: Enforces YAGNI, codebase reuse, standard library, and native APIs before writing custom code',
      'Progressive Project Memory (.ai/): Cuts LLM context token overhead by up to 80% with automated drift detection',
      'AST Semantic Code Reuse: Indexes workspace components, hooks, and utilities deterministically before generating new code',
      'Native Model Context Protocol (MCP) Server: Integrates directly with Claude Desktop, Cursor, Zed, Windsurf, and Antigravity',
      '17 Production Engineering Skills: Covers frontend, backend, security, testing, architecture, SEO, and dependency governance',
      'Strict Code Quality Guardrails: Prevents unsolicited CSS sprawl, duplicate helpers, and unverified claims',
      'Published on NPM & Glama: Installs via npx @amanktyr/tailor or npx skills add AmanKtyr/Tailor'
    ],
    technologies: ['TypeScript', 'Node.js', 'Model Context Protocol (MCP)', 'AST Parsing', 'Multi-Agent Systems', 'LLM Orchestration', 'CLI Tooling'],
    date: '2026',
    client: 'Open Source / Aman Katiyar',
    github: 'https://github.com/AmanKtyr/Tailor',
    demo: 'https://www.npmjs.com/package/@amanktyr/tailor',
    npm: 'https://www.npmjs.com/package/@amanktyr/tailor',
    mcp: 'https://glama.ai/mcp/servers/AmanKtyr/Tailor',
  },
  {
    id: 1,
    slug: 'fitstack-gym-management-saas',
    title: 'FitStack - Gym Management SaaS',
    category: 'Full Stack',
    previewImage: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop',
    description: 'Multi-tenant Gym Management SaaS built with Python and Django, featuring automated WhatsApp billing reminders and financial analytics.',
    fullDescription: 'FitStack is a production Gym Management SaaS built with Python, Django, and PostgreSQL to streamline daily operations for fitness centers. It centralizes lead enquiries, member subscriptions, trainer schedules, attendance logs, and automated invoicing, backed by a WhatsApp Cloud API integration for instant payment reminders and member notifications.',
    features: [
      'Real-time revenue, active member, and renewal dashboard',
      'Lead and enquiry pipeline management',
      'Member, trainer, and subscription plan management',
      'Daily attendance tracking and check-in logs',
      'Automated billing, invoicing, and renewal alerts',
      'Expense and inventory tracking',
      'Role-based access control (Admin, Staff, Trainer)',
      'Automated WhatsApp notifications for receipts and expiry reminders'
    ],
    technologies: ['Python', 'Django', 'PostgreSQL', 'HTML5', 'CSS3', 'JavaScript', 'WhatsApp API'],
    date: '2024',
    client: 'SaaS Product',
    github: '#',
    demo: 'http://fitstack.nextgenapplication.com/',
  },
  {
    id: 2,
    slug: 'lovenest-ai-couple-sanctuary',
    title: 'LoveNest - Private Couple App & AI Assistant',
    category: 'Full Stack',
    previewImage: lovenestImg,
    description: 'Privacy-first relationship platform with end-to-end encrypted chat, shared timelines, and a custom GPT-powered relationship assistant.',
    fullDescription: 'LoveNest is a privacy-focused web application built with Next.js, React, Node.js, and WebSockets for couples who want a dedicated, encrypted space away from public social networks. It combines end-to-end encrypted messaging, shared financial and task tracking, a private photo timeline, and a custom GPT assistant for date planning and daily prompts.',
    features: [
      'Custom GPT AI Assistant for personalized date ideas and relationship prompts',
      'End-to-End Encrypted (E2EE) private messaging room',
      'Memory Crypt: Chronological timeline gallery for shared photos and milestones',
      'SyncTasks: Shared to-do lists and savings goal tracking',
      'MoodSense: Private mood check-ins and relationship journal',
      'Daily Q&A prompts for ongoing engagement'
    ],
    technologies: ['Next.js', 'React', 'Tailwind CSS', 'Node.js', 'GPT-API', 'WebSockets'],
    date: '2026',
    client: 'Helyonex Proprietary',
    github: 'https://github.com',
    demo: 'https://lovenest.helyonex.com/'
  },
  {
    id: 10,
    slug: 'simplyjob-recruitment-portal',
    title: 'SimplyJob - Recruitment & Job Portal',
    category: 'Full Stack',
    previewImage: 'https://images.unsplash.com/photo-1521737604893-d14cc237f11d?q=80&w=1484&auto=format&fit=crop',
    description: 'Full-stack job portal connecting candidates and employers with Boolean search filtering, resume uploads, and a Django REST API backend.',
    fullDescription: 'SimplyJob is a full-stack recruitment platform built to simplify candidate discovery and hiring workflows. Powered by Django REST Framework and PostgreSQL on the backend with a responsive React and Tailwind CSS frontend, it supports multi-criteria job search, employer applicant tracking, resume management, and role-based authentication.',
    features: [
      'Advanced job search with multi-facet and keyword filtering',
      'Role-based authentication for candidates and recruiters',
      'Employer dashboard for posting jobs and reviewing applicants',
      'Candidate profile builder with resume upload and parsing',
      'Scalable, paginated Django REST Framework API architecture'
    ],
    technologies: ['Django REST Framework', 'Python', 'PostgreSQL', 'React', 'Tailwind CSS'],
    date: '2026',
    client: 'SimplyJob',
    github: '#',
    demo: 'https://simplyjob.in/'
  },
  {
    id: 4,
    slug: 'caption-brain-multimodal-ai',
    title: 'Caption Brain AI - Multimodal Vision Platform',
    category: 'Full Stack',
    previewImage: captionBrainImg,
    description: 'Multimodal Vision AI web app that analyzes images to generate platform-specific social media captions, hashtags, and SEO ALT text.',
    fullDescription: 'Caption Brain AI is a multimodal Vision AI application built with Next.js and Node.js that automates social media copywriting. By inspecting uploaded images for context, objects, and mood, it produces tailored captions, targeted hashtags, and accessible SEO ALT text across 25+ platforms with configurable brand voice presets.',
    features: [
      'Multimodal Vision AI pipeline for contextual image understanding',
      'Tailored output formats for 25+ platforms (Instagram, LinkedIn, X, Pinterest)',
      'Automated hashtag research and accessible SEO ALT text generation',
      'Configurable brand voice and tone presets (Professional, Casual, Bold)',
      'Fast server-side processing with Next.js and Vercel deployment',
      'Industry templates for E-commerce, Real Estate, and SaaS marketing'
    ],
    technologies: ['Next.js', 'React', 'Tailwind CSS', 'Vision AI', 'Node.js', 'Vercel'],
    date: '2026',
    client: 'Helyonex AI Solutions',
    github: 'https://github.com',
    demo: 'https://captionbrainai.helyonex.com/'
  },
  {
    id: 5,
    slug: 'gurukulsetu-school-management',
    title: 'GurukulSetu - School Management ERP',
    category: 'Full Stack',
    previewImage: gurukulSetuImg,
    description: 'Full-stack School Management ERP built with Python and Django for fee billing, exam results, attendance, and parent-teacher communication.',
    fullDescription: 'GurukulSetu is a comprehensive School Management System built with Python, Django, and PostgreSQL. It gives administrators, teachers, students, and parents dedicated portals to manage admissions, fee structures, examination schedules, report cards, daily attendance, and library inventory from a single reliable codebase.',
    features: [
      'Student, faculty, and class section management',
      'Automated fee invoicing, installment tracking, and receipts',
      'Exam scheduling, marks entry, and report card generation',
      'Daily student and staff attendance tracking',
      'Library catalog and institutional inventory module',
      'Parent-teacher notices and communication portal'
    ],
    technologies: ['Python', 'Django', 'PostgreSQL', 'Bootstrap', 'JavaScript', 'AJAX'],
    date: '2025',
    client: 'Educational Institutions',
    github: 'https://github.com',
    demo: '#'
  },
  {
    id: 6,
    slug: 'bhatt-square-it-solutions',
    title: 'Bhatt Square - Corporate IT Platform',
    category: 'Web',
    previewImage: bhattSquareImg,
    description: 'Corporate website for Bhatt Square Private Limited built with Next.js, TypeScript, and Tailwind CSS for high SEO performance.',
    fullDescription: 'Built the official corporate web platform for Bhatt Square Private Limited using Next.js, TypeScript, Tailwind CSS, and Framer Motion. Engineered with server-side rendering (SSR) and incremental static regeneration (ISR), the site showcases enterprise software services, case studies, and a lead-capture inquiry flow optimized for Core Web Vitals and search rankings.',
    features: [
      'Next.js architecture with SSR and ISR for fast page loads',
      'Dynamic services and project showcase modules',
      'Smooth UI transitions with Framer Motion',
      'Technical SEO metadata, structured schema, and clean semantic HTML',
      'Lead generation and client consultation form',
      'Fully responsive across mobile, tablet, and desktop viewports'
    ],
    technologies: ['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Node.js', 'Vercel'],
    date: '2024',
    client: 'Bhatt Square Pvt. Ltd.',
    github: '#',
    demo: 'https://www.bhattsquare.com/'
  },
  {
    id: 7,
    slug: 'sipher-web-tech-platform',
    title: 'Sipher Web Tech - IT Services Website',
    category: 'Web',
    previewImage: sipherWebTechImg,
    description: 'Corporate web application for Sipher Web Pvt. Ltd. built with React.js, highlighting custom software, mobile apps, and digital services.',
    fullDescription: 'Developed the corporate web platform for Sipher Web Pvt. Ltd. using React.js, Bootstrap, and Framer Motion. The site presents the company’s full-stack web, mobile, and digital marketing offerings with clean modular components, cross-browser compatibility, and fast static hosting.',
    features: [
      'Modular React.js component architecture',
      'Detailed service catalog for web, mobile, and custom software',
      'Clean UI aligned with ISO-certified quality standards',
      'Conversion-oriented landing sections and inquiry flows',
      'Cross-browser and mobile responsive layout',
      'Portfolio showcase and consultation booking'
    ],
    technologies: ['React.js', 'JavaScript', 'Bootstrap', 'Framer Motion', 'ISO Standards', 'Netlify'],
    date: '2024',
    client: 'Sipher Web Pvt. Ltd.',
    github: '#',
    demo: 'https://sipherwebtech.com/'
  },
  {
    id: 8,
    slug: 'sipher-web-academy-crm',
    title: 'Sipher Web Academy - Education ERP & CRM',
    category: 'Full Stack',
    previewImage: sipherWebAcademyImg,
    description: 'Integrated ERP and CRM platform built with Python and Django to manage student leads, batch schedules, fees, and analytics.',
    fullDescription: 'Sipher Web Academy is a data-driven educational ERP and CRM platform engineered with Python, Django, and PostgreSQL. It tracks the complete student lifecycle from initial enquiry and counseling through batch enrollment, fee collection, attendance, and faculty performance reporting.',
    features: [
      'End-to-end student lifecycle tracking (Lead CRM to Enrollment)',
      'Automated fee schedules, dues alerts, and financial invoicing',
      'Batch scheduling and daily attendance monitoring',
      'Counselor lead assignment and follow-up pipeline',
      'Faculty and staff role-based administrative controls',
      'Real-time revenue and enrollment analytics dashboard'
    ],
    technologies: ['Python', 'Django', 'PostgreSQL', 'JavaScript', 'CRM Integration', 'ERP Logic'],
    date: '2024',
    client: 'Educational Institutions',
    github: '#',
    demo: 'https://sipherweb.com/'
  },
  {
    id: 9,
    slug: 'attend-stack-saas',
    title: 'Attend Stack - Employee Attendance SaaS',
    category: 'Full Stack',
    previewImage: attendStackImg,
    description: 'Cloud attendance and workforce tracking SaaS built with Next.js and Django REST API for real-time team monitoring.',
    fullDescription: 'Attend Stack is a modern workforce and attendance management SaaS built with Next.js on the frontend and Django REST Framework on the backend. It provides HR teams and managers with real-time check-in feeds, attendance rate charts, leave approval workflows, and task assignment in a responsive interface.',
    features: [
      'Real-time admin dashboard with attendance metrics',
      'Employee attendance rate and punctuality tracking',
      'Live team check-in and activity feed',
      'Daily attendance summary charts',
      'Leave request and approval workflow',
      'Employee task assignment and status tracking',
      'Mobile-friendly responsive interface'
    ],
    technologies: ['Next.js', 'Django', 'Django REST API'],
    date: '2026',
    client: 'SaaS Product',
    github: '#',
    demo: 'https://attendance.nextgenapplication.com/'
  },
  {
    id: 3,
    slug: 'mafroosh-storepilot-ecommerce',
    title: 'Mafroosh & Storepilot - Luxury E-Commerce',
    category: 'Full Stack',
    previewImage: mafrooshImg,
    description: 'Full-stack luxury home decor e-commerce storefront paired with Storepilot, a custom inventory and order management dashboard.',
    fullDescription: 'Mafroosh.in is a luxury rugs and home decor e-commerce platform powered by Storepilot, a custom-built administrative dashboard. Built with Next.js (SSR), React, Tailwind CSS, Node.js, and PostgreSQL, the platform delivers fast SEO-indexed product pages for shoppers alongside real-time inventory, variant pricing, and sales analytics for store operators.',
    features: [
      'High-resolution product catalog and category filtering',
      'Storepilot Admin Dashboard for real-time sales and stock control',
      'Secure customer login with Google OAuth integration',
      'Dynamic SKU, size, and variant pricing management',
      'Next.js Server-Side Rendering (SSR) for product SEO',
      'Responsive Tailwind CSS storefront across all devices'
    ],
    technologies: ['Next.js', 'React', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'Google Auth'],
    date: '2025',
    client: 'Mafroosh Luxury Decor',
    github: 'https://github.com',
    demo: 'https://mafroosh.in/'
  }
];
