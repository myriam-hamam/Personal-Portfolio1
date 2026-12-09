// ============================================================
// src/data/index.ts — Central data file for the portfolio
// Everything here is backed by a repo, a certificate or my CV.
// ============================================================

// ──────────────────────────────────────────────────────────────
// PERSONAL INFO
// ──────────────────────────────────────────────────────────────
export const personalInfo = {
  name: 'Myriam Hamam',
  location: 'Cairo, Egypt',
  email: 'myriamhamam20@gmail.com',

  typingRoles: [
    'Software Engineer',
    'Backend Developer',
    'API & Automation Developer',
    'Full-Stack Developer',
  ],

  summary:
    'Final-year Software Engineering student at MIU (graduating 2027). I build backend systems and APIs in C#/.NET, Java and Python, mobile features in Flutter with Supabase, and AI automations with human review. I care about clear architecture, automated tests and software that keeps working when something fails.',

  photo:  '/images/personal/1781819908438.jpg',
  photo2: '/images/personal/Me-Image2.jpg',

  cvPath: '/documents/Myriam_Youssef_CV.pdf',
  portfolioPdf: '/documents/Myriam_Youssef_Portfolio.pdf',

  github:   'https://github.com/myriam-hamam',
  linkedin: 'https://www.linkedin.com/in/myriam-hamam/',

  stats: {
    projects:       10,
    certifications: 8,
    technologies:   25,
    repositories:   15,
  },
};

// ──────────────────────────────────────────────────────────────
// SKILL CATEGORIES
// tier replaces the old percentages: it says how much I have used it.
// ──────────────────────────────────────────────────────────────
export type Tier = 'Experienced' | 'Working knowledge' | 'Familiar';

export const tierWidth: Record<Tier, number> = {
  Experienced: 90,
  'Working knowledge': 65,
  Familiar: 40,
};

