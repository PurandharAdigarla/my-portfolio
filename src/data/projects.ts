import { Project, SkillCategory } from "../types";

export const projects: Project[] = [
  {
    id: "creeno-ats",
    title: "Creeno ATS",
    tagline: "Internal recruitment operations platform",
    description:
      "Centralized job management, candidate tracking, and client relationships for an IT staffing agency. Replaced scattered CSV-based processes with a unified platform featuring role-based dashboards, real-time notifications, and AI-powered matching.",
    screenshot: "/screenshots/creeno-overview.png",
    techStack: [
      "React",
      "Spring Boot",
      "MySQL",
      "Elasticsearch",
      "MinIO",
      "Spring AI",
      "WebSocket",
    ],
    highlights: [
      { label: "Modules", value: "7" },
      { label: "Real-time", value: "WebSocket" },
      { label: "AI", value: "Candidate Matching" },
    ],
  },
  {
    id: "dev-radar",
    title: "Dev Radar",
    tagline: "AI-powered developer content curation",
    description:
      "Ingests trending content from HackerNews, GitHub Trending, and GitHub Security Advisories. Uses Claude to generate personalized radars — curated theme collections based on developer interests. Integrates GitHub OAuth to auto-propose CVE fix PRs.",
    screenshot: "/screenshots/devradar-overview.png",
    techStack: [
      "React",
      "Spring Boot",
      "MySQL",
      "Redis",
      "Anthropic API",
      "GitHub OAuth",
      "SSE",
    ],
    highlights: [
      { label: "Sources", value: "3" },
      { label: "AI", value: "Claude Sonnet" },
      { label: "Streaming", value: "SSE" },
    ],
  },
];

export const skillCategories: SkillCategory[] = [
  { category: "Frontend", skills: ["React", "TypeScript", "Redux Toolkit", "Material UI"] },
  { category: "Backend", skills: ["Java", "Spring Boot", "Spring Security", "Spring Data JPA"] },
  { category: "Database", skills: ["MySQL", "Redis", "Elasticsearch"] },
  { category: "Infrastructure", skills: ["MinIO", "Docker", "GCloud"] },
  { category: "AI / Integration", skills: ["Anthropic API", "Spring AI", "GitHub OAuth", "WebSocket"] },
];
