import React, { useEffect, useRef } from "react";
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend,
    DoughnutController,
} from "chart.js";
import * as am5 from "@amcharts/amcharts5";
import * as am5percent from "@amcharts/amcharts5/percent";
import am5themes_Animated from "@amcharts/amcharts5/themes/Animated";

ChartJS.register(DoughnutController, ArcElement, Tooltip, Legend);

interface DoughnutProgressProps {
    percentage: number; // Progress percentage (0 to 100)
    label: string; // Label to display below the chart
    color?: string; // Optional color for the progress bar
}

const DoughnutProgress: React.FC<DoughnutProgressProps> = ({
    percentage,
    label = " ",
    color = "#0043CE", // Default green color
}) => {
    const canvasRef = useRef(null);

    useEffect(() => {
        // Ensure percentage is clamped between 0 and 100
        const clampedPercentage = Math.min(Math.max(percentage, 0), 100);
        const root = am5.Root.new(canvasRef.current);

        // Apply theme
        root.setThemes([am5themes_Animated.new(root)]);

        root._logo.dispose();

        // Create a chart
        const chart = root.container.children.push(
            am5percent.PieChart.new(root, {
                innerRadius: am5.percent(70), // Make it a donut chart
            }),
        );

        // Create series
        const series = chart.series.push(
            am5percent.PieSeries.new(root, {
                valueField: "value",
                categoryField: "category",
            }),
        );

        series.slices.template.setAll({
            templateField: "color",
        });

        // Set data
        series.data.setAll([
            {
                category: "Progress",
                value: clampedPercentage,
                color: {
                    fill: am5.color("#0052CC"),
                    stroke: am5.color("#0052CC"),
                    pulled: true,
                },
            },
            {
                category: "Remaining",
                value: 100 - clampedPercentage,
                color: {
                    fill: am5.color("#D6E4FF"),
                    stroke: am5.color("#D6E4FF"),
                    pulled: true,
                },
            },
        ]);

        // Disable labels and ticks
        series.labels.template.set("forceHidden", true);
        series.ticks.template.set("forceHidden", true);

        // Add a label in the center
        const centerLabel = chart.seriesContainer.children.push(
            am5.Label.new(root, {
                text: clampedPercentage + "%", // Adjust dynamically if needed
                fontSize: 20,
                fontWeight: "bold",
                centerX: am5.percent(50),
                centerY: am5.percent(50),
                populateText: true,
            }),
        );

        // Add animations
        series.appear(1000, 100);

        return () => {
            root.dispose();
        };
    }, [percentage]);

    return (
        <div
            ref={canvasRef}
            style={{
                width: 200,
                height: 200,
                textAlign: "center",
                position: "relative",
            }}
        ></div>
    );
};

export default DoughnutProgress;