export const skillCategories: { id: string; label: string; color: string; skills: { name: string; tier: Tier }[] }[] = [
  {
    id: 'backend',
    label: 'Backend',
    color: 'from-emerald-500 to-teal-400',
    skills: [
      { name: 'C# / ASP.NET Core',   tier: 'Experienced' },
      { name: 'Entity Framework Core', tier: 'Experienced' },
      { name: 'Java (OOP)',          tier: 'Experienced' },
      { name: 'Python',              tier: 'Experienced' },
      { name: 'PHP',                 tier: 'Experienced' },
      { name: 'REST API design',     tier: 'Experienced' },
      { name: 'JWT auth & roles',    tier: 'Experienced' },
      { name: 'Odoo (Python / XML)', tier: 'Experienced' },
      { name: 'Node.js / Express',   tier: 'Working knowledge' },
      { name: 'Spring Boot',         tier: 'Working knowledge' },
      { name: 'FastAPI',             tier: 'Familiar' },
    ],
  },
  {
    id: 'data',
    label: 'Databases',
    color: 'from-blue-500 to-cyan-400',
    skills: [
      { name: 'PostgreSQL',            tier: 'Experienced' },
      { name: 'MySQL',                 tier: 'Experienced' },
      { name: 'SQL & relational modelling', tier: 'Experienced' },
      { name: 'SQL Server',            tier: 'Working knowledge' },
      { name: 'MongoDB',               tier: 'Working knowledge' },
      { name: 'Supabase (Auth, Storage, Postgres)', tier: 'Working knowledge' },
      { name: 'Row Level Security policies', tier: 'Working knowledge' },
    ],
  },
  {
    id: 'testing',
    label: 'Testing & Quality',
    color: 'from-violet-500 to-purple-400',
    skills: [
      { name: 'JUnit',                 tier: 'Experienced' },
      { name: 'xUnit',                 tier: 'Experienced' },
      { name: 'Integration testing (Testcontainers)', tier: 'Experienced' },
      { name: 'pytest',                tier: 'Experienced' },
      { name: 'Selenium WebDriver',    tier: 'Working knowledge' },
      { name: 'Postman / API testing', tier: 'Working knowledge' },
      { name: 'Test case design',      tier: 'Working knowledge' },
      { name: 'Defect reporting',      tier: 'Working knowledge' },
    ],
  },
  {
    id: 'devops',
    label: 'Cloud & DevOps',
    color: 'from-orange-500 to-amber-400',
    skills: [
      { name: 'Git / GitHub',          tier: 'Experienced' },
      { name: 'GitHub Actions CI',     tier: 'Experienced' },
      { name: 'Docker / Compose',      tier: 'Experienced' },
      { name: 'Linux',                 tier: 'Working knowledge' },
      { name: 'AWS (EC2, S3, VPC, RDS, IAM)', tier: 'Familiar' },
      { name: 'Google Cloud',          tier: 'Familiar' },
    ],
  },
  {
    id: 'ai',
    label: 'AI & Automation',
    color: 'from-pink-500 to-rose-400',
    skills: [
      { name: 'Gemini API',            tier: 'Working knowledge' },
      { name: 'Google Sheets API',     tier: 'Working knowledge' },
      { name: 'OpenCV / MediaPipe',    tier: 'Working knowledge' },
      { name: 'LangGraph',             tier: 'Familiar' },
      { name: 'Multi-agent orchestration', tier: 'Familiar' },
      { name: 'Local LLMs (Ollama)',   tier: 'Familiar' },
      { name: 'MCP',                   tier: 'Familiar' },
    ],
  },
  {
    id: 'frontend',
    label: 'Frontend',
    color: 'from-cyan-500 to-blue-400',
    skills: [
      { name: 'JavaScript',            tier: 'Working knowledge' },
      { name: 'TypeScript',            tier: 'Working knowledge' },
      { name: 'React',                 tier: 'Working knowledge' },
      { name: 'HTML5 / CSS3',          tier: 'Working knowledge' },
      { name: 'Tailwind CSS',          tier: 'Working knowledge' },
    ],
  },
  {
    id: 'mobile',
    label: 'Mobile',
    color: 'from-sky-500 to-indigo-400',
    skills: [
      { name: 'Flutter / Dart',        tier: 'Working knowledge' },
      { name: 'Supabase Auth in Flutter (sign-up, login, reset)', tier: 'Working knowledge' },
      { name: 'Async / await & Futures', tier: 'Working knowledge' },
      { name: 'State with ChangeNotifier', tier: 'Working knowledge' },
      { name: 'Navigation & auth-gated routes', tier: 'Working knowledge' },
      { name: 'Secure session storage', tier: 'Working knowledge' },
      { name: 'Image picking & avatar upload', tier: 'Working knowledge' },
      { name: 'Flutter widget, unit & integration tests', tier: 'Working knowledge' },
      { name: 'Android (Java / XML)',  tier: 'Familiar' },
    ],
  },
  {
    id: 'architecture',
    label: 'Architecture & Reliability',
    color: 'from-fuchsia-500 to-pink-400',
    skills: [
      { name: 'Human-in-the-loop approval gates', tier: 'Working knowledge' },
      { name: 'Fallbacks & validation of AI output', tier: 'Working knowledge' },
      { name: 'Structured logging (Serilog)', tier: 'Working knowledge' },
      { name: 'Multi-agent architecture design', tier: 'Working knowledge' },
      { name: 'Integration planning & service contracts', tier: 'Working knowledge' },
      { name: 'Architecture documentation', tier: 'Working knowledge' },
      { name: 'Sandboxed execution (rootless Docker)', tier: 'Familiar' },
      { name: 'Fault injection & root-cause analysis', tier: 'Familiar' },
    ],
  },
  {
    id: 'networking',
    label: 'Networking',
    color: 'from-orange-500 to-red-400',
    skills: [
      { name: 'Cisco Packet Tracer',   tier: 'Working knowledge' },
      { name: 'VLSM & subnetting',     tier: 'Working knowledge' },
      { name: 'VLANs, trunks & LACP',  tier: 'Working knowledge' },
      { name: 'OSPF / EIGRP',          tier: 'Working knowledge' },
      { name: 'DHCP, NAT/PAT',         tier: 'Working knowledge' },
      { name: 'IPsec site-to-site VPN', tier: 'Familiar' },
    ],
  },
  {
    id: 'data-bi',
    label: 'Data & Tools',
    color: 'from-yellow-500 to-amber-400',
    skills: [
      { name: 'Power BI',              tier: 'Working knowledge' },
      { name: 'Pandas',                tier: 'Working knowledge' },
      { name: 'Jira',                  tier: 'Working knowledge' },
      { name: 'Postman',               tier: 'Working knowledge' },
      { name: 'Figma',                 tier: 'Familiar' },
    ],
  },
  {
    id: 'practice',
    label: 'Engineering Practice',
    color: 'from-teal-500 to-emerald-400',
    skills: [
      { name: 'OOP & SOLID',           tier: 'Experienced' },
      { name: 'Layered / clean architecture', tier: 'Experienced' },
      { name: 'GoF design patterns',   tier: 'Working knowledge' },
      { name: 'UML & system modelling', tier: 'Working knowledge' },
      { name: 'Agile / Scrum',         tier: 'Working knowledge' },
      { name: 'Technical documentation', tier: 'Working knowledge' },
    ],
  },
];

