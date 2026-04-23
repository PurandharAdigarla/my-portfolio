import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import ProjectSection from "./components/ProjectSection/ProjectSection";
import Simulator from "./components/Simulator/Simulator";
import { projects } from "./data/projects";
import { simulatorSteps } from "./data/simulatorSteps";
import Skills from "./components/Skills/Skills";

function App() {
  const [simulatorProjectId, setSimulatorProjectId] = useState<string | null>(null);

  const activeProject = simulatorProjectId
    ? projects.find((p) => p.id === simulatorProjectId)
    : null;
  const activeSteps = simulatorProjectId ? simulatorSteps[simulatorProjectId] : null;

  return (
    <div className="app">
      <Navbar />
      <Hero />
      <div id="projects">
        {projects.map((project) => (
          <ProjectSection
            key={project.id}
            project={project}
            onStartSimulation={setSimulatorProjectId}
          />
        ))}
      </div>
      <Skills />
      <div id="contact" style={{ height: "100vh", display: "grid", placeItems: "center" }}>
        Contact placeholder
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
    </div>
  );
}

export default App;
