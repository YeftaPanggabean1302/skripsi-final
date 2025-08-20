import React, { useState } from "react";
import "./ProgressTracker.css"; // Import custom styles

interface Step {
    label: string; // Name of the step
    completed: boolean; // Whether the step is completed
    active: boolean; // Whether the step is currently active
}

interface ProgressTrackerProps {
    steps: Step[]; // Array of steps
    handleCollapseButton: (
        type,
        title,
        download_url,
        className,
        dokumen,
        id,
        stepIndex?: number,
    ) => void;
    selectedStepIndex?: number | null;
}

const ProgressTracker: React.FC<ProgressTrackerProps> = ({
    steps = [],
    handleCollapseButton,
    selectedStepIndex,
}) => {
    const safeSteps =
        typeof steps === "object" && steps !== null ? Object.values(steps) : [];

    var result = Object.keys(safeSteps).map((key) => [key, safeSteps[key]]);
    // console.log(result);

    const [dokumenType, setDokumenType] = useState<string>("");

    return (
        <div className="progress-tracker">
            {result.map((step, index) => (
                <div
                    className="step-container"
                    key={index}
                    style={{ position: "relative" }}
                >
                    {console.log(step)}

                    {/* Pin marker di atas lingkaran jika index dipilih */}
                    {selectedStepIndex === index && (
                        <div
                            style={{
                                position: "absolute",
                                left: "50%",
                                top: "-28px",
                                transform: "translateX(-50%)",
                                zIndex: 2,
                            }}
                        >
                            <svg
                                width="12"
                                height="10"
                                viewBox="0 0 12 10"
                                fill="none"
                                xmlns="http://www.w3.org/2000/svg"
                            >
                                <path
                                    d="M7.29883 8.75C6.75757 9.68734 5.45578 9.74587 4.81934 8.92578L4.70117 8.75L1.2373 2.75C0.659955 1.75 1.38143 0.5 2.53613 0.5L9.46387 0.5C10.5463 0.5 11.2484 1.59835 10.8564 2.55957L10.7627 2.75L7.29883 8.75Z"
                                    fill="#FFE2BD"
                                    stroke="#FF970F"
                                />
                            </svg>
                        </div>
                    )}
                    <button
                        onClick={() =>
                            handleCollapseButton(
                                step[0],
                                step[1]["label"],
                                step[1].download_url,
                                step[1].class,
                                null,
                                step[1].id,
                                index, // kirim index step
                            )
                        }
                        className={`circle ${
                            step[1].completed
                                ? "completed"
                                : step[1].active
                                ? "active"
                                : "non-active"
                        }`}
                    >
                        {step[1].completed ? "✓" : step[1].active ? "●" : "✖"}
                    </button>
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
                    <span className="label">{step[1]["label"]}</span>
                </div>
            ))}
        </div>
    );
};

export default ProgressTracker;
