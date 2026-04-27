import { useState, useEffect, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SimulatorStep } from "../../types";
import "./Simulator.css";

interface SimulatorProps {
  steps: SimulatorStep[];
  projectTitle: string;
  onClose: () => void;
}

type Phase = "intro" | "running" | "complete";

export default function Simulator({ steps, projectTitle, onClose }: SimulatorProps) {
  const [phase, setPhase] = useState<Phase>("intro");
  const [currentStep, setCurrentStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const containerRef = useRef<HTMLDivElement>(null);
  const step = steps[currentStep];

  const advance = useCallback(() => {
    if (currentStep < steps.length - 1) {
      setDirection(1);
      setCurrentStep((s) => s + 1);
    } else {
      setPhase("complete");
    }
  }, [currentStep, steps.length]);

  const goBack = useCallback(() => {
    if (currentStep > 0) {
      setDirection(-1);
      setCurrentStep((s) => s - 1);
    }
  }, [currentStep]);

  const jumpTo = useCallback((index: number) => {
    setDirection(index > currentStep ? 1 : -1);
    setCurrentStep(index);
  }, [currentStep]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (phase === "intro" && (e.key === "Enter" || e.key === "ArrowRight")) {
        setPhase("running");
      }
      if (phase === "running" && e.key === "ArrowRight") advance();
      if (phase === "running" && e.key === "ArrowLeft") goBack();
      if (phase === "complete" && e.key === "Enter") onClose();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose, advance, goBack, phase]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    containerRef.current?.focus();
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  useEffect(() => {
    steps.forEach((s) => {
      const img = new Image();
      img.src = s.image;
    });
  }, [steps]);

  return (
    <motion.div
      ref={containerRef}
      className="simulator"
      tabIndex={-1}
      role="dialog"
      aria-modal="true"
      aria-label={`${projectTitle} simulation`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="simulator__header">
        <span className="simulator__title">{projectTitle}</span>
        <div className="simulator__header-right">
          {phase === "running" && (
            <span className="simulator__step-counter">
              {currentStep + 1} / {steps.length}
            </span>
          )}
          <button className="simulator__close" onClick={onClose} aria-label="Close">
            &#10005;
          </button>
        </div>
      </div>

      <div className="simulator__viewport">
        <AnimatePresence mode="wait">
          {phase === "intro" && (
            <motion.div
              key="intro"
              className="simulator__intro"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35, ease: [0.34, 1.1, 0.64, 1] }}
            >
              <div className="simulator__intro-icon">&#9654;</div>
              <h2 className="simulator__intro-title">{projectTitle}</h2>
              <p className="simulator__intro-text">
                Interactive walkthrough of the key features.
                Click the highlighted areas or use arrow keys to navigate.
              </p>
              <p className="simulator__intro-time">
                {steps.length} steps &middot; ~{Math.ceil(steps.length * 8)} seconds
              </p>
              <button
                className="simulator__start-btn"
                onClick={() => setPhase("running")}
              >
                Start Simulation
                <span className="simulator__start-arrow">&#8594;</span>
              </button>
            </motion.div>
          )}

          {phase === "running" && (
            <motion.div
              key={`step-${currentStep}`}
              className="simulator__screen"
              initial={{ opacity: 0, x: direction * 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: direction * -20 }}
              transition={{ duration: 0.25, ease: [0.25, 0.1, 0.25, 1] }}
            >
              <img
                className="simulator__image"
                src={step.image}
                alt={`Step ${step.step}: ${step.tooltip}`}
                loading="eager"
              />
              <div
                className="simulator__hotspot"
                style={{
                  left: `${step.highlight.x}%`,
                  top: `${step.highlight.y}%`,
                  width: `${step.highlight.w}%`,
                  height: `${step.highlight.h}%`,
                }}
                onClick={advance}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") advance();
                }}
                role="button"
                tabIndex={0}
                aria-label={step.tooltip}
              />
              <div
                className={`simulator__instruction simulator__instruction--${step.tooltipPosition}`}
                style={getInstructionPosition(step)}
              >
                {currentStep > 0 && (
                  <button
                    className="simulator__instruction-prev"
                    onClick={goBack}
                    aria-label="Previous step"
                  >
                    &#8592;
                  </button>
                )}
                <div className="simulator__instruction-content">
                  <span className="simulator__instruction-step">
                    Step {currentStep + 1} of {steps.length}
                  </span>
                  <span className="simulator__instruction-text">{step.tooltip}</span>
                </div>
                <button
                  className="simulator__instruction-next"
                  onClick={advance}
                  aria-label="Next step"
                >
                  &#8594;
                </button>
              </div>
            </motion.div>
          )}

          {phase === "complete" && (
            <motion.div
              key="complete"
              className="simulator__complete"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.35, ease: [0.34, 1.1, 0.64, 1] }}
            >
              <div className="simulator__complete-icon">&#10003;</div>
              <h2 className="simulator__complete-title">Simulation Complete</h2>
              <p className="simulator__complete-text">
                You've walked through the key features of {projectTitle}.
              </p>
              <a
                className="simulator__complete-cta"
                href="mailto:purandharadigarla@gmail.com"
                onClick={onClose}
              >
                Interested in working together? Get in touch
              </a>
              <div className="simulator__complete-actions">
                <button
                  className="simulator__restart-btn"
                  onClick={() => {
                    setCurrentStep(0);
                    setPhase("intro");
                  }}
                >
                  Replay
                </button>
                <button className="simulator__done-btn" onClick={onClose}>
                  Done
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {phase === "running" && (
        <div
          className="simulator__progress"
          role="navigation"
          aria-label={`Step ${currentStep + 1} of ${steps.length}`}
        >
          {steps.map((_, i) => (
            <button
              key={i}
              className={`simulator__dot ${i === currentStep ? "simulator__dot--active" : ""} ${i < currentStep ? "simulator__dot--done" : ""}`}
              onClick={() => jumpTo(i)}
              aria-label={`Go to step ${i + 1}`}
            />
          ))}
        </div>
      )}
    </motion.div>
  );
}

function getInstructionPosition(step: SimulatorStep): React.CSSProperties {
  const { x, y, w, h } = step.highlight;
  switch (step.tooltipPosition) {
    case "bottom":
      return { left: `${x + w / 2}%`, top: `${y + h + 3}%`, transform: "translateX(-50%)" };
    case "top":
      return { left: `${x + w / 2}%`, bottom: `${100 - y + 3}%`, transform: "translateX(-50%)" };
    case "left":
      return { right: `${100 - x + 3}%`, top: `${y + h / 2}%`, transform: "translateY(-50%)" };
    case "right":
      return { left: `${x + w + 3}%`, top: `${y + h / 2}%`, transform: "translateY(-50%)" };
  }
}
