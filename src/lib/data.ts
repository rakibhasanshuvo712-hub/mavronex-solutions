export const COMPANY = {
  name: "MavroNex Solutions",
  shortName: "MavroNex",
  tagline: "Engineering Tomorrow's Digital Products",
  location: "Savar, Dhaka, Bangladesh",
  email: "rakibhasanshuvo712@gmail.com",
  facebook: "https://www.facebook.com/profile.php?id=61596866216684",
  voiceUrl: "https://mavronex-voice.vercel.app/",
  siteSasthoUrl: "https://sitesastho.vercel.app/",
  github: "https://github.com/rakibhasanshuvo712-hub/mavronex-solutions",
  availability: "Open for Q1 2027 Projects",
};

export const TECH_STACK = [
  "Next.js",
  "React",
  "TypeScript",
  "Node.js",
  "Express",
  "MongoDB",
  "Supabase",
  "PostgreSQL",
  "Tailwind CSS",
  "Kotlin",
  "Python & AI/ML",
  "BetterAuth",
  "Vercel Cloud",
  "REST APIs",
];

export const STATS = [
  {
    value: "8+",
    label: "Flagship Products Shipped",
    detail: "Web, AI/ML, SaaS & Mobile",
  },
  {
    value: "64",
    label: "Districts Reached",
    detail: "Via AgroChrono BD analytics",
  },
  {
    value: "2026",
    label: "NASA Space Apps",
    detail: "TerraPulse AI Team Project",
  },
  {
    value: "100%",
    label: "Founder-Led Delivery",
    detail: "Direct CEO & CTO involvement",
  },
];

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  tags: string[];
  accent: "cyan" | "indigo" | "emerald" | "violet";
  span?: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: "fullstack",
    title: "Full-Stack Web & SaaS",
    description:
      "Production-grade applications built with Next.js, React, TypeScript, and Node.js — engineered for speed, security, and effortless scaling.",
    tags: ["Next.js", "TypeScript", "Node.js", "SaaS"],
    accent: "cyan",
    span: "md:col-span-2",
  },
  {
    id: "ai-data",
    title: "AI, ML & Data Platforms",
    description:
      "From climate trend explorers to anomaly-detecting agri-tech dashboards, we turn complex datasets into calm, actionable intelligence.",
    tags: ["AI / ML", "Data Viz", "Predictive Models"],
    accent: "indigo",
  },
  {
    id: "mobile",
    title: "Mobile & Android Apps",
    description:
      "Fast, resilient native Android applications in Kotlin and mobile-first progressive web apps tailored for real-world connectivity.",
    tags: ["Kotlin", "Android", "PWA"],
    accent: "violet",
  },
  {
    id: "commerce",
    title: "E-Commerce & Booking Engines",
    description:
      "Reliable marketplaces, inventory management, date-based availability checks, and server-validated quotes built for conversion.",
    tags: ["Marketplaces", "Booking APIs", "Payments"],
    accent: "emerald",
    span: "md:col-span-2",
  },
  {
    id: "design",
    title: "Product Design & UX Systems",
    description:
      "Clean, accessible interfaces with thoughtful empty states, smooth motion choreography, and responsive design systems that feel finished.",
    tags: ["UI/UX", "Design Systems", "Accessibility"],
    accent: "cyan",
  },
  {
    id: "cloud",
    title: "APIs, Databases & Cloud Ops",
    description:
      "Clean MongoDB and PostgreSQL/Supabase schemas, authentication flows with BetterAuth, and zero-downtime CI/CD deployment on Vercel.",
    tags: ["MongoDB", "Supabase", "Vercel"],
    accent: "indigo",
  },
];

export type ProjectCategory = "All" | "Web & SaaS" | "AI & Data" | "Mobile & Tools";