// ──────────────────────────────────────────────────────────────
// SERVICES
// ──────────────────────────────────────────────────────────────
export const services = [
  {
    title: 'Business Workflow Automation',
    desc:  'An automation that replies to new enquiries right away, logs every request in one place and follows up with people who did not book.',
    problem: 'Enquiries arrive by form, email or WhatsApp and get copied into a sheet by hand. Some get missed.',
    example: 'A clinic form that sends an instant confirmation, adds the request to Google Sheets and flags anyone without a booking after 48 hours.',
    icon:  'Zap',
    color: 'from-yellow-500 to-orange-400',
  },
  {
    title: 'AI-Powered Integrations',
    desc:  'AI that classifies and drafts, with checks on every response, a safe fallback when the model fails, and a person approving what goes out.',
    problem: 'You want AI to sort or answer messages without it sending wrong answers to customers.',
    example: 'Support emails tagged as question, complaint or order, details extracted, and a reply draft waiting for review.',
    icon:  'Cpu',
    color: 'from-pink-500 to-rose-400',
  },
  {
    title: 'REST API Development',
    desc:  'Layered APIs with authentication, validation, consistent errors, documentation and automated tests (ASP.NET Core, Spring Boot, Node.js).',
    problem: 'Your app or partner needs a backend that is secure, documented and does not break with every change.',
    example: 'An inventory API with JWT login, roles, Swagger docs and integration tests against real PostgreSQL.',
    icon:  'Server',
    color: 'from-emerald-500 to-teal-400',
  },
  {
    title: 'API Integration Between Tools',
    desc:  'Connections that move data between your CRM, spreadsheets, payment tools and email automatically, with logging.',
    problem: 'Your tools do not talk to each other, so data gets typed twice.',
    example: 'New web-shop orders added to a sheet, the customer emailed, and failed syncs retried and reported.',
    icon:  'Network',
    color: 'from-blue-500 to-cyan-400',
  },
  {
    title: 'Database Design',
    desc:  'Relational schemas with proper keys and constraints, migrations, and the queries your reports actually need.',
    problem: 'Data lives in several spreadsheets, totals do not match, and reports take hours.',
    example: 'Products, suppliers and stock movements modelled so current stock is a query, not a number someone updates.',
    icon:  'Database',
    color: 'from-violet-500 to-purple-400',
  },
  {
    title: 'Fixes & Improvements',
    desc:  'Bug fixes and new features in existing PHP, Python, JavaScript, Java or C# projects, with a test where it makes sense.',
    problem: 'An existing site or app has bugs, slow pages or a feature that never got finished.',
    example: 'Moving raw SQL to prepared statements and adding output escaping to close injection and XSS holes.',
    icon:  'Wrench',
    color: 'from-cyan-500 to-blue-400',
  },
  {
    title: 'Mobile App Features (Flutter)',
    desc:  'Flutter screens backed by Supabase: sign-up and login, profiles, settings and photo upload, with widget and unit tests.',
    problem: 'Your app needs accounts and profiles that work reliably and keep user data private.',
    example: 'Register, login, password reset, edit profile and avatar upload, with session tokens kept in secure storage.',
    icon:  'Smartphone',
    color: 'from-sky-500 to-indigo-400',
  },
  {
    title: 'Automated Testing & QA',
    desc:  'Test plans and automated tests for existing code: unit, integration, API and UI tests, running in CI.',
    problem: 'Every release breaks something, and nobody knows what is covered.',
    example: 'Integration tests against a real database plus Selenium checks for the main user flows, run on every push.',
    icon:  'ShieldCheck',
    color: 'from-fuchsia-500 to-pink-400',
  },
  {
    title: 'Architecture & Technical Docs',
    desc:  'System design before building: components, data flow, integration points, failure handling and clear documentation.',
    problem: 'The idea is clear but nobody has decided how the parts fit together or what happens when one fails.',
    example: 'A component diagram, API contracts between services, approval points for risky actions, and a written plan the team can follow.',
    icon:  'Layers',
    color: 'from-teal-500 to-emerald-400',
  },
];

