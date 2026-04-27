import "./Hero.css";

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <h1 className="hero__title">Purandhar</h1>
      <p className="hero__tagline">
        I build production SaaS platforms end-to-end, from AI-powered
        recruitment systems to developer intelligence tools. React, Spring Boot,
        and Gemini AI.
      </p>
      <div className="hero__meta">
        <span className="hero__meta-item">Full-stack developer</span>
        <span className="hero__meta-sep">/</span>
        <span className="hero__meta-item">Freelance</span>
        <span className="hero__meta-sep">/</span>
        <span className="hero__meta-item">Available for projects</span>
      </div>
      <a className="hero__cta" href="#projects">See my work</a>
    </section>
  );
}
