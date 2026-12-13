/**
 * KAVYA OS — Portfolio Data
 * Single Source of Truth
 *
 * This file powers:
 *   - Homepage / Hero
 *   - About section
 *   - Skills section
 *   - Project cards & case studies
 *   - Education timeline
 *   - Experience timeline
 *   - Certifications
 *   - Contact section
 *   - Recruiter view
 *   - Resume Studio (all three templates)
 *   - Generated résumé documents
 *
 * HOW TO UPDATE YOUR RÉSUMÉ:
 *   1. Edit the relevant object(s) below.
 *   2. Save the file.
 *   3. The dev server hot-reloads and the résumé preview refreshes automatically.
 *   4. For production, rebuild (npm run build) and redeploy.
 *
 * RULES:
 *   - Never add employment history, metrics, certifications, or dates you cannot verify.
 *   - Leave fields null or [] if information is not yet confirmed.
 *   - Résumé generation omits null/empty sections automatically.
 */

// ─── PROFILE ───────────────────────────────────────────────────────────────────
export const profile = {
  name: "Kavya Modi",
  headline: "Web Developer & Software Engineer",
  tagline: "I turn ideas into digital experiences.",
  summary:
    "Operating Executive at Pattern LLC and Semcom BCA Rank 1 Gold Medalist with a 9.55 CGPA. Extensive background in full-stack web engineering, scalable system architecture, and offshore operational workflows. Experienced across React, Node.js, Python, PHP, MySQL, and modern cloud deployment pipelines.",
  location: "Bharuch, Gujarat, India",
  github: "https://github.com/kavyamodi889-commits",
  linkedin: "https://www.linkedin.com/in/kavya-modi",
  email: "kavyamodi746@gmail.com",
  phone: "+91 7041116223",
  whatsapp: "https://wa.me/917041116223",
  website: "https://kavyamodi.vercel.app",
  cgpa: "9.55",
  resumeFilename: "Kavya-Modi-Resume.pdf",
};

// ─── SKILLS ────────────────────────────────────────────────────────────────────
export const skills = [
  {
    category: "Languages & Frameworks",
    items: ["Python", "PHP", "JavaScript", "HTML5", "CSS3", "VB.NET", "React", "Node.js"],
  },
  {
    category: "Styling & UI",
    items: ["Tailwind CSS", "Responsive Design", "Framer Motion", "Flexbox / Grid"],
  },
  {
    category: "Databases & Storage",
    items: ["MySQL", "MS SQL Server", "MongoDB", "PostgreSQL"],
  },
  {
    category: "Tools & DevOps",
    items: ["Git", "GitHub", "VS Code", "Vite", "Vercel", "Netlify", "REST APIs"],
  },
  {
    category: "Professional Skills",
    items: ["Problem Solving", "Analytical Thinking", "Client Coordination", "Team Collaboration"],
  },
];