// ──────────────────────────────────────────────────────────────
// CERTIFICATIONS
// ──────────────────────────────────────────────────────────────
export const certifications = [
  {
    id: 1,
    title:       'AI Fundamentals: Foundations for Understanding AI',
    issuer:      'IBM SkillsBuild',
    issuerBrand: 'IBM',
    date:        '03 May 2026',
    category:    'IBM SkillsBuild',
    credential:  null as string | null,
    verify:      'https://www.credly.com/go/jJ394jab' as string | null,
    image:       '/images/certificates/AI-Fuandamentals.png' as string | null,
    color:       'from-blue-600 to-blue-400',
    skills:      ['AI Concepts', 'Machine Learning', 'Deep Learning', 'AI Ethics'],
  },
  {
    id: 2,
    title:       'Software Development Using IBM Granite',
    issuer:      'IBM SkillsBuild',
    issuerBrand: 'IBM',
    date:        '11 May 2026',
    category:    'IBM SkillsBuild',
    credential:  'PLAN-0434949A76FD',
    verify:      null,
    image:       '/images/certificates/granite-ai-software-dev.png',
    color:       'from-teal-600 to-teal-400',
    skills:      ['IBM Granite', 'AI-Assisted Coding', 'Code Generation'],
  },
  {
    id: 3,
    title:       'Project Management Fundamentals',
    issuer:      'IBM SkillsBuild',
    issuerBrand: 'IBM',
    date:        '16 May 2026',
    category:    'IBM SkillsBuild',
    credential:  'PLAN-B2DE5C927EEC',
    verify:      null,
    image:       '/images/certificates/project-management-fundamentals.png',
    color:       'from-purple-600 to-purple-400',
    skills:      ['Project Management', 'Agile', 'Scrum', 'Risk Management'],
  },
  {
    id: 4,
    title:       'Interview Essentials',
    issuer:      'IBM SkillsBuild',
    issuerBrand: 'IBM',
    date:        '04 Jun 2026',
    category:    'IBM SkillsBuild',
    credential:  'PLAN-5CB0A3E2A678',
    verify:      null,
    image:       '/images/certificates/interview-essentials.png',
    color:       'from-cyan-600 to-cyan-400',
    skills:      ['Technical Interviews', 'Communication'],
  },
  {
    id: 5,
    title:       'Build with AI — Masr Edition (attendance)',
    issuer:      'Google for Developers & ITI',
    issuerBrand: 'Google',
    date:        '2026',
    category:    'Google & AI',
    credential:  null,
    verify:      null,
    image:       '/images/certificates/build-with-ai-masr.png',
    color:       'from-green-500 to-emerald-400',
    skills:      ['Generative AI', 'Gemini', 'Google Cloud'],
  },
  {
    id: 6,
    title:       'Building Multi-Agent Systems with LangGraph, EDA and GenAI on Google Cloud',
    issuer:      'Google Developer Experts',
    issuerBrand: 'Google',
    date:        'May 2026',
    category:    'Google & AI',
    credential:  null,
    verify:      null,
    image:       null,
    color:       'from-yellow-500 to-amber-400',
    skills:      ['LangGraph', 'Multi-Agent AI', 'Event-Driven Architecture', 'Google Cloud'],
  },
  {
    id: 7,
    title:       'AWS Academy Cloud Architecting',
    issuer:      'AWS Academy',
    issuerBrand: 'AWS',
    date:        'Completed',
    category:    'Professional Programs',
    credential:  null,
    verify:      null,
    image:       null,
    color:       'from-orange-500 to-amber-400',
    skills:      ['EC2', 'S3', 'VPC', 'RDS', 'IAM', 'High Availability'],
  },
  {
    id: 8,
    title:       'Introduction to Networks (CCNA 1)',
    issuer:      'Cisco Networking Academy & MIU',
    issuerBrand: 'Cisco',
    date:        'Spring 2026',
    category:    'Professional Programs',
    credential:  null,
    verify:      null,
    image:       null,
    color:       'from-sky-600 to-blue-400',
    skills:      ['Routing', 'Switching', 'Protocols', 'Network Security'],
  },
];

// ──────────────────────────────────────────────────────────────
// PROJECTS
// ──────────────────────────────────────────────────────────────
export type Project = {
  id: number;
  title: string;
  desc: string;
  longDesc: string;
  category: string[];
  tech: string[];
  image: string | null;
  images?: { src: string; caption: string }[];
  github: string | null;
  live: string | null;
  note?: string;
  team?: string;
  solo?: boolean;
  featured: boolean;
  achievements: string[];
};

