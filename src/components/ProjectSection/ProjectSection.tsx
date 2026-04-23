import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Project } from "../../types";
import "./ProjectSection.css";

interface ProjectSectionProps {
  project: Project;
  onStartSimulation: (projectId: string) => void;
}

export default function ProjectSection({ project, onStartSimulation }: ProjectSectionProps) {
  const sectionRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const titleOpacity = useTransform(scrollYProgress, [0.1, 0.25], [0, 1]);
  const titleY = useTransform(scrollYProgress, [0.1, 0.25], [60, 0]);

  const screenshotOpacity = useTransform(scrollYProgress, [0.2, 0.35], [0, 1]);
  const screenshotScale = useTransform(scrollYProgress, [0.2, 0.35], [0.9, 1]);

  const badgesOpacity = useTransform(scrollYProgress, [0.35, 0.45], [0, 1]);
  const badgesY = useTransform(scrollYProgress, [0.35, 0.45], [30, 0]);

  const highlightsOpacity = useTransform(scrollYProgress, [0.45, 0.55], [0, 1]);

  const ctaOpacity = useTransform(scrollYProgress, [0.55, 0.65], [0, 1]);
  const ctaY = useTransform(scrollYProgress, [0.55, 0.65], [20, 0]);

  return (
    <section className="project-section" ref={sectionRef}>
      <div className="project-section__sticky">
        <motion.div className="project-section__header" style={{ opacity: titleOpacity, y: titleY }}>
          <h2 className="project-section__title">{project.title}</h2>
          <p className="project-section__tagline">{project.tagline}</p>
        </motion.div>

        <motion.div
          className="project-section__screenshot-wrapper"
          style={{ opacity: screenshotOpacity, scale: screenshotScale }}
        >
          <img
            className="project-section__screenshot"
            src={project.screenshot}
            alt={`${project.title} screenshot`}
          />
        </motion.div>

        <motion.div className="project-section__badges" style={{ opacity: badgesOpacity, y: badgesY }}>
          {project.techStack.map((tech) => (
            <span key={tech} className="project-section__badge">
              {tech}
            </span>
          ))}
        </motion.div>

        <motion.div className="project-section__highlights" style={{ opacity: highlightsOpacity }}>
          {project.highlights.map((h) => (
            <div key={h.label} className="project-section__highlight">
              <span className="project-section__highlight-value">{h.value}</span>
              <span className="project-section__highlight-label">{h.label}</span>
            </div>
          ))}
        </motion.div>

        <motion.button
          className="project-section__cta"
          style={{ opacity: ctaOpacity, y: ctaY }}
          onClick={() => onStartSimulation(project.id)}
        >
          Start Simulation
        </motion.button>
      </div>
    </section>
  );
}
