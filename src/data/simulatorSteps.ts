import { SimulatorStep } from "../types";

export const simulatorSteps: Record<string, SimulatorStep[]> = {
  "creeno-ats": [
    {
      step: 1,
      image: "/screenshots/creeno-dashboard.png",
      highlight: { x: 5, y: 10, w: 90, h: 40 },
      tooltip: "Role-based dashboard — recruiters and managers see different metrics and actions tailored to their workflow.",
      tooltipPosition: "bottom",
    },
    {
      step: 2,
      image: "/screenshots/creeno-jobs.png",
      highlight: { x: 10, y: 15, w: 80, h: 50 },
      tooltip: "Job management module — create, track, and manage job postings with status workflows and client association.",
      tooltipPosition: "bottom",
    },
    {
      step: 3,
      image: "/screenshots/creeno-candidates.png",
      highlight: { x: 10, y: 20, w: 80, h: 45 },
      tooltip: "Candidate tracking with resume parsing powered by Apache Tika. Search across candidates using Elasticsearch.",
      tooltipPosition: "bottom",
    },
    {
      step: 4,
      image: "/screenshots/creeno-submissions.png",
      highlight: { x: 10, y: 15, w: 80, h: 55 },
      tooltip: "Submissions pipeline — track candidate-to-job submissions through interview stages with real-time WebSocket updates.",
      tooltipPosition: "bottom",
    },
  ],
  "dev-radar": [
    {
      step: 1,
      image: "/screenshots/devradar-feed.png",
      highlight: { x: 5, y: 10, w: 90, h: 45 },
      tooltip: "Curated feed — trending items ingested from HackerNews, GitHub Trending, and GitHub Security Advisories.",
      tooltipPosition: "bottom",
    },
    {
      step: 2,
      image: "/screenshots/devradar-radar.png",
      highlight: { x: 10, y: 15, w: 80, h: 50 },
      tooltip: "AI-generated radar — Claude Sonnet analyzes trends and creates themed collections personalized to your interests.",
      tooltipPosition: "bottom",
    },
    {
      step: 3,
      image: "/screenshots/devradar-streaming.png",
      highlight: { x: 10, y: 20, w: 80, h: 45 },
      tooltip: "Real-time SSE streaming — watch the AI build your radar live with a multi-turn agent orchestration loop.",
      tooltipPosition: "bottom",
    },
    {
      step: 4,
      image: "/screenshots/devradar-cve.png",
      highlight: { x: 10, y: 15, w: 80, h: 55 },
      tooltip: "CVE auto-fix — GitHub OAuth integration lets the app propose pull requests to fix security vulnerabilities automatically.",
      tooltipPosition: "bottom",
    },
  ],
};