export const projects: Project[] = [
  {
    id:       1,
    solo:     true,
    title:    'Inventory Management API',
    desc:     'REST API for products, suppliers and stock movements where current stock is always calculated from an audit ledger.',
    longDesc: 'Solo project. Stored stock counts drift from reality and concurrent requests can push stock below zero. This API records every movement (In, Out, Adjust) in an immutable ledger, calculates stock as SUM(Delta), and refuses negative stock even under concurrency. Layered architecture: Api → Application → Domain ← Infrastructure.',
    category: ['Backend', 'Testing'],
    tech:     ['C#', '.NET 8', 'ASP.NET Core', 'EF Core', 'PostgreSQL', 'xUnit', 'Testcontainers', 'Docker', 'GitHub Actions'],
    image:    null,
    github:   'https://github.com/myriam-hamam/inventory-api',
    live:     null,
    featured: true,
    achievements: [
      'Negative stock rejected with 409 Conflict, also under concurrent requests',
      'JWT auth with rotating refresh tokens, reuse detection and role-based access',
      '80 unit and integration tests; integration tests run against real PostgreSQL',
      'FluentValidation, ProblemDetails errors, Serilog logging, Swagger docs, CI on every push',
    ],
  },
  {
    id:       2,
    solo:     true,
    title:    'Customer Message Triage',
    desc:     'Python tool that classifies customer emails, extracts the details and drafts a reply that a person approves before anything is sent.',
    longDesc: 'Solo project, built as a demo of the automation I offer to small businesses. Pipeline: ingest → classify → extract → draft → human review → log. Uses the Gemini API with rule-based fallbacks and validates every AI response. Repository is private; a code walkthrough is available on request.',
    category: ['AI & Automation', 'Backend'],
    tech:     ['Python', 'Gemini API', 'LangGraph', 'Google Sheets API', 'Streamlit'],
    image:    '/images/projects/triage-booking.jpg',
    images: [
      { src: '/images/projects/triage-booking.jpg', caption: 'Booking request: details extracted, reply drafted and approved' },
      { src: '/images/projects/triage-german.jpg', caption: 'German home-visit request with a route-planning hint' },
      { src: '/images/projects/triage-complaint.jpg', caption: 'Complaint flagged as urgent and escalated to a person' },
    ],
    github:   null,
    live:     null,
    note:     'Private repo',
    featured: true,
    achievements: [
      'English, German and Spanish messages with per-language templates',
      'Every AI answer validated; safe rule-based fallback on errors or bad output',
      'Nothing is sent automatically: each draft is approved, edited or rejected',
      'Test suite covers the cases where the AI fails',
    ],
  },
  {
    id:       3,
    solo:     true,
    title:    'Recruitment System',
    desc:     'Java recruitment system where candidates and recruiters register, log in, search and filter users, with data saved between runs.',
    longDesc: 'Solo project. Built around object-oriented design: an abstract User class with Candidate and Recruiter, a Factory for validated creation, a Singleton store and a separate login service. Passwords are stored as hashes.',
    category: ['Backend', 'Testing'],
    tech:     ['Java 21', 'Maven', 'JUnit', 'GitHub Actions'],
    image:    null,
    github:   'https://github.com/myriam-hamam/RecruitmentSystem',
    live:     null,
    featured: false,
    achievements: [
      'Factory, Singleton and service layer',
      'Hashed passwords and input validation',
      'JUnit tests run with Maven on GitHub Actions',
    ],
  },
  {
    id:       4,
    solo:     true,
    title:    'TripLink — Travel Booking',
    desc:     'Multi-page travel booking site: sign-up and login, then adding and browsing flights and hotel stays.',
    longDesc: 'Solo project. Server-rendered PHP app with a MySQL schema for users, flights and hotels, built with basic web security in mind.',
    category: ['Backend', 'Web'],
    tech:     ['PHP', 'MySQL', 'HTML', 'CSS', 'JavaScript'],
    image:    null,
    github:   'https://github.com/myriam-hamam/TripLink',
    live:     null,
    featured: false,
    achievements: [
      'password_hash / password_verify and PHP sessions',
      'Prepared statements against SQL injection, output escaping against XSS',
      'Session ID regenerated on login against session fixation',
    ],
  },
  {
    id:       5,
    solo:     true,
    title:    'Blink-to-Click',
    desc:     'Hands-free mouse control for people with limited hand mobility: a webcam tracks the eyes and a deliberate blink becomes a click.',
    longDesc: 'Solo project. MediaPipe Face Mesh finds the eye landmarks and the Eye Aspect Ratio detects a blink over several frames. Three prototypes: a desktop app that clicks the real mouse with spoken feedback, a browser app with voice commands (Flask + Web Speech API), and a Flutter UI.',
    category: ['AI & Automation'],
    tech:     ['Python', 'OpenCV', 'MediaPipe', 'Flask', 'JavaScript', 'Flutter'],
    image:    null,
    github:   'https://github.com/myriam-hamam/Blink-to-Click',
    live:     null,
    featured: false,
    achievements: [
      'Eye Aspect Ratio blink detection with frame thresholds',
      'Real mouse clicks and text-to-speech feedback on desktop',
      'OpenCV fallback version with dwell-to-select buttons',
    ],
  },
  {
    id:       9,
    solo:     true,
    title:    'AURA — Luxury E-Commerce',
    desc:     'Luxury e-commerce web app with product search and filters, cart and wishlist, user accounts, order tracking and a multi-step checkout.',
    longDesc: 'Solo project. A React + TypeScript storefront with a premium UI: interactive 3D elements, smooth animations, dark and light mode. Supabase handles authentication and data; Zustand manages cart and wishlist state.',
    category: ['Web'],
    tech:     ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Supabase', 'Zustand', 'React Router', 'Three.js', 'GSAP', 'Framer Motion'],
    image:    '/images/projects/aura-home.jpg',
    github:   null,
    live:     'https://aura-luxury-ecommercee.vercel.app',
    note:     'Private repo',
    featured: false,
    achievements: [
      'Product search, filtering and sorting; cart and wishlist with Zustand',
      'Supabase authentication, profile, order history and status tracking',
      'Interactive 3D elements (react-three-fiber) and GSAP / Framer Motion animations',
    ],
  },
  {
    id:       10,
    team:     'Team project · I built the auth & profile module',
    title:    'Hidden Cairo (Mobile App)',
    desc:     'Flutter + Supabase app for exploring historical places in Cairo. I built authentication, user profiles and settings.',
    longDesc: 'University team project with five members. My module covers register, login, forgot and reset password, profile, edit profile, avatar upload and account settings, plus the database migration, security policies and tests for it.',
    category: ['Mobile', 'Testing'],
    tech:     ['Flutter', 'Dart', 'Supabase Auth', 'Supabase Storage', 'PostgreSQL', 'flutter_secure_storage', 'flutter_test'],
    image:    null,
    github:   'https://github.com/farahkhaledl/Hidden-Cairo',
    live:     null,
    featured: false,
    achievements: [
      'Auth screens, auth gate and routes; sessions kept in secure storage',
      'Profiles table with Row Level Security and a private avatars bucket',
      'Widget, unit and integration tests for the auth and profile journey',
    ],
  },
  {
    id:       6,
    title:    'Advanced Network Design',
    desc:     'Enterprise network for a university HQ and branch in Cisco Packet Tracer: VLANs, OSPF/EIGRP, DHCP, NAT, site-to-site VPN and network services.',
    longDesc: 'University project for Computer Networks (CSC230). Designed, built and documented an enterprise network in 11 parts, from VLSM addressing to a full handover document.',
    category: ['Networking'],
    tech:     ['Cisco Packet Tracer', 'VLSM', 'VLANs', 'OSPF', 'EIGRP', 'LACP', 'NAT/PAT', 'IPsec VPN'],
    image:    '/images/projects/network-topology.jpg',
    github:   'https://github.com/myriam-hamam/Advanced-Network-Design',
    live:     null,
    featured: false,
    achievements: [
      'VLSM plan, VLANs, trunks, inter-VLAN routing and EtherChannel (LACP)',
      'OSPF and EIGRP with route redistribution; centralized DHCP with relay',
      'Site-to-site IPsec VPN, NAT/PAT, DNS, web, email, NTP and Syslog servers',
    ],
  },
  {
    id:       7,
    title:    'E-commerce Customer Behaviour BI',
    desc:     'Business intelligence analysis of e-commerce customer data: data preparation in Python and an interactive Power BI report.',
    longDesc: 'University project for Business Intelligence. Cleaned and analysed a customer behaviour dataset in a Jupyter notebook, then built a Power BI report and presented the findings.',
    category: ['Data & BI'],
    tech:     ['Python', 'Pandas', 'scikit-learn', 'Power BI', 'Jupyter'],
    image:    null,
    github:   'https://github.com/myriam-hamam/BI-Project',
    live:     null,
    featured: false,
    achievements: [
      'Data cleaning and preparation in a Jupyter notebook',
      'Interactive Power BI report (.pbix) with customer insights',
      'Written report and presentation of the results',
    ],
  },
  {
    id:       8,
    title:    'E-Learning Platform — Project Management',
    desc:     'Full project management package for an e-learning platform: charter, scope baseline, schedule and cost baselines, CPM and RACI.',
    longDesc: 'University project for Software Project Management. Planned an e-learning platform project end to end and documented it with standard project management artefacts.',
    category: ['Project Management'],
    tech:     ['Project Charter', 'WBS & Scope', 'CPM', 'RACI', 'Cost Baseline'],
    image:    null,
    github:   'https://github.com/myriam-hamam/Software-Project-management',
    live:     null,
    featured: false,
    achievements: [
      'Project charter, scope baseline and activity list',
      'Critical path (CPM), schedule and cost baselines',
      'RAM/RACI matrix and subsidiary management plans',
    ],
  },
];

