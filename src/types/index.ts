export interface ProjectHighlight {
  label: string;
  value: string;
}

export interface Project {
  id: string;
  title: string;
  tagline: string;
  description: string;
  screenshot: string;
  liveUrl: string;
  techStack: string[];
  highlights: ProjectHighlight[];
}

export interface SimulatorStep {
  step: number;
  image: string;
  highlight: { x: number; y: number; w: number; h: number };
  tooltip: string;
  tooltipPosition: "top" | "bottom" | "left" | "right";
}

export interface SkillCategory {
  category: string;
  skills: string[];
}