export interface ProjectItem {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, "All">;
  summary: string;
  stack: string[];
  badge: string;
  liveUrl?: string;
  repoUrl?: string;
  gradient: string;
  metrics?: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: "mavronex-voice",
    title: "MavroNex Voice AI",
    category: "AI & Data",
    summary:
      "Bilingual AI voice assistant (English & Bangla) where visitors can speak directly to learn about MavroNex Solutions, our founders, services, and projects using 96kbps neural voices.",
    stack: ["Voice AI", "Next.js", "English & Bangla", "Neural TTS"],
    badge: "Live Voice AI",
    liveUrl: "https://mavronex-voice.vercel.app/",
    gradient: "from-cobalt/20 via-indigo-500/10 to-transparent",
    metrics: "EN-US & BN-BD",
  },
  {
    id: "sitesastho",
    title: "SiteSastho",
    category: "Web & SaaS",
    summary:
      "Free website health checker by MavroNex Solutions that audits PageSpeed, mobile responsiveness, UX & layout, broken links, runtime errors, HTTPS, and SEO — delivering a clear 10-point report in seconds.",
    stack: ["Next.js", "TypeScript", "SEO & Audits", "PageSpeed"],
    badge: "Free Tool • Live",
    liveUrl: "https://sitesastho.vercel.app/",
    repoUrl: "https://github.com/rakibhasanshuvo712-hub/web-doctor",
    gradient: "from-emeraldBrand/20 via-cobalt/10 to-transparent",
    metrics: "10-point health audit",
  },
  {
    id: "agrochrono",
    title: "AgroChrono BD",
    category: "AI & Data",
    summary:
      "AI/ML-powered crop calendar assessment platform covering all 64 districts of Bangladesh with reliability scoring, anomaly detection, weather insights, and bilingual Bangla–English support.",
    stack: ["AI/ML", "JavaScript", "Weather API", "Vercel"],
    badge: "AgriTech • AI",
    liveUrl: "https://agrochronobd-sigma.vercel.app/",
    repoUrl: "https://github.com/meherin02/AgroChrono_BD",
    gradient: "from-emerald-500/20 via-cyan-500/10 to-transparent",
    metrics: "64 districts covered",
  },
  {
    id: "terrapulse",
    title: "TerraPulse AI",
    category: "AI & Data",
    summary:
      "Built for the NASA Space Apps Challenge 2026 with Team Neurastra. An environmental trend explorer analyzing 43+ years of NASA POWER temperature and precipitation data across Bangladesh.",
    stack: ["React", "Vite", "Recharts", "NASA POWER"],
    badge: "NASA Space Apps",
    liveUrl: "https://terrapulseai.vercel.app",
    repoUrl: "https://github.com/meherin02/TerrapulseAI_TeamNeurastra",
    gradient: "from-cyan-500/20 via-indigo-500/10 to-transparent",
    metrics: "1981–2024 climate data",
  },
  {
    id: "mavroflow",
    title: "MavroFlow",
    category: "Web & SaaS",
    summary:
      "Our internal SaaS builder and workflow automation foundation engineered in TypeScript to accelerate full-stack product delivery and client workspace launches.",
    stack: ["TypeScript", "Next.js", "SaaS Architecture"],
    badge: "MavroNex Core",
    repoUrl: "https://github.com/rakibhasanshuvo712-hub/mavroflow-saas-maker",
    gradient: "from-indigo-500/25 via-violet-500/10 to-transparent",
    metrics: "In active development",
  },
  {
    id: "bazardor",
    title: "BazarDor",
    category: "Web & SaaS",
    summary:
      "A Bangla grocery price tracker helping everyday shoppers compare minimum, maximum, and average commodity prices across local markets with Google/GitHub sign-in.",
    stack: ["Next.js", "TypeScript", "Supabase", "BetterAuth"],
    badge: "FinTech / Retail",
    liveUrl: "https://b14-assignment7-meherin.vercel.app/",
    repoUrl: "https://github.com/meherin02/b14_assignment7_meherin",
    gradient: "from-amber-500/15 via-cyan-500/10 to-transparent",
    metrics: "Live market tracking",
  },
  {
    id: "caresync",
    title: "CareSync",
    category: "Web & SaaS",
    summary:
      "Full-stack healthcare coordination platform with dedicated TypeScript frontend and backend services focused on reliable patient workflows and clean data modeling.",
    stack: ["TypeScript", "Full-Stack API", "Modern Web"],
    badge: "HealthTech",
    repoUrl: "https://github.com/rakibhasanshuvo712-hub/caresync-frontend",
    gradient: "from-sky-500/20 via-indigo-500/10 to-transparent",
    metrics: "Client + Server architecture",
  },
  {
    id: "gearharbor",
    title: "GearHarbor",
    category: "Web & SaaS",
    summary:
      "Modern rental booking platform featuring date-based availability checks, server-calculated quotes, saved items, dark mode, and mobile-first reservation validation.",
    stack: ["TypeScript", "Next.js", "Node.js", "REST API"],
    badge: "Booking Engine",
    liveUrl: "https://gearharbor-client.vercel.app",
    repoUrl: "https://github.com/meherin02/client_a9",
    gradient: "from-violet-500/20 via-cyan-500/10 to-transparent",
    metrics: "Server-validated quotes",
  },
  {
    id: "community-events",
    title: "Community Events",
    category: "Web & SaaS",
    summary:
      "Platform for discovering, creating, and managing local volunteering initiatives with BetterAuth authentication, protected routes, search, and category filters.",
    stack: ["Next.js", "Express", "MongoDB", "BetterAuth"],
    badge: "Civic Tech",
    liveUrl: "https://communityevents-mauve.vercel.app/",
    repoUrl: "https://github.com/meherin02/b14_a8_client_meherin",
    gradient: "from-teal-500/20 via-indigo-500/10 to-transparent",
    metrics: "Full auth & CRUD",
  },
  {
    id: "banglacli",
    title: "BanglaCLI",
    category: "Mobile & Tools",
    summary:
      "Open-source TypeScript developer command-line tool designed for the Bangladeshi developer ecosystem — cleanly packaged, lightweight, and community-backed.",
    stack: ["TypeScript", "Node.js", "CLI Tooling"],
    badge: "Open Source • 4★",
    repoUrl: "https://github.com/rakibhasanshuvo712-hub/banglacli",
    gradient: "from-cyan-500/20 via-emerald-500/10 to-transparent",
    metrics: "Developer tooling",
  },
];

