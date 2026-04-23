import { motion } from "framer-motion";
import { skillCategories } from "../../data/projects";
import "./Skills.css";

export default function Skills() {
  return (
    <section className="skills" id="skills">
      <motion.h2
        className="skills__title"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        Skills
      </motion.h2>
      <div className="skills__grid">
        {skillCategories.map((cat, catIndex) => (
          <motion.div
            key={cat.category}
            className="skills__category"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: catIndex * 0.1 }}
          >
            <h3 className="skills__category-name">{cat.category}</h3>
            <div className="skills__tags">
              {cat.skills.map((skill) => (
                <span key={skill} className="skills__tag">
                  {skill}
                </span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