// ─── PROJECTS ──────────────────────────────────────────────────────────────────
export const projects = [
  {
    id: "glovix-anand",
    title: "Glovix — Anand Overseas",
    shortDescription:
      "Premium consultancy platform for global education — IELTS coaching, visa counselling, and university placement across the USA, UK, Canada, Australia, and Europe.",
    description:
      "Designed and developed a high-conversion lead generation platform for Anand Overseas study abroad consultancy. Features comprehensive course catalogs, destination guides, visa assistance intakes, and mobile-first responsive interfaces.",
    tech: ["React", "Tailwind CSS", "Netlify", "Responsive Design"],
    category: "Web Application",
    status: "Active",
    highlights: [
      "Interactive country guides and university program discovery",
      "High-conversion lead intake for visa and IELTS coaching",
      "Production deployment on Netlify with sub-second page loads",
      "Fully responsive component architecture",
    ],
    github: null,
    live: "https://glovix.netlify.app/",
    image: null,
    featured: true,
    year: 2025,
  },
  {
    id: "anand-overseas-luxury",
    title: "Anand Overseas — Study Abroad & Visa Advisory",
    shortDescription:
      "Luxury study-abroad & visa advisory platform for Vallabh Vidyanagar featuring interactive destination telemetry (USA, UK, Canada, Germany, Australia), ⌘K search, Student Portal, and Admin panel.",
    description:
      "Engineered a flagship overseas education & visa advisory web application for Anand Overseas. Features interactive country & university flight-card telemetry, IELTS/PTE coaching tracks, student journey timelines, ⌘K command search, free consultation booking, and dedicated Student & Admin portals deployed on Vercel.",
    tech: ["React", "Vite", "Tailwind CSS", "Command ⌘K UI", "Vercel"],
    category: "Web Application",
    status: "Active",
    highlights: [
      "Interactive global study destinations (USA, UK, Canada, Germany, Australia) with visa telemetry",
      "Dedicated Student Portal, Admin console, and ⌘K global command search",
      "IELTS & PTE test coaching, student journey timeline, and consultation booking",
      "Production deployment on Vercel edge network with responsive mobile UX",
    ],
    github: null,
    live: "https://anand-overseas-luxury.vercel.app/",
    image: null,
    featured: true,
    year: 2026,
  },
  {
    id: "anugrah-accounting",
    title: "Anugrah Accounting Official Website",
    shortDescription:
      "Official professional website for a chartered accounting firm — dynamic PHP pages, service catalogue, and contact intake.",
    description:
      "Delivered end-to-end client website for Anugrah Accounting in Bharuch. Built responsive frontend layouts, dynamic PHP service templates, contact inquiry handling, and secure server-side form validation.",
    tech: ["PHP", "HTML5", "CSS3", "JavaScript"],
    category: "Web Application",
    status: "Completed",
    highlights: [
      "Complete client requirement gathering and design delivery",
      "Dynamic PHP service pages and tax consultation inquiries",
      "Client-side & server-side form validation",
      "Production live deployment at anugrah.gt.tc",
    ],
    github: "https://github.com/kavyamodi889-commits/anugrah-accounting",
    live: "https://anugrah.gt.tc/",
    image: null,
    featured: true,
    year: 2025,
  },
  {
    id: "rangila-resto",
    title: "Rangila Resto",
    shortDescription:
      "Vibrant, modern restaurant landing experience showcasing the menu, ambience, and online reservations with smooth animations.",
    description:
      "Built a modern dining web application with interactive food menus, category filtering, table reservation scheduling, and visual dining atmosphere galleries.",
    tech: ["React", "Vite", "Tailwind CSS", "Vercel"],
    category: "Web Application",
    status: "Active",
    highlights: [
      "Dynamic menu filtering by cuisine and dietary preferences",
      "Online table reservation booking interface",
      "Fluid responsive layout optimized for mobile diners",
      "Deployed with continuous integration on Vercel",
    ],
    github: null,
    live: "https://rangila-resto.vercel.app/",
    image: null,
    featured: true,
    year: 2025,
  },
  {
    id: "pixel-plus-media",
    title: "Pixel Plus Media",
    shortDescription:
      "Production-grade portfolio for a media and content agency — bold visuals, motion-rich layouts, and a refined creative narrative.",
    description:
      "Engineered a visual-heavy agency showcase featuring case studies, brand identity campaigns, client testimonials, and interactive motion transitions built with Framer Motion and React.",
    tech: ["React", "Tailwind CSS", "Framer Motion", "Vercel"],
    category: "Web Application",
    status: "Active",
    highlights: [
      "Curated media showcase with smooth entrance animations",
      "Client case studies with creative design metrics",
      "High-performance image loading and responsive viewports",
    ],
    github: null,
    live: "https://pixelplusmedia.vercel.app/",
    image: null,
    featured: true,
    year: 2025,
  },
  {
    id: "bank-locker",
    title: "Bank Locker Management System",
    shortDescription:
      "A secure enterprise system for managing bank locker allocations, customer records, and access logs with role-based access control.",
    description:
      "Designed and developed a complete bank locker allocation and safety deposit vault management solution using VB.NET, PHP, and MySQL / SQL Server. Features administrator dashboards, customer registration, allocation tracking, and automated audit logging.",
    tech: ["PHP", "VB.NET", "MySQL", "MS SQL Server", "Windows Forms"],
    category: "Enterprise System",
    status: "Completed",
    highlights: [
      "Role-based access control (RBAC) for bank staff and auditors",
      "Deterministic locker occupancy tracking and key allocation",
      "Relational database design with normalized access history logs",
      "Form validation and transactional integrity",
    ],
    github: null,
    live: null,
    image: null,
    featured: true,
    year: 2024,
  },
  {
    id: "laundry-management",
    title: "Laundry Management System",
    shortDescription:
      "A desktop and business application for managing laundry orders, customer records, and automated billing workflows.",
    description:
      "Built a complete management application for laundry businesses handling customer intake, garment categorization, service pricing calculation, and print-ready thermal invoice generation.",
    tech: ["VB.NET", "PHP", "MySQL", "Windows Forms"],
    category: "Business Software",
    status: "Completed",
    highlights: [
      "Customer order intake and garment status tracking lifecycle",
      "Service pricing and automated tax/discount calculation",
      "Print-ready invoice and pickup receipt generation",
      "Reliable local record store and customer database",
    ],
    github: null,
    live: null,
    image: null,
    featured: true,
    year: 2024,
  },
  {
    id: "streamverse-platform",
    title: "AURA — Video Streaming & Content Platform",
    shortDescription:
      "Modular full-stack video streaming ecosystem (client, studio, admin, ads, music, and Python FastAPI recommendation engine) with real-time RTMP/HLS live playback.",
    description:
      "Engineered AURA, a multi-service video streaming & content ecosystem built with React 19, Vite, Framer Motion, Express 5, Socket.IO, MongoDB, and Python (FastAPI). Includes a 16:9 HLS player with IndexedDB offline caching & PiP, Creator Studio with RTMP live keys, Admin moderation portal, targeted Ad Engine, Music micro-app, and collaborative filtering recommendations.",
    tech: ["React 19", "Express 5", "Socket.IO", "MongoDB", "Python", "FastAPI", "HLS / RTMP"],
    category: "Full-Stack Platform",
    status: "Active",
    highlights: [
      "16:9 HLS video player with IndexedDB offline downloads, PiP, and background play",
      "Creator Studio with RTMP live stream keys, upload management, and analytics",
      "Dedicated micro-apps: Platform Admin, Pre/Mid-Roll Ad Engine, and Music Portal",
      "Python FastAPI recommendation engine (content & collaborative filtering)",
    ],
    github: "https://github.com/kavyamodi889-commits/youtube",
    live: null,
    image: null,
    featured: true,
    year: 2026,
  },
  {
    id: "bizbot-ai",
    title: "BizBot AI — WhatsApp Business Automation",
    shortDescription:
      "Zero-dependency conversational sales & CRM automation platform with WhatsApp Cloud API dispatch, calendar slot booking, support ticketing, voice STT, and live webhook JSON telemetry.",
    description:
      "Engineered BizBot AI in vanilla ES6+ JavaScript, HTML5, and CSS3. Features a context-aware intent engine, dynamic consultation booking with calendar slots, multi-category support ticketing with screenshot uploads, searchable CRM leads dashboard with CSV export, Web Speech API voice dictation, Web Audio synthesizer, and a live webhook JSON extraction drawer.",
    tech: ["JavaScript (ES6+)", "HTML5", "CSS3", "WhatsApp Cloud API", "Web Speech API", "Web Audio API"],
    category: "AI & Automation",
    status: "Active",
    highlights: [
      "Context-aware intent engine & 1-click WhatsApp Cloud API / Web dispatch",
      "Dynamic consultation booking with calendar date selector & time-slot chips",
      "Searchable CRM leads dashboard with status tracking & CSV export",
      "Web Speech API voice-to-text, Web Audio feedback & live webhook JSON drawer",
    ],
    github: "https://github.com/kavyamodi889-commits/whatsapp-automation",
    live: null,
    image: null,
    featured: true,
    year: 2026,
  },
  {
    id: "kavya-os-portfolio",
    title: "Kavya OS — Portfolio & Resume Studio",
    shortDescription:
      "Personal developer portfolio and interactive Resume Studio featuring 3 live A4 résumé templates, GSAP ScrollTrigger animations, and an interactive CLI terminal.",
    description:
      "Engineered an editorial React 19 + Vite portfolio platform with alternating ivory/charcoal surfaces, GSAP ScrollTrigger choreography, an interactive developer terminal, system architecture explorer, and a multi-template Résumé Studio.",
    tech: ["React", "Vite", "GSAP", "CSS3", "Vercel"],
    category: "Web Application",
    status: "Active",
    highlights: [
      "Interactive Résumé Studio with ATS, Modern, and Minimal A4 templates",
      "GSAP ScrollTrigger & matchMedia animations with reduced-motion support",
      "Interactive developer CLI terminal and 3D project coverflow deck",
      "Lighthouse 100/100 Accessibility, Best Practices, and SEO architecture",
    ],
    github: "https://github.com/kavyamodi889-commits/portfolio",
    live: "https://kavyamodi.vercel.app/",
    image: null,
    featured: true,
    year: 2026,
  },
  {
    id: "anand-broker",
    title: "Anand Broker — AI Property Brokerage",
    shortDescription:
      "AI-powered real estate brokerage platform for Anand & Charutar featuring multi-filter property search, INR/USD currency toggle, AI Property Finder, WhatsApp Broker handoff, and Broker Login.",
    description:
      "Designed and deployed Anand Broker, a full-featured property discovery & brokerage web application for V.V. Nagar, Karamsad, and Anand. Includes multi-criteria search (location, property type, price range, bedrooms), INR/USD pricing toggle, site-visit scheduling, WhatsApp Broker integration, and a Broker Login portal on Vercel.",
    tech: ["React", "Vite", "Tailwind CSS", "AI Property Finder", "Vercel"],
    category: "Web Application",
    status: "Active",
    highlights: [
      "AI Property Finder with instant multi-filter matching (Location, Type, Price, BHK)",
      "Dual INR / USD currency switcher for local buyers and NRI investors",
      "Site-visit scheduling, WhatsApp Broker handoff, and Broker Login portal",
      "Production deployment on Vercel edge network",
    ],
    github: null,
    live: "https://broker-umber.vercel.app/",
    image: null,
    featured: true,
    year: 2026,
  },
  {
    id: "inquiro-crm",
    title: "Inquiro — Client Inquiry & CRM System",
    shortDescription:
      "Enterprise Client Inquiry & CRM platform with instant Tracking IDs (INQ-YYYY-XXXXXX), self-service tracking, OTP verification, Admin KPIs, CSV export, and CSRF protection.",
    description:
      "Built Inquiro across React/Vite, Node.js/Express, PostgreSQL (Neon) and MySQL. Features public client intake with Tracking ID generation, live self-service milestone tracking, OTP authentication, protected Admin CRM dashboard with real-time KPIs, RFC-4180 CSV export, and parameterized SQL + double-submit CSRF security.",
    tech: ["React", "Node.js", "Express", "PostgreSQL (Neon)", "MySQL", "Vercel"],
    category: "Full-Stack Platform",
    status: "Active",
    highlights: [
      "Public client intake with instant INQ-YYYY-XXXXXX Tracking IDs & live tracking",
      "Protected Admin CRM dashboard with real-time KPIs, search, and RFC-4180 CSV export",
      "Parameterized SQL queries, OTP verification & double-submit CSRF protection",
      "Live production deployment on Vercel with Neon PostgreSQL",
    ],
    github: "https://github.com/kavyamodi889-commits/inquiro-client-inquiry-system",
    live: "https://inquiro-client-inquiry-system.vercel.app",
    image: null,
    featured: true,
    year: 2026,
  },
  {
    id: "sanskruti-crm",
    title: "Sanskruti Investment CRM",
    shortDescription:
      "Collaborative production-ready CRM for Sanskruti Investment with Next.js frontend, Express REST API, PostgreSQL persistence, Recharts analytics, WhatsApp & Meta Graph APIs, and cron automation.",
    description:
      "Collaboratively engineered a 56+ file full-stack CRM platform for Sanskruti Investment. Combines a Next.js + Recharts + Framer Motion frontend with a hardened Express backend (Helmet, CORS, rate limiting, JWT, Joi, Winston), PostgreSQL database, WhatsApp & Meta Graph API integrations, Excel (XLSX) reporting, and node-cron schedulers.",
    tech: ["Next.js", "React", "Express", "PostgreSQL", "WhatsApp API", "Meta Graph API"],
    category: "Full-Stack Platform",
    status: "Active",
    highlights: [
      "Next.js + Recharts + Framer Motion dashboard with real-time investment CRM analytics",
      "Hardened Express API with JWT auth, Helmet, Joi validation, and rate limiting",
      "Automated WhatsApp API & Meta Graph API workflows with node-cron scheduling",
      "Collaborative repository with Modikavya including XLSX export & PostgreSQL",
    ],
    github: "https://github.com/kavyamodi889-commits/sanskruti-crm",
    live: null,
    image: null,
    featured: true,
    year: 2026,
  },
  {
    id: "semcom-website",
    title: "SEMCOM College Web & Publication Portal",
    shortDescription:
      "Collaborative Next.js & TypeScript institutional web platform for SEMCOM featuring academic programs (BCA, BBA, BCom, MCom, PhD), faculty directory, gallery, and research publication portal.",
    description:
      "Collaboratively architected a full-stack institutional web platform for SEMCOM using Next.js, TypeScript, Tailwind CSS, Radix UI, Framer Motion, and MongoDB (Mongoose). Includes program pages, searchable faculty & gallery data, JWT authentication, and a dedicated research publication portal.",
    tech: ["Next.js", "TypeScript", "Tailwind CSS", "Radix UI", "MongoDB", "Framer Motion"],
    category: "Full-Stack Platform",
    status: "Active",
    highlights: [
      "Full Next.js + TypeScript institutional portal for BCA, BBA, BCom, MCom & PhD",
      "Accessible Radix UI components, Framer Motion transitions & Tailwind CSS",
      "MongoDB Mongoose persistence with JWT/Jose authentication",
      "Dedicated research publication portal & dynamic faculty/gallery directories",
    ],
    github: "https://github.com/kavyamodi889-commits/semcom-website",
    live: null,
    image: null,
    featured: true,
    year: 2026,
  },
  {
    id: "gcet-odoo-hrms",
    title: "GCET × Odoo — Human Resource Management System",
    shortDescription:
      "Collaborative team hackathon repository (Modikavya/GCETxODOO) for a modular Human Resource Management System built during the GCET × Odoo engineering challenge.",
    description:
      "Collaborated on the GCET × Odoo Human Resource Management System (HRMS) repository under Modikavya, streamlining employee records, attendance workflows, and HR operations.",
    tech: ["HRMS", "Team Collaboration", "GitHub", "Full-Stack"],
    category: "Enterprise System",
    status: "Completed",
    highlights: [
      "Collaborative team engineering under GCET × Odoo hackathon repository",
      "Structured Human Resource Management workflows & employee lifecycle modules",
      "Version-controlled multi-contributor workflow on GitHub",
    ],
    github: "https://github.com/Modikavya/GCETxODOO",
    live: null,
    image: null,
    featured: false,
    year: 2025,
  },
  {
    id: "my-hisab",
    title: "MY-HISAB — Collaborative Ledger System",
    shortDescription:
      "Collaborative digital hisab & expense ledger management system engineered in partnership with Naiya045 (Private GitHub Repository).",
    description:
      "MY-HISAB is a collaborative accounting and digital ledger management application developed with Naiya045, designed to streamline financial record-keeping and transaction tracking.",
    tech: ["Ledger Management", "Team Collaboration", "GitHub"],
    category: "Collaborative Software",
    status: "Private Repo",
    highlights: [
      "Collaborative engineering repository with Naiya045 (Naiya045/MY-HISAB)",
      "Structured digital hisab, expense tracking, and ledger workflows",
      "Maintained in a private GitHub repository with version-controlled releases",
    ],
    github: "https://github.com/Naiya045/MY-HISAB",
    live: null,
    image: null,
    featured: true,
    year: 2026,
  },
  {
    id: "prms-digital-management",
    title: "PRMS — Digital Management System",
    shortDescription:
      "PRMS Digital Management System — centralized digital record, resource, and operational workflow management platform (Private GitHub Repository).",
    description:
      "Designed and developed the PRMS Digital Management System under kavyamodi889-commits to organize digital records, operational tracking, and structured management workflows.",
    tech: ["Digital Management", "Workflow System", "GitHub"],
    category: "Enterprise System",
    status: "Private Repo",
    highlights: [
      "Hosted in private repository (kavyamodi889-commits/PRMS-Digital-Management-System)",
      "Centralized digital record and operational workflow management",
      "Structured modular architecture for reliable data administration",
    ],
    github: "https://github.com/kavyamodi889-commits/PRMS-Digital-Management-System",
    live: null,
    image: null,
    featured: true,
    year: 2026,
  },
];