// ──────────────────────────────────────────────────────────────
// EXPERIENCES
// ──────────────────────────────────────────────────────────────
export const experiences = [
  {
    id:     1,
    role:   'Odoo Developer Intern',
    org:    'Centione',
    type:   'Internship',
    period: 'Jul – Aug 2026',
    icon:   'Code2',
    color:  'from-blue-500 to-cyan-400',
    desc:   'Customized ERP modules with Python, the Odoo framework and XML to fit business workflows. Worked on backend logic, PostgreSQL operations and Linux environment setup.',
    skills: ['Python', 'Odoo', 'XML', 'PostgreSQL', 'Linux'],
  },
  {
    id:     2,
    role:   'Summer Intern — Generative AI Track',
    org:    'CIB (Commercial International Bank)',
    type:   'Internship Program',
    period: 'Summer 2026',
    icon:   'Cpu',
    color:  'from-green-500 to-emerald-400',
    desc:   'Structured training in generative AI, AI/ML, cloud computing, cybersecurity and big data. Certificate awarded.',
    skills: ['Generative AI', 'AI/ML', 'Cloud', 'Cybersecurity'],
  },
  {
    id:     3,
    role:   'Math Lab Co-Assistant',
    org:    'Misr International University',
    type:   'University Role',
    period: '2025 – Present',
    icon:   'Users',
    color:  'from-violet-500 to-purple-400',
    desc:   'Support students in lab sessions and help them work through problems.',
    skills: ['Teaching', 'Communication', 'Problem Solving'],
  },
  {
    id:     4,
    role:   'Project Manager (student role)',
    org:    'Misr International University',
    type:   'University Role',
    period: 'Sep 2024 – Jun 2025',
    icon:   'Briefcase',
    color:  'from-orange-500 to-amber-400',
    desc:   'Planned and coordinated team software projects: scope, system analysis, documentation, testing and reporting.',
    skills: ['Planning', 'Agile', 'Documentation', 'Testing'],
  },
];

// ──────────────────────────────────────────────────────────────
// EDUCATION — courses taken at MIU and what they covered
// ──────────────────────────────────────────────────────────────
export const coursework = [
  'Software Engineering Principles',
  'Object-Oriented Programming & Design Patterns',
  'Software Design',
  'Software Architecture',
  'System Analysis & Design',
  'Software Validation & Testing',
  'Software Quality Assurance',
  'Software Project Management',
  'New Methods of Software',
  'Data Structures & Algorithms',
  'Operating Systems',
  'Computer Networks',
  'Database Systems',
  'Mobile Device Application Development',
  'Artificial Intelligence',
  'Business Intelligence',
];

