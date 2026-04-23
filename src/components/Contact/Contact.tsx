import { motion } from "framer-motion";
import "./Contact.css";

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <motion.h2
        className="contact__title"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
      >
        Get in touch
      </motion.h2>
      <motion.div
        className="contact__items"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-50px" }}
        transition={{ duration: 0.5, delay: 0.2 }}
      >
        <a className="contact__item" href="mailto:purandharptr@gmail.com">
          purandharptr@gmail.com
        </a>
        <a className="contact__item" href="tel:+91XXXXXXXXXX">
          +91 XXXXXXXXXX
        </a>
        <a
          className="contact__item"
          href="https://linkedin.com/in/purandhar"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
      </motion.div>
    </section>
  );
}