// ─── EDUCATION ─────────────────────────────────────────────────────────────────
export const education = [
  {
    id: "bca",
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "Semcom, CVM University",
    location: "Vallabh Vidyanagar, Gujarat, India",
    status: "Completed",
    startYear: 2023,
    endYear: 2026,
    score: "9.55 CGPA (Semester 6)",
    relevant: [
      "Python Programming",
      "PHP & Web Development",
      "VB.NET Application Development",
      "Database Management Systems (MySQL)",
      "Data Structures & Algorithms",
      "Software Engineering",
    ],
  },
  {
    id: "hsc",
    degree: "Higher Secondary Certificate (HSC)",
    institution: "GNFC Narmada Vidyalaya",
    location: "Bharuch, Gujarat (Gujarat Board)",
    status: "Completed",
    startYear: 2021,
    endYear: 2023,
    score: "73.46%",
    relevant: [
      "Science & Mathematics Foundation",
      "Computer Fundamentals",
      "Logical & Quantitative Reasoning",
    ],
  },
];

// ─── EXPERIENCE ────────────────────────────────────────────────────────────────
export const experience = [
  {
    id: "prazeon-ai",
    role: "Software Engineer Intern — Web Application Development",
    company: "Prazeon AI Pvt. Ltd.",
    location: "Remote · Ahmedabad, Gujarat, India",
    type: "Internship (6 Months)",
    startDate: "December 2026",
    endDate: "Present",
    description:
      "Working closely with the engineering team at Prazeon AI Pvt. Ltd. on company product development and continuous improvement of web-based software products.",
    tech: ["Web Application Development", "React", "JavaScript", "Full-Stack", "Product Engineering"],
    highlights: [
      "Developing and enhancing production web-based products alongside the core engineering team",
      "Contributing to full-stack feature delivery, UI/UX implementation, and clean maintainable code",
      "Following enterprise software engineering standards, confidentiality, and agile delivery practices",
    ],
    website: "https://www.prazeonai.com",
  },
  {
    id: "pattern-llc",
    role: "Operating Executive",
    company: "Pattern LLC",
    location: "Intivia Tower, Old Chhani Road, Vadodara, Gujarat – 390024, India",
    type: "Full-Time",
    startDate: "2026",
    endDate: "Present",
    description:
      "Pattern LLC (US-HQ: Claymont, Delaware | UK: Patterns ITES Ltd, London) is a global Business Process Outsourcing (BPO) and IT-Enabled Services provider with a major delivery centre in Vadodara, Gujarat. The company serves international clients across the US and UK in domains including staffing & recruitment, data processing, digital media, virtual assistance, and web development. As an Operating Executive at the Vadodara delivery centre, managed day-to-day offshore operations, coordinated cross-functional teams, and ensured seamless delivery of client commitments.",
    tech: ["BPO Operations", "Team Leadership", "Process Optimization", "Client Coordination", "Data Management", "Workflow Automation", "Staffing Solutions"],
    highlights: [
      "Managed end-to-end daily operational workflows across the Vadodara offshore delivery centre",
      "Coordinated with international US/UK clients to meet SLAs and delivery timelines",
      "Supervised teams handling data processing, digital media production, and virtual assistance tasks",
      "Streamlined internal processes to improve throughput and reduce operational turnaround time",
      "Conducted performance monitoring and reported KPIs to senior management and executive leadership",
      "Supported recruitment drives and onboarding for night-shift operations serving Western markets",
    ],
    website: "https://www.patterns247.com",
  },
  {
    id: "anugrah-internship",
    role: "Web Developer Intern",
    company: "Anugrah Accounting",
    location: "Bharuch, Gujarat, India",
    type: "Internship",
    startDate: "December 2024",
    endDate: "Present",
    description:
      "Designed and developed the official corporate website end-to-end using PHP, HTML5, CSS3, and JavaScript. Built dynamic server-side form processing, implemented mobile-first responsive layouts, and coordinated directly with the client throughout requirements gathering, design, and deployment.",
    tech: ["PHP", "HTML5", "CSS3", "JavaScript", "Responsive Design", "Full-Stack"],
    highlights: [
      "Owned the complete development lifecycle from requirement analysis to live production launch",
      "Developed responsive layouts ensuring seamless compatibility across mobile and desktop devices",
      "Built dynamic PHP backend components for client consultation inquiries and form handling",
      "Client coordination and scheduled milestone delivery",
    ],
  },
];