export const courseTopics = [
  {
    course: 'Software Validation & Testing',
    color: 'from-violet-500 to-purple-400',
    groups: [
      { name: 'Test levels', items: ['Unit', 'Integration', 'System', 'Acceptance (UAT)'] },
      { name: 'Black-box', items: ['Equivalence partitioning', 'Boundary value analysis', 'Decision tables', 'State transition', 'Use-case testing'] },
      { name: 'White-box', items: ['Statement coverage', 'Branch / decision coverage', 'Path coverage'] },
      { name: 'Test types', items: ['Functional', 'Regression', 'Smoke & sanity', 'API', 'UI automation', 'Performance, load & stress', 'Usability', 'Security'] },
      { name: 'Tools', items: ['JUnit', 'Selenium WebDriver', 'xUnit', 'pytest', 'Postman'] },
      { name: 'Other', items: ['Exploratory testing', 'Error guessing', 'Static testing: reviews & inspections'] },
    ],
  },
  {
    course: 'Software Quality Assurance',
    color: 'from-blue-500 to-cyan-400',
    groups: [
      {
        name: 'Topics',
        items: [
          'Verification vs. validation',
          'Test planning & strategy',
          'Test case design & traceability',
          'Defect life cycle & reporting',
          'Quality attributes & metrics',
          'Process quality & improvement',
          'Test automation in CI',
        ],
      },
    ],
  },
  {
    course: 'Software Architecture & Design',
    color: 'from-emerald-500 to-teal-400',
    groups: [
      {
        name: 'Topics',
        items: [
          'Layered, client-server & MVC',
          'Microservices & event-driven basics',
          'Quality attributes & trade-offs',
          'SOLID principles',
          'GoF design patterns',
          'UML: class, sequence, use-case, component, deployment',
        ],
      },
    ],
  },
];

// ──────────────────────────────────────────────────────────────
// SOFT SKILLS
// ──────────────────────────────────────────────────────────────
export const softSkills = [
  { name: 'Problem Solving',     icon: 'Brain',         color: 'from-blue-500 to-cyan-400' },
  { name: 'Communication',       icon: 'MessageSquare', color: 'from-emerald-500 to-teal-400' },
  { name: 'Teamwork',            icon: 'Users',         color: 'from-violet-500 to-purple-400' },
  { name: 'Fast Learner',        icon: 'Zap',           color: 'from-yellow-500 to-orange-400' },
  { name: 'Attention to Detail', icon: 'Star',          color: 'from-pink-500 to-rose-400' },
  { name: 'Adaptability',        icon: 'RefreshCw',     color: 'from-cyan-500 to-blue-400' },
  { name: 'Goal-Oriented',       icon: 'Target',        color: 'from-orange-500 to-amber-400' },
  { name: 'Time Management',     icon: 'Clock',         color: 'from-teal-500 to-emerald-400' },
];

// ──────────────────────────────────────────────────────────────
// CURRENTLY EXPLORING
// ──────────────────────────────────────────────────────────────
export const currentlyExploring = [
  { title: 'Agentic AI Systems', desc: 'Multi-agent orchestration with LangGraph and local LLMs, with safety gates and human approval.', icon: 'Bot' },
  { title: 'Cloud & DevOps', desc: 'Docker, CI/CD with GitHub Actions, and cloud architecture on AWS and Google Cloud.', icon: 'Cloud' },
  { title: 'System Design', desc: 'Scalable backend design, microservices trade-offs, caching and database design.', icon: 'Server' },
  { title: 'Workflow Automation', desc: 'n8n and API-based automations that connect business tools like Google Sheets and email.', icon: 'GitBranch' },
  { title: 'Test Automation', desc: 'UI automation with Selenium and integration testing with real databases in CI.', icon: 'Shield' },
  { title: 'Secure Sandboxing', desc: 'Isolating containers with rootless Docker and controlled execution environments.', icon: 'Cpu' },
];

// ──────────────────────────────────────────────────────────────
// ACHIEVEMENTS
// ──────────────────────────────────────────────────────────────
export const achievements = [
  { title: 'Build with AI — Masr Edition', desc: 'Took part in the Google for Developers & ITI program (5,000+ registered developers in Egypt) on Gemini and Google Cloud.', year: '2026', icon: 'Award', color: 'from-green-500 to-emerald-400' },
  { title: 'Two Internships in 2026', desc: 'Odoo Developer Intern at Centione and the CIB Summer Internship (Generative AI track).', year: '2026', icon: 'Rocket', color: 'from-blue-500 to-cyan-400' },
  { title: 'API with 80 Automated Tests', desc: 'Inventory Management API with unit and integration tests against real PostgreSQL, running in CI on every push.', year: '2026', icon: 'Shield', color: 'from-violet-500 to-purple-400' },
  { title: '8 Certificates & Training Programs', desc: 'IBM SkillsBuild certificates plus Google, AWS Academy and Cisco training.', year: '2026', icon: 'Star', color: 'from-yellow-500 to-orange-400' },
  { title: 'Academic Project Manager', desc: 'Led planning, analysis, documentation and testing for team software projects at MIU.', year: '2024–2025', icon: 'Code2', color: 'from-orange-500 to-amber-400' },
  { title: 'Math Lab Co-Assistant', desc: 'Helping students in lab sessions at Misr International University.', year: '2025–Present', icon: 'Award', color: 'from-pink-500 to-rose-400' },
];

