import "./Contact.css";

export default function Contact() {
  return (
    <section className="contact" id="contact">
      <h2 className="contact__title">Contact</h2>
      <p className="contact__availability">
        Currently available for freelance full-stack and AI integration projects.
      </p>
      <div className="contact__links">
        <a className="contact__link" href="mailto:purandharadigarla@gmail.com">
          purandharadigarla@gmail.com
        </a>
        <a className="contact__link" href="tel:+919515195814">
          +91 9515195814
        </a>
        <a
          className="contact__link"
          href="https://linkedin.com/in/purandhar"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>
        <a
          className="contact__link"
          href="https://github.com/purandhar"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
      </div>
    </section>
  );
}
