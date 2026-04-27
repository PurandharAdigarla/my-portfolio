import { Project } from "../../types";
import "./ProjectSection.css";

interface ProjectSectionProps {
  project: Project;
  onStartSimulation: (projectId: string) => void;
}

export default function ProjectSection({ project, onStartSimulation }: ProjectSectionProps) {
  return (
    <article className="project">
      <div className="project__header">
        <div className="project__info">
          <h3 className="project__name">{project.title}</h3>
          <p className="project__tagline">{project.tagline}</p>
        </div>
        <div className="project__highlights">
          {project.highlights.map((h) => (
            <div key={h.label} className="project__highlight">
              <span className="project__highlight-value">{h.value}</span>
              <span className="project__highlight-label">{h.label}</span>
            </div>
          ))}
        </div>
      </div>

      <p className="project__description">{project.description}</p>

      <div className="project__footer">
        <span className="project__stack">{project.techStack.join(", ")}</span>
        <div className="project__actions">
          <a
            className="project__live-link"
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Live App &nearr;
          </a>
          <button
            className="project__demo-btn"
            onClick={() => onStartSimulation(project.id)}
          >
            Interactive Demo
            <span className="project__demo-arrow">&rarr;</span>
          </button>
        </div>
      </div>
    </article>
  );
}