// ─── CERTIFICATIONS ────────────────────────────────────────────────────────────
export const certifications = [
  {
    id: "cert-python-basics",
    name: "Python: Basic Structures",
    title: "Python: Basic Structures",
    issuer: "Python Institute / Certified",
    date: "2024",
    category: "Programming",
  },
  {
    id: "cert-python-iteration",
    name: "Python: Selection & Iteration",
    title: "Python: Selection & Iteration",
    issuer: "Python Institute / Certified",
    date: "2024",
    category: "Programming",
  },
  {
    id: "cert-cybersecurity",
    name: "Foundations of Cybersecurity",
    title: "Foundations of Cybersecurity",
    issuer: "Cybersecurity Certified",
    date: "2024",
    category: "Security",
  },
  {
    id: "cert-genai",
    name: "Generative AI Chatbot",
    title: "Generative AI Chatbot",
    issuer: "DevTown",
    date: "2024",
    category: "Artificial Intelligence",
  },
  {
    id: "cert-internship",
    name: "Web Developer Internship Certificate",
    title: "Web Developer Internship Certificate",
    issuer: "Anugrah Accounting, Bharuch",
    date: "2025",
    category: "Work Experience",
  },
  {
    id: "cert-brainybeam-industrial",
    name: "Certificate of Training — One Day Industrial Visit",
    title: "Certificate of Training — One Day Industrial Visit",
    issuer: "BrainyBeam Info-Tech Pvt. Ltd., Ahmedabad",
    date: "Sep 2025",
    category: "Industrial Training",
  },
];

