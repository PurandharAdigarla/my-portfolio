import { Project, SkillCategory } from "../types";

export const projects: Project[] = [
  {
    id: "are",
    title: "ARE",
    tagline: "AI-powered Applicant Tracking System for recruitment agencies",
    description:
      "Multi-tenant ATS with two AI agents — a Matching Agent that ranks candidates using pgvector embeddings + Gemini LLM scoring, and a Screening Agent that conducts adaptive 10-question interviews via LangGraph. Includes a white-labeled candidate portal, role-based access control, and real-time WebSocket updates.",
    screenshot: "/screenshots/are-overview.png",
    liveUrl: "https://are-414645578716.us-central1.run.app",
    techStack: [
      "React",
      "Spring Boot",
      "PostgreSQL",
      "pgvector",
      "Python",
      "FastAPI",
      "LangGraph",
      "Gemini",
    ],
    highlights: [
      { label: "Modules", value: "7" },
      { label: "AI Agents", value: "2" },
      { label: "Access Control", value: "RBAC" },
    ],
  },
  {
    id: "dev-radar",
    title: "Dev Radar",
    tagline: "AI-powered developer intelligence platform",
    description:
      "Ingests trending content from HackerNews, GitHub Trending, and GitHub Security Advisories. Uses Gemini 2.5 Flash with agentic tool-calling to generate personalized radars — curated theme collections based on developer interests. Integrates GitHub OAuth to scan repos, detect CVEs, and auto-propose fix PRs. Real-time SSE streaming via Redis Pub/Sub.",
    screenshot: "/screenshots/devradar-overview.png",
    liveUrl: "https://devradar-414645578716.us-central1.run.app",
    techStack: [
      "React",
      "Spring Boot",
      "MySQL",
      "Redis",
      "Gemini AI",
      "GitHub OAuth",
      "SSE",
    ],
    highlights: [
      { label: "Sources", value: "3" },
      { label: "AI", value: "Gemini Flash" },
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
