import type { DeskObjectId } from "@/store/useWorldStore";

export interface DeskObjectMeta {
  id: DeskObjectId;
  title: string;
  subtitle: string;
  navLabel: string;
  modelPath: string;
  position: [number, number, number];
  rotation: [number, number, number];
  scale: number;
  cameraPosition: [number, number, number];
  cameraTarget: [number, number, number];
  ringRadius: number;
}

export const DESK_OBJECTS: DeskObjectMeta[] = [
  {
    id: "book",
    title: "My Journey",
    subtitle: "Career & Experience",
    navLabel: "Experience",
    modelPath: "/models/book.glb",
    position: [-1.68, -0.66, -0.04],
    rotation: [0, 0.36, 0],
    scale: 0.82,
    cameraPosition: [-1.42, 0.16, 1.58],
    cameraTarget: [-1.68, -0.58, -0.04],
    ringRadius: 0.3,
  },
  {
    id: "macbook",
    title: "About Me",
    subtitle: "Professional Profile",
    navLabel: "About",
    modelPath: "/models/macbook-m2.glb",
    position: [-0.9, -0.66, -0.22],
    rotation: [0, 0.24, 0],
    scale: 0.92,
    cameraPosition: [-0.68, 0.16, 1.38],
    cameraTarget: [-0.9, -0.44, -0.22],
    ringRadius: 0.36,
  },
  {
    id: "imac",
    title: "My Projects",
    subtitle: "Innovative Solutions",
    navLabel: "Projects",
    modelPath: "/models/imac.glb",
    position: [0.18, -0.66, -0.58],
    rotation: [0, -0.04, 0],
    scale: 1.58,
    cameraPosition: [0.18, 0.34, 1.65],
    cameraTarget: [0.18, -0.1, -0.58],
    ringRadius: 0.52,
  },
  {
    id: "ipad",
    title: "Technology",
    subtitle: "My Skill Stack",
    navLabel: "Skills",
    modelPath: "/models/ipad-air.glb",
    position: [1.44, -0.66, -0.14],
    rotation: [0, -0.28, 0],
    scale: 0.86,
    cameraPosition: [1.22, 0.16, 1.5],
    cameraTarget: [1.44, -0.5, -0.14],
    ringRadius: 0.34,
  },
  {
    id: "iphone",
    title: "Contact",
    subtitle: "Let's Connect",
    navLabel: "Contact",
    modelPath: "/models/iphone-16.glb",
    position: [1.94, -0.66, 0.02],
    rotation: [0, -0.38, 0],
    scale: 0.88,
    cameraPosition: [1.66, 0.12, 1.58],
    cameraTarget: [1.94, -0.48, 0.02],
    ringRadius: 0.25,
  },
  {
    id: "cv",
    title: "Curriculum Vitae",
    subtitle: "Interactive Resume",
    navLabel: "CV",
    modelPath: "/models/cv-paper.glb",
    position: [0.92, -0.66, 0.24],
    rotation: [0, -0.18, 0],
    scale: 0.92,
    cameraPosition: [0.76, 0.18, 1.72],
    cameraTarget: [0.92, -0.58, 0.24],
    ringRadius: 0.26,
  },
];

export const DEFAULT_CAMERA = {
  position: [0, 1.18, 3.85] as [number, number, number],
  target: [0, 0.14, 0.1] as [number, number, number],
  fov: 38,
};

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  summary: string;
  highlights: string[];
}

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    role: "Founder | Product Builder",
    company: "INBI.cloud",
    location: "Asia · Remote",
    period: "Jun 2026 — Present",
    summary:
      "Founded and architected INBI.cloud — AI-powered Enterprise Resource Planning (ERP) platform connecting 6 purpose-built operational portals.",
    highlights: [
      "Architected 6 connected portals (HR, Supply Chain, Logistics, Finance, Partner Network & Executive BI) on a unified operational backbone with live cross-team sync",
      "Implemented AI-powered document automation for invoices, delivery slips, RFQs, and supplier quotes with human-in-the-loop verification",
      "Built Conversational Business Intelligence for natural-language ERP querying alongside role-based enterprise security and high-concurrency database models",
    ],
  },
  {
    role: "Full Stack Developer",
    company: "CST - CyberSapient Technologies Pvt Ltd",
    location: "Kerala, India · Full-time",
    period: "Feb 2025 — May 2026",
    summary:
      "Developed core modules and multi-role dashboards for an AI-powered recruitment SaaS using Next.js, TypeScript, and Supabase/PostgreSQL.",
    highlights: [
      "Built real-time AI voice interviews using LiveKit, Deepgram, ElevenLabs, and LLMs for HR and technical screening",
      "Implemented Gemini-based test generation, automated evaluation, learning roadmaps, and resume-to-job matching",
      "Added webcam-based assessment monitoring with MediaPipe",
    ],
  },
  {
    role: "ERP & IT Support Executive",
    company: "Special Equipment Supplies LLC",
    location: "Abu Dhabi, UAE",
    period: "Apr 2014 — Apr 2022",
    summary:
      "Managed procurement operations for Oil & Gas and EPC projects while training and supporting staff on ERP workflows and IT systems.",
    highlights: [
      "Managed procurement for Oil & Gas and EPC projects, including quotation comparison, purchase orders, and vendor communication",
      "Trained and supported staff on Orchid ERP procurement and sales workflows",
      "Prepared ADNOC tender quotations through the Ariba portal and handled basic IT support",
    ],
  },
];

