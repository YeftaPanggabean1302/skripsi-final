import React from "react";
import "./ProgressTracker.css"; // Import custom styles

interface Step {
  label: string; // Name of the step
  completed: boolean; // Whether the step is completed
  active: boolean; // Whether the step is currently active
}

interface ProgressTrackerProps {
  steps: Step[]; // Array of steps
}

const ProgressTracker: React.FC<ProgressTrackerProps> = ({ steps }) => {
  return (
    <div className="progress-tracker">
      {steps.map((step, index) => (
        <div className="step-container" key={index}>
          {/* Circle */}
          <div
            className={`circle ${
              step.completed ? "completed" : step.active ? "active" : ""
            }`}
          >
            {step.completed ? "✓" : step.active ? "●" : ""}
          </div>
          {/* Label */}
          <span className="label">{step.label}</span>
          {/* Line connecting steps */}
          {index < steps.length - 1 && (
            <div
              className={`line ${
                steps[index + 1].completed || steps[index + 1].active
                  ? "active-line"
                  : ""
              }`}
            ></div>
          )}
        </div>
      ))}
    </div>
  );
};

export default ProgressTracker;
