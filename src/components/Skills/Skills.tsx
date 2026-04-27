import { skillCategories } from "../../data/projects";
import "./Skills.css";

export default function Skills() {
  return (
    <section className="skills" id="skills">
      <h2 className="skills__title">Skills</h2>
      <div className="skills__list">
        {skillCategories.map((cat) => (
          <div key={cat.category} className="skills__row">
            <span className="skills__label">{cat.category}</span>
            <span className="skills__items">{cat.skills.join(", ")}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