// ─── ACHIEVEMENTS ──────────────────────────────────────────────────────────────
export const achievements = [
  {
    id: "achieve-cgpa",
    title: "Academic Excellence — 9.55 CGPA",
    description: "Achieved top academic distinction with 9.55 CGPA in Semester 6 during Bachelor of Computer Applications.",
    year: "2026",
  },
  {
    id: "achieve-hackathon",
    title: "Techathon — CyberShadez Hackathon",
    description: "Recognized participant and finalist at Techathon organized by SEMCOM, CVM University.",
    year: "2024",
  },
];

// ─── LANGUAGES ─────────────────────────────────────────────────────────────────
export const languages = [
  { name: "English", proficiency: "Professional / Fluent" },
  { name: "Hindi", proficiency: "Native" },
  { name: "Gujarati", proficiency: "Native" },
];

// ─── CONTACT / LINKS ───────────────────────────────────────────────────────────
export const contactLinks = [
  {
    label: "Email",
    url: "mailto:kavyamodi746@gmail.com",
    icon: "email",
    public: true,
  },
  {
    label: "LinkedIn",
    url: "https://www.linkedin.com/in/kavya-modi",
    icon: "linkedin",
    public: true,
  },
  {
    label: "GitHub",
    url: "https://github.com/kavyamodi889-commits",
    icon: "github",
    public: true,
  },
  {
    label: "WhatsApp",
    url: "https://wa.me/917041116223",
    icon: "whatsapp",
    public: true,
  },
  {
    label: "Portfolio Website",
    url: "https://kavyamodi.vercel.app",
    icon: "website",
    public: true,
  },
];