// ──────────────────────────────────────────────────────────────
// FAQ ITEMS
// ──────────────────────────────────────────────────────────────
export const faqItems = [
  { q: 'Are you available for freelance work or internships?', a: 'Yes. I am open to graduate roles, internships and small-to-medium freelance projects, especially backend, API, testing and automation work. Use the Contact section.' },
  { q: 'What technologies do you specialize in?', a: 'Backend development with C#/ASP.NET Core, Java and Python, relational databases (PostgreSQL, MySQL), automated testing (xUnit, JUnit, pytest, Selenium) and CI with GitHub Actions. I also build Flutter mobile features with Supabase and automations that use AI models carefully.' },
  { q: 'Do you build mobile apps?', a: 'Yes, with Flutter and Supabase. In a university team project I built the full authentication and profile module: screens, routing, secure sessions, database security policies and tests.' },
  { q: 'Can you work remotely with international teams?', a: 'Yes. I work remotely from Cairo (UTC+2), write clear updates in English, and use GitHub for code review and collaboration.' },
  { q: 'What is your academic background?', a: 'Final-year B.Sc. Computer Science student at Misr International University, majoring in Software Engineering with a minor in Software Development. Expected graduation: 2027.' },
  { q: 'Have you worked with clients before?', a: 'Not as a freelancer yet. My experience comes from two internships, university projects and my own projects, which you can check on GitHub. For a first project I keep the scope small and clear.' },
  { q: 'How quickly do you respond to messages?', a: 'Usually within a day. You can also email me directly at myriamhamam20@gmail.com.' },
];

// ──────────────────────────────────────────────────────────────
// GITHUB
// ──────────────────────────────────────────────────────────────
export const pinnedRepos = [
  { name: 'inventory-api', desc: 'ASP.NET Core REST API with ledger-based stock and 80 tests', lang: 'C#', color: '#178600' },
  { name: 'RecruitmentSystem', desc: 'Java OOP system with design patterns, JUnit and CI', lang: 'Java', color: '#b07219' },
  { name: 'TripLink', desc: 'PHP/MySQL travel booking app with secure login', lang: 'PHP', color: '#4F5D95' },
  { name: 'Blink-to-Click', desc: 'Hands-free clicking with blink detection', lang: 'Python', color: '#3572A5' },
];

// Share of my public repositories by main language (counted by repo).
export const langStats = [
  { lang: 'Python', pct: 25, color: '#3572A5' },
  { lang: 'HTML/CSS', pct: 25, color: '#e34c26' },
  { lang: 'C#', pct: 8, color: '#178600' },
  { lang: 'Java', pct: 8, color: '#b07219' },
  { lang: 'PHP', pct: 8, color: '#4F5D95' },
  { lang: 'TypeScript', pct: 8, color: '#3178c6' },
  { lang: 'Other', pct: 18, color: '#64748b' },
];

// ──────────────────────────────────────────────────────────────
// CODING PROFILES
// ──────────────────────────────────────────────────────────────
export const codingProfiles = [
  {
    name:       'LeetCode',
    username:   'myriam-hamam',
    logo:       'LC',
    url:        'https://leetcode.com/myriam-hamam',
    color:      'from-yellow-500 to-orange-500',
    badge:      'Beginner',
    badgeColor: 'from-yellow-600 to-orange-600',
    desc:       'Practicing algorithmic problem solving and data structures.',
    note:       'Building problem-solving fundamentals',
    stats:      [{ value: '20+', label: 'Solved' }, { value: 'Easy', label: 'Level' }],
  },
  {
    name:       'HackerRank',
    username:   'myriam-hamam',
    logo:       'HR',
    url:        'https://hackerrank.com/myriam-hamam',
    color:      'from-green-500 to-emerald-500',
    badge:      '3★ Java',
    badgeColor: 'from-green-600 to-emerald-600',
    desc:       'Completed Java and SQL certification challenges.',
    note:       null,
    stats:      [{ value: '3★', label: 'Java' }, { value: '2★', label: 'SQL' }],
  },
  {
    name:       'GitHub',
    username:   'myriam-hamam',
    logo:       'GH',
    url:        'https://github.com/myriam-hamam',
    color:      'from-slate-500 to-slate-700',
    badge:      'Active',
    badgeColor: 'from-slate-600 to-slate-800',
    desc:       'Personal and university project repositories.',
    note:       null,
    stats:      [{ value: '15+', label: 'Repos' }, { value: '9', label: 'Projects' }],
  },
  {
    name:       'Kaggle',
    username:   'myriamhamam',
    logo:       'KG',
    url:        'https://www.kaggle.com/myriamhamam',
    color:      'from-cyan-500 to-blue-500',
    badge:      'Novice',
    badgeColor: 'from-cyan-600 to-blue-600',
    desc:       'Exploring ML datasets and data science competitions.',
    note:       'Starting data science journey',
    stats:      [{ value: 'Novice', label: 'Rank' }, { value: '3+', label: 'Notebooks' }],
  },
];
