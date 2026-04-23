import { useState } from "react";
import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import ProjectSection from "./components/ProjectSection/ProjectSection";
import { projects } from "./data/projects";

function App() {
  const [_simulatorProjectId, setSimulatorProjectId] = useState<string | null>(null);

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
      <div id="skills" style={{ height: "100vh", display: "grid", placeItems: "center" }}>
        Skills placeholder
      </div>
      <div id="contact" style={{ height: "100vh", display: "grid", placeItems: "center" }}>
        Contact placeholder
      </div>
    </div>
  );
}

export default App;
