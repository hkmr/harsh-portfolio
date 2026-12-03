export type Tone = "ui" | "api" | "warm";

export interface SkillGroup {
  title: string;
  tone: Tone;
  items: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  tone: Tone;
  points: string[];
}

export interface Project {
  title: string;
  metric: string;
  metricLabel: string;
  description: string;
  tags: string[];
  tone: Tone;
  wide?: boolean;
  link?: { label: string; href: string };
}

export interface EducationItem {
  degree: string;
  school: string;
  period: string;
  coursework: string;
  score: string;
}

export const profile = {
  name: "Harsh Kumar",
  initials: "HK",
  role: "Full-stack developer",
  yearsExperience: 4,
  email: "harshkmr991234@gmail.com",
  resumeFile: "/harsh-kumar.pdf",
  resumeFilename: "harsh-kumar.pdf",
  // Fill these in; the buttons only render when a URL is present.
  social: {
    linkedin: "",
    github: "",
  },
  openTo: ["Full-stack", "Java backend"],
  headline: "I build the interface and the API behind it.",
  intro:
    "Full-stack developer with 4+ years of experience shipping enterprise SaaS, including a high-security platform for an investment bank in Saudi Arabia. React and Next.js on the front, Node, NestJS and .NET behind it, and now adding Java Spring Boot.",
  about: [
    "I’m a developer who is comfortable on both sides of the network call. On the frontend I design component libraries, tune Core Web Vitals and build accessible, responsive interfaces. On the backend I build and integrate REST and GraphQL APIs, handle authentication, and ship through CI/CD on AWS and Docker.",
    "I mentor other developers, review code, take part in technical planning, and use AI coding assistants and LLM APIs to move faster without lowering the bar.",
  ],
  stack: {
    frontend: ["React", "Next.js", "TypeScript", "Redux"],
    backend: ["Node.js", "NestJS", ".NET", "REST", "GraphQL"],
    cloud: ["AWS", "Docker", "CI/CD"],
  },
  highlights: {
    pageLoadImprovement: "30%",
    appDownloads: "10,000+",
    seoGain: "50%",
  },
};

export const skills: SkillGroup[] = [
  { title: "Frontend", tone: "ui", items: ["React", "Next.js (SSR, SSG, CSR)", "TypeScript", "JavaScript (ES6+)", "Redux", "Tailwind CSS", "AG Grid", "HighCharts", "Webpack", "Vite"] },
  { title: "Backend", tone: "api", items: ["Node.js", "NestJS", ".NET", "Java", "REST APIs", "GraphQL", "OAuth"] },
  { title: "Mobile", tone: "warm", items: ["Flutter", "Dart", "Firebase Auth", "Firestore"] },
  { title: "Cloud and DevOps", tone: "ui", items: ["AWS", "Docker", "Jenkins", "CI/CD", "Git", "Vercel"] },
  { title: "Quality", tone: "api", items: ["Jest", "Lighthouse", "Core Web Vitals", "WCAG accessibility", "Design systems"] },
  { title: "AI tooling", tone: "warm", items: ["GitHub Copilot", "Cursor", "Claude", "LLM API integration", "Streaming chat UIs"] },
  { title: "Learning now", tone: "api", items: ["Spring Boot", "Spring Data JPA", "Spring Security", "Kafka", "Kubernetes"] },
];

export const experience: ExperienceItem[] = [
  {
    role: "Senior Software Engineer",
    company: "StatusNeo",
    period: "Sep 2025 – Jan 2026",
    tone: "ui",
    points: [
      "Architected and deployed a high-security enterprise SaaS application for a premier investment banking client in Saudi Arabia, meeting strict financial security standards.",
      "Built modular Next.js and React components that improved data-rendering performance and maintainability.",
    ],
  },
  {
    role: "Software Engineer",
    company: "HCAH",
    period: "Dec 2022 – Sep 2025",
    tone: "api",
    points: [
      "Led frontend architecture for an enterprise SaaS platform and cut initial page load time by 30% with code splitting and lazy loading.",
      "Built a reusable component library and design system that sped up feature delivery by 25%.",
      "Raised runtime performance by 20% using React.memo, useCallback and Lighthouse audits.",
      "Delivered WCAG-compliant responsive interfaces with 99% cross-device compatibility.",
    ],
  },
  {
    role: "Associate Technology L1",
    company: "Publicis Sapient",
    period: "Jan 2022 – Dec 2022",
    tone: "warm",
    points: [
      "Developed full-stack web applications in React, .NET and TypeScript, driving 15% growth in active user engagement.",
      "Refactored legacy code and fixed Redux state bottlenecks, cutting technical debt by 40%.",
    ],
  },
];

export const projects: Project[] = [
  {
    title: "Wallmob",
    metric: "10,000+",
    metricLabel: "Google Play downloads",
    description: "A cross-platform wallpaper app with real-time data sync and secure sign-in, built and released end to end.",
    tags: ["Flutter", "Firebase Auth", "Firestore"],
    tone: "ui",
    link: { label: "View on Google Play", href: "https://play.google.com/store/apps/details?id=org.infotechcenter.wallmob" },
  },
  {
    title: "Herons Pharmaceutical",
    metric: "+50%",
    metricLabel: "organic search ranking",
    description: "A mobile-first marketing site with server-side rendering, analytics and dynamic lead-capture forms that lifted qualified leads by 35%.",
    tags: ["Next.js", "NestJS", "SSR"],
    tone: "api",
    link: { label: "Visit the site", href: "https://www.heronspharmaceutical.com/" },
  },
  {
    title: "Enterprise SaaS platform",
    metric: "−30%",
    metricLabel: "initial page load",
    description: "Frontend architecture, a shared design system and accessibility work for a large client platform (private codebase).",
    tags: ["React", "Next.js", "TypeScript", "Redux"],
    tone: "warm",
    wide: true,
  },
];

export const education: EducationItem[] = [
  {
    degree: "Master of Computer Applications (MCA)",
    school: "Banaras Hindu University (BHU)",
    period: "Aug 2018 – Aug 2021",
    coursework: "DSA, DBMS, Web Technologies, Networking, Design Systems",
    score: "CGPA 8.74/10",
  },
];

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#experience", label: "Experience" },
  { href: "#projects", label: "Projects" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
];