export const ABOUT_DATA = {
  name: "Mohamed Shabeel Ashraf",
  title: "Full-Stack AI Developer | Aspiring Forward Deployed Engineer",
  tagline:
    "Understanding business problems. Building practical software solutions.",
  bio: "I am a Full-Stack AI Developer with 2 years of experience building production web applications, including an AI recruitment SaaS and INBI.cloud, a multi-tenant ERP platform. My background also includes 6 years in procurement, ERP training, and IT support, which helps me turn real business workflows into practical software. Currently learning Python and looking for Forward Deployed Engineer opportunities.",
  stats: [
    { label: "Years Software & AI", value: "2+" },
    { label: "Years ERP & Procurement", value: "6+" },
    { label: "Based", value: "UAE" },
    { label: "Now", value: "Available" },
  ],
  keySkills: [
    "Next.js & TypeScript",
    "NestJS & Node.js",
    "PostgreSQL & Drizzle ORM",
    "Google Gemini & RAG",
    "AI Agents",
    "Python (Learning)",
  ],
  focusAreas: [
    "Multi-tenant SaaS & ERP Architecture",
    "AI Agents, Voice AI & RAG Pipelines",
    "Interactive Web & 3D Product Experiences",
    "Scalable TypeScript, Next.js & PostgreSQL",
  ],
  locations: "Kerala, India  →  Abu Dhabi / Dubai, UAE",
};

export interface ProjectItem {
  id: string;
  name: string;
  category: string;
  tagline: string;
  description: string;
  impact: string[];
  stack: string[];
  accentColor: string;
  demoUrl?: string;
  logoUrl?: string;
}

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "inbi-cloud",
    name: "INBI.cloud",
    category: "AI-Powered ERP Solution",
    tagline:
      "AI-powered ERP connecting 6 purpose-built operational portals on one backbone.",
    description:
      "Comprehensive ERP platform structured around 6 purpose-built portals (HR, Supply Chain, Logistics, Finance, Partner Network, and Executive BI) with conversational BI and AI-powered document automation.",
    impact: [
      "6 Purpose-Built Portals with live Socket.IO cross-team synchronization & RBAC",
      "Conversational Business Intelligence to query live ERP data in plain English",
      "AI-powered extraction from invoices, delivery slips, RFQs & supplier quotes",
    ],
    stack: [
      "Next.js",
      "TypeScript",
      "NestJS",
      "PostgreSQL",
      "Drizzle ORM",
      "Socket.IO",
      "Google Gemini",
    ],
    accentColor: "#64D2FF",
    demoUrl: "https://www.inbi.cloud/",
    logoUrl: "/image/project-logo/inbi-single.png",
  },
  {
    id: "gamma-fleet",
    name: "Fleet & Operations",
    category: "Operational Prototype",
    tagline:
      "Driver allocation, vehicle inspections, fuel tracking, and equipment management.",
    description:
      "Turned an engineering company's operational challenges and requirements into an interactive prototype covering driver allocation, compliance inspections, fuel cost analytics, and equipment utilization.",
    impact: [
      "Streamlined driver allocation & vehicle dispatch across active operations",
      "Structured vehicle inspection checklists & compliance tracking",
      "Fuel consumption monitoring & centralized equipment maintenance visibility",
    ],
    stack: ["Prototype", "Fleet Ops", "Workflows", "UI / UX"],
    accentColor: "#5AC8FA",
  },
];

export interface SkillGroup {
  category: string;
  items: { name: string; level: string }[];
}

export const SKILLS_DATA: SkillGroup[] = [
  {
    category: "Languages",
    items: [
      { name: "TypeScript", level: "Core" },
      { name: "JavaScript", level: "Core" },
    ],
  },
  {
    category: "Frontend",
    items: [
      { name: "Next.js", level: "Core" },
      { name: "React", level: "Core" },
      { name: "Tailwind CSS", level: "Core" },
      { name: "shadcn/ui", level: "UI" },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Node.js", level: "Core" },
      { name: "NestJS", level: "Core" },
      { name: "REST APIs", level: "Core" },
    ],
  },
  {
    category: "Databases & ORM",
    items: [
      { name: "PostgreSQL", level: "Core" },
      { name: "Supabase", level: "Core" },
      { name: "Drizzle ORM", level: "Core" },
    ],
  },
  {
    category: "AI",
    items: [
      { name: "Google Gemini", level: "AI" },
      { name: "OpenAI", level: "AI" },
      { name: "LLM integration", level: "AI" },
      { name: "RAG", level: "AI" },
      { name: "AI agents", level: "AI" },
    ],
  },
  {
    category: "Real-Time",
    items: [
      { name: "WebSockets", level: "Realtime" },
      { name: "Socket.IO", level: "Realtime" },
      { name: "WebRTC", level: "Realtime" },
      { name: "LiveKit", level: "Realtime" },
    ],
  },
  {
    category: "Infrastructure & Testing",
    items: [
      { name: "AWS EC2", level: "Infra" },
      { name: "Docker", level: "Infra" },
      { name: "GitHub Actions", level: "CI/CD" },
      { name: "PM2", level: "Infra" },
      { name: "Vercel", level: "Cloud" },
      { name: "Jest", level: "Testing" },
    ],
  },
  {
    category: "Currently Learning",
    items: [{ name: "Python", level: "Learning" }],
  },
];

export const CONTACT_DATA = {
  email: "shabeel.ashraf88@gmail.com",
  location: "UAE & Kerala, India",
  availability:
    "Based in UAE (all Emirates) — open to on-site, hybrid, and remote Full-Stack & AI Engineering roles.",
  links: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/mohamed-shabeel-ashraf/",
      handle: "in/mohamed-shabeel-ashraf",
    },
    {
      label: "GitHub",
      href: "https://github.com/shabeelashraf5",
      handle: "github.com/shabeelashraf5",
    },
    {
      label: "Email",
      href: "mailto:shabeel.ashraf88@gmail.com",
      handle: "shabeel.ashraf88@gmail.com",
    },
  ],
};
