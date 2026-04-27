import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import ProjectSection from "./components/ProjectSection/ProjectSection";
import Simulator from "./components/Simulator/Simulator";
import Skills from "./components/Skills/Skills";
import Contact from "./components/Contact/Contact";
import { projects } from "./data/projects";
import { simulatorSteps } from "./data/simulatorSteps";

function App() {
  const [simulatorProjectId, setSimulatorProjectId] = useState<string | null>(null);

  const activeProject = simulatorProjectId
    ? projects.find((p) => p.id === simulatorProjectId)
    : null;
  const activeSteps = simulatorProjectId ? simulatorSteps[simulatorProjectId] : null;

  return (
    <>
      <div className="app">
        <Navbar />
        <Hero />
        <section id="projects" className="projects">
          <h2 className="projects__title">Projects</h2>
          {projects.map((project) => (
            <ProjectSection
              key={project.id}
              project={project}
              onStartSimulation={setSimulatorProjectId}
            />
          ))}
        </section>
        <Skills />
        <Contact />
      </div>

      <AnimatePresence>
        {activeProject && activeSteps && (
          <Simulator
            steps={activeSteps}
            projectTitle={activeProject.title}
            onClose={() => setSimulatorProjectId(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}

export default App;
