import React, { useEffect, useRef } from "react";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
  DoughnutController
} from "chart.js";

ChartJS.register(DoughnutController, ArcElement, Tooltip, Legend);

interface DoughnutProgressProps {
  percentage: number; // Progress percentage (0 to 100)
  label: string; // Label to display below the chart
  color?: string; // Optional color for the progress bar
}

const DoughnutProgress: React.FC<DoughnutProgressProps> = ({
  percentage,
  label,
  color = "#0043CE", // Default green color
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (canvasRef.current) {
      const ctx = canvasRef.current.getContext("2d");
      if (ctx) {
        // Ensure percentage is clamped between 0 and 100
        const clampedPercentage = Math.min(Math.max(percentage, 0), 100);

        new ChartJS(ctx, {
          type: "doughnut",
          data: {
            datasets: [
              {
                data: [clampedPercentage, 100 - clampedPercentage],
                backgroundColor: [color, "#e0e0e0"],
                // borderRadius: [10, 0],
                borderWidth: 0,
              },
            ],
          },
          options: {
            cutout: "75%", // Controls the thickness of the ring
            plugins: {
              tooltip: { enabled: false }, // Disable tooltips
            },
          },
        });
      }
    }
  }, [percentage, color]);

  return (
    <div style={{ width: 150, height: 150, textAlign: "center", position: "relative" }}>
      <canvas ref={canvasRef} style={{ display: "block" }}></canvas>
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          textAlign: "center",
        }}
      >
        <span style={{ fontSize: "20px", fontWeight: "bold" }}>
          {Math.min(Math.max(percentage, 0), 100)}%
        </span>
        <br />
        <span style={{ fontSize: "14px", color: "#666" }}>{label}</span>
      </div>
    </div>
  );
};

export default DoughnutProgress;
