import { SimulatorStep } from "../types";

export const simulatorSteps: Record<string, SimulatorStep[]> = {
  are: [
    {
      step: 1,
      image: "/screenshots/are-01-dashboard.png",
      highlight: { x: 8, y: 50, w: 90, h: 15 },
      tooltip:
        "Live recruitment KPIs — open jobs, submission volume, placements, and active candidates with per-recruiter conversion rates.",
      tooltipPosition: "bottom",
    },
    {
      step: 2,
      image: "/screenshots/are-02-job-detail.png",
      highlight: { x: 7, y: 10, w: 60, h: 50 },
      tooltip:
        "Structured job profiles with requirements, budget, and target dates — this data feeds the AI Matching Agent for candidate scoring.",
      tooltipPosition: "right",
    },
    {
      step: 3,
      image: "/screenshots/are-03-candidate.png",
      highlight: { x: 8, y: 38, w: 25, h: 12 },
      tooltip:
        "One-click AI actions on every candidate — submit to a job or trigger an adaptive AI screening interview directly from the profile.",
      tooltipPosition: "right",
    },
    {
      step: 4,
      image: "/screenshots/are-04-submissions.png",
      highlight: { x: 7, y: 18, w: 60, h: 8 },
      tooltip:
        "End-to-end pipeline tracking candidates through Submitted, Screening, Interview, Offered, and Joined stages with enforced transitions.",
      tooltipPosition: "bottom",
    },
    {
      step: 5,
      image: "/screenshots/are-05-screening-welcome.png",
      highlight: { x: 25, y: 13, w: 30, h: 30 },
      tooltip:
        "White-labeled candidate portal — a separate public-facing app with agency branding where candidates complete AI screening interviews.",
      tooltipPosition: "bottom",
    },
    {
      step: 6,
      image: "/screenshots/are-06-screening-answer.png",
      highlight: { x: 30, y: 30, w: 27, h: 23 },
      tooltip:
        "Text-based interview — candidates answer at their own pace. The AI evaluates each response and adapts follow-up questions.",
      tooltipPosition: "bottom",
    },
    {
      step: 7,
      image: "/screenshots/are-07-screening-adaptive.png",
      highlight: { x: 30, y: 17, w: 27, h: 25 },
      tooltip:
        "Adaptive follow-up — the AI references the candidate's previous answer about microservices to probe deeper into their experience.",
      tooltipPosition: "bottom",
    },
    {
      step: 8,
      image: "/screenshots/are-08-user-management.png",
      highlight: { x: 53, y: 37, w: 14, h: 55 },
      tooltip:
        "Four permission levels — Admin, Manager, Team Lead, and Recruiter — with tenant-scoped authorization and granular feature access.",
      tooltipPosition: "left",
    },
  ],
  "dev-radar": [
    {
      step: 1,
      image: "/screenshots/devradar-01-landing.png",
      highlight: { x: 15, y: 13, w: 50, h: 30 },
      tooltip:
        "Dev Radar scans your repos, matches CVEs against your dependency tree, and opens fix PRs — all in one weekly radar.",
      tooltipPosition: "right",
    },
    {
      step: 2,
      image: "/screenshots/devradar-02-onboarding.png",
      highlight: { x: 28, y: 22, w: 50, h: 6 },
      tooltip:
        "Guided onboarding scans your GitHub repos to auto-detect languages, frameworks, and topics — no manual setup needed.",
      tooltipPosition: "bottom",
    },
    {
      step: 3,
      image: "/screenshots/devradar-03-interests.png",
      highlight: { x: 12, y: 22, w: 78, h: 45 },
      tooltip:
        "Curate your radar from 50+ technology tags across Languages, Frameworks, Databases, DevOps, and Security categories.",
      tooltipPosition: "top",
    },
    {
      step: 4,
      image: "/screenshots/devradar-04-streaming.png",
      highlight: { x: 22, y: 22, w: 55, h: 8 },
      tooltip:
        "Real-time Server-Sent Events streaming — watch the Gemini AI agent search, score, and curate themes live with skeleton loading.",
      tooltipPosition: "bottom",
    },
    {
      step: 5,
      image: "/screenshots/devradar-05-radar-complete.png",
      highlight: { x: 22, y: 30, w: 55, h: 50 },
      tooltip:
        "Themed radar sections with AI-curated summaries, source attribution badges, engagement tracking, and one-click sharing.",
      tooltipPosition: "right",
    },
    {
      step: 6,
      image: "/screenshots/devradar-06-radar-cve.png",
      highlight: { x: 8, y: 70, w: 55, h: 25 },
      tooltip:
        "Security advisories get red CRITICAL CVE highlights — GHSA-sourced vulnerabilities with severity indicators and actionable remediation.",
      tooltipPosition: "top",
    },
    {
      step: 7,
      image: "/screenshots/devradar-07-radar-list.png",
      highlight: { x: 80, y: 15, w: 18, h: 8 },
      tooltip:
        "One-click radar generation triggers an agentic AI pipeline — track token usage, generation time, and theme counts per radar.",
      tooltipPosition: "left",
    },
    {
      step: 8,
      image: "/screenshots/devradar-08-observability.png",
      highlight: { x: 8, y: 18, w: 85, h: 55 },
      tooltip:
        "Public observability dashboard — real-time Micrometer metrics with request counts, latency percentiles, token tracking, and trend charts.",
      tooltipPosition: "bottom",
    },
    {
      step: 9,
      image: "/screenshots/devradar-09-teams.png",
      highlight: { x: 22, y: 25, w: 55, h: 35 },
      tooltip:
        "Team collaboration — create teams, invite members by email, assign roles (Owner/Admin/Member), and generate shared radars.",
      tooltipPosition: "bottom",
    },
  ],
};