export const PROCESS_STEPS = [
  {
    number: "01",
    title: "Discovery & Scope",
    description:
      "We align directly with you to clarify business goals, user workflows, technical constraints, and the fastest path to a high-impact launch.",
  },
  {
    number: "02",
    title: "Architecture & Design",
    description:
      "Data schemas, API contracts, and responsive UI systems are mapped cleanly before writing production code — eliminating costly rework.",
  },
  {
    number: "03",
    title: "Agile Engineering",
    description:
      "Founder-led full-stack sprints deliver testable previews every week, complete with loading/empty/error states and strict TypeScript quality.",
  },
  {
    number: "04",
    title: "Launch & Scale",
    description:
      "Production deployment, performance tuning, documentation, and ongoing support to help your product grow smoothly from MVP to scale.",
  },
];

export const FOUNDERS = [
  {
    name: "Meherin Jahan",
    role: "Co-Founder & Chief Executive Officer",
    shortRole: "CEO",
    avatar: "https://avatars.githubusercontent.com/u/156429816?v=4",
    bio: "Full-stack MERN developer and Computer Science & Engineering student leading product strategy, client experience, and interface craft at MavroNex Solutions. Passionate about turning everyday problems into calm, dependable software.",
    specialties: ["Product Strategy", "React & Next.js", "Supabase & MongoDB", "UI Craft"],
    portfolio: "https://portfoliomeherin.vercel.app/",
    github: "https://github.com/meherin02",
    linkedin: "https://www.linkedin.com/in/meherin-jahan",
    accent: "cyan" as const,
  },
  {
    name: "Rakib Hasan Shuvo",
    role: "Co-Founder & Chief Technology Officer",
    shortRole: "CTO",
    avatar: "https://avatars.githubusercontent.com/u/298259481?v=4",
    bio: "Software engineer and Computer Science & Engineering student spearheading system architecture, backend engineering, mobile apps, and developer tooling at MavroNex Solutions — building scalable foundations from Dhaka for the world.",
    specialties: ["System Architecture", "TypeScript & Node.js", "Kotlin / Android", "SaaS Platforms"],
    portfolio: "https://rakibhasanshuvo712-hub.github.io/portfolio/",
    github: "https://github.com/rakibhasanshuvo712-hub",
    email: "mailto:rakibhasanshuvo712@gmail.com",
    accent: "indigo" as const,
  },
];
