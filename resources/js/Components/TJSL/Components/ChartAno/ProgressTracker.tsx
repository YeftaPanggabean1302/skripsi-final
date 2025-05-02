import React, { useState } from "react";
import "./ProgressTracker.css"; // Import custom styles

interface Step {
    label: string; // Name of the step
    completed: boolean; // Whether the step is completed
    active: boolean; // Whether the step is currently active
}

interface ProgressTrackerProps {
    steps: Step[]; // Array of steps
    handleCollapseButton: (type, title, download_url) => void;
}

const ProgressTracker: React.FC<ProgressTrackerProps> = ({
    steps,
    handleCollapseButton,
}) => {
    var result = Object.keys(steps).map((key) => [key, steps[key]]);
    const [dokumenType, setDokumenType] = useState<string>("");

    return (
        <div className="p-3" style={{ width: "100%" }}>
            <div className="progress-tracker">
                {result.map((step, index) => (
                    <div className="step-container" key={index}>
                        {/* Circle */}
                        <button
                            onClick={() =>
                                handleCollapseButton(
                                    step[0],
                                    step[1]["label"],
                                    step[1].download_url,
                                )
                            }
                            className={`circle ${
                                step[1].completed
                                    ? "completed"
                                    : step[1].active
                                    ? "active"
                                    : ""
                            }`}
                        >
                            {step[1].completed
                                ? "✓"
                                : step[1].active
                                ? "●"
                                : "✖"}
                        </button>

                        {/* Line connecting steps */}
                        {index < result.length - 1 && (
                            <div
                                className={`line ${
                                    result[index + 1][1].completed ||
                                    result[index + 1][1].active
                                        ? "active-line"
                                        : ""
                                }`}
                            ></div>
                        )}
                        {/* Label */}
                        <span className="label">{step[1]["label"]}</span>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default ProgressTracker;
