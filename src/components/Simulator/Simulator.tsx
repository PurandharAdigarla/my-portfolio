import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { SimulatorStep } from "../../types";
import "./Simulator.css";

interface SimulatorProps {
  steps: SimulatorStep[];
  projectTitle: string;
  onClose: () => void;
}

export default function Simulator({ steps, projectTitle, onClose }: SimulatorProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const step = steps[currentStep];

  const goNext = useCallback(() => {
    if (currentStep < steps.length - 1) setCurrentStep((s) => s + 1);
  }, [currentStep, steps.length]);

  const goPrev = useCallback(() => {
    if (currentStep > 0) setCurrentStep((s) => s - 1);
  }, [currentStep]);

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") goNext();
      if (e.key === "ArrowLeft") goPrev();
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [onClose, goNext, goPrev]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = "";
    };
  }, []);

  return (
    <motion.div
      className="simulator"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="simulator__header">
        <span className="simulator__title">{projectTitle}</span>
        <button className="simulator__close" onClick={onClose}>
          &#10005;
        </button>
      </div>

      <div className="simulator__viewport">
        <AnimatePresence mode="wait">
          <motion.div
            key={step.step}
            className="simulator__image-container"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <img className="simulator__image" src={step.image} alt={`Step ${step.step}`} />
            <div className="simulator__dim" />
            <div
              className="simulator__spotlight"
              style={{
                left: `${step.highlight.x}%`,
                top: `${step.highlight.y}%`,
                width: `${step.highlight.w}%`,
                height: `${step.highlight.h}%`,
              }}
            />
            <div
              className={`simulator__tooltip simulator__tooltip--${step.tooltipPosition}`}
              style={getTooltipPosition(step)}
            >
              {step.tooltip}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="simulator__nav">
        <button className="simulator__nav-btn" onClick={goPrev} disabled={currentStep === 0}>
          &#8592; Previous
        </button>
        <span className="simulator__step-counter">
          {currentStep + 1} of {steps.length}
        </span>
        <button className="simulator__nav-btn" onClick={goNext} disabled={currentStep === steps.length - 1}>
          Next &#8594;
        </button>
      </div>
    </motion.div>
  );
}

function getTooltipPosition(step: SimulatorStep): React.CSSProperties {
  const { x, y, w, h } = step.highlight;
  switch (step.tooltipPosition) {
    case "bottom":
      return { left: `${x + w / 2}%`, top: `${y + h + 2}%`, transform: "translateX(-50%)" };
    case "top":
      return { left: `${x + w / 2}%`, bottom: `${100 - y + 2}%`, transform: "translateX(-50%)" };
    case "left":
      return { right: `${100 - x + 2}%`, top: `${y + h / 2}%`, transform: "translateY(-50%)" };
    case "right":
      return { left: `${x + w + 2}%`, top: `${y + h / 2}%`, transform: "translateY(-50%)" };
  }
}
