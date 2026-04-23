import "./App.css";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";

function App() {
  return (
    <div className="app">
      <Navbar />
      <Hero />
      <div id="projects" style={{ height: "200vh" }}>Projects placeholder</div>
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