// ─── ARCHITECTURES ─────────────────────────────────────────────────────────────
export const architectures = [
  {
    id: "bank-locker",
    title: "Bank Locker Management System",
    subtitle: "Three-Tier Relational Web Architecture",
    description: "Designed with strict separation between client presentation, application authentication/authorization, and normalized relational persistence.",
    tech: ["PHP", "MySQL", "HTML5", "CSS3", "JavaScript"],
    nodes: [
      {
        id: "client",
        name: "Web UI & Form Layer",
        category: "Presentation Tier",
        description: "Responsive HTML5/CSS3 interface with client-side form validation for locker applications and customer registration.",
        metrics: "Client-side validation & clean UX",
      },
      {
        id: "auth",
        name: "Session & Auth Guard",
        category: "Security Tier",
        description: "PHP session management, role-based authorization (Admin vs. Customer), and credential protection against unauthorized access.",
        metrics: "Role-based access control",
      },
      {
        id: "controller",
        name: "Locker Allocation Controller",
        category: "Application Tier",
        description: "Core business logic enforcing locker occupancy rules, key assignment algorithms, and automated audit logging.",
        metrics: "Deterministic allocation rules",
      },
      {
        id: "db",
        name: "MySQL Relational Schema",
        category: "Data Tier",
        description: "Normalized relational schema storing customers, locker inventories, assigned leases, and timestamped access logs with foreign key constraints.",
        metrics: "ACID transactions & referential integrity",
      },
    ],
    connections: [
      { from: "client", to: "auth", label: "HTTP POST / Authenticate" },
      { from: "auth", to: "controller", label: "Authorized Session" },
      { from: "controller", to: "db", label: "SQL Queries / Transactions" },
    ],
  },
  {
    id: "laundry-management",
    title: "Laundry Management System",
    subtitle: "Desktop Event-Driven & Subsystem Architecture",
    description: "Built for high-efficiency cashier operations with native Windows event handling, automatic receipt printing, and local data persistence.",
    tech: ["VB.NET", "Windows Forms", "ADO.NET"],
    nodes: [
      {
        id: "winforms",
        name: "Windows Forms UI",
        category: "UI Tier",
        description: "Native desktop event-driven interface designed for rapid order entry, garment tagging, and quick status lookups.",
        metrics: "Low latency native UI",
      },
      {
        id: "order_engine",
        name: "Order Processing Engine",
        category: "Business Tier",
        description: "Manages garment categorization, custom cleaning instructions, and status lifecycle (Received -> In Process -> Ready -> Collected).",
        metrics: "Lifecycle state machine",
      },
      {
        id: "billing",
        name: "Pricing & Billing Calculator",
        category: "Finance Tier",
        description: "Calculates itemized service fees, garment quantities, applicable discounts, and outstanding customer balances.",
        metrics: "Accurate real-time billing",
      },
      {
        id: "printing",
        name: "Thermal Invoice Subsystem",
        category: "Hardware I/O",
        description: "Direct Windows printer spooler integration generating print-ready thermal customer receipts and identification tags.",
        metrics: "Instant physical receipt generation",
      },
      {
        id: "data_store",
        name: "Relational Record Store",
        category: "Data Tier",
        description: "Structured database managed via ADO.NET ensuring reliable persistence for customer histories and sales ledgers.",
        metrics: "Safe local persistence",
      },
    ],
    connections: [
      { from: "winforms", to: "order_engine", label: "Order Events" },
      { from: "order_engine", to: "billing", label: "Calculate Totals" },
      { from: "billing", to: "printing", label: "Spool Invoice" },
      { from: "order_engine", to: "data_store", label: "ADO.NET Persistence" },
    ],
  },
  {
    id: "aura-platform",
    title: "AURA Video Platform",
    subtitle: "Distributed Full-Stack Streaming Architecture",
    description: "Modern modular architecture decoupling client-side media playback, high-concurrency API/WebSockets, and Python AI microservices.",
    tech: ["React", "Node.js", "Express", "MongoDB", "FastAPI", "Socket.IO"],
    nodes: [
      {
        id: "react_app",
        name: "React Modern SPA",
        category: "Frontend Client",
        description: "Component-driven frontend featuring adaptive HLS video playback, dark glassmorphism aesthetic, and IndexedDB offline caching.",
        metrics: "Adaptive bitrate streaming",
      },
      {
        id: "api_gateway",
        name: "Express REST & WebSocket Gateway",
        category: "Gateway Tier",
        description: "Central backend managing authentication, media metadata routing, and real-time Socket.IO live stream chat.",
        metrics: "Sub-100ms real-time chat latency",
      },
      {
        id: "ai_service",
        name: "FastAPI Recommendation Engine",
        category: "AI Microservice",
        description: "Python FastAPI service computing personalized content embeddings and real-time trending feeds.",
        metrics: "High-throughput asynchronous inference",
      },
      {
        id: "db_cluster",
        name: "MongoDB Document Cluster",
        category: "Data Tier",
        description: "High-throughput document store for user profiles, media catalog, watch histories, and engagement metrics.",
        metrics: "Flexible schema for rich media metadata",
      },
    ],
    connections: [
      { from: "react_app", to: "api_gateway", label: "REST APIs & WebSocket" },
      { from: "api_gateway", to: "ai_service", label: "Inference Requests" },
      { from: "api_gateway", to: "db_cluster", label: "Mongoose ODM CRUD" },
    ],
  },
];

// ─── NAVIGATION SECTIONS ───────────────────────────────────────────────────────
export const navSections = [
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "terminal", label: "Terminal" },
  { id: "architecture", label: "Architecture" },
  { id: "education", label: "Education" },
  { id: "recruiter", label: "Recruiter" },
  { id: "contact", label: "Contact" },
  { id: "resume", label: "Resume Studio", isRoute: true, path: "/resume" },
];

// ─── RESUME SECTIONS VISIBILITY ────────────────────────────────────────────────
export const resumeSections = {
  summary: true,
  contact: true,
  skills: true,
  projects: true,
  education: true,
  experience: true,
  certifications: true,
  achievements: true,
  languages: true,
};


