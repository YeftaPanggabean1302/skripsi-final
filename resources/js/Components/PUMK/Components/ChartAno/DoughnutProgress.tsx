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
import { Exporting } from "@amcharts/amcharts5/plugins/exporting";
import { EndPointRoutePumk } from "@/Enums/RoutePUMK";

ChartJS.register(DoughnutController, ArcElement, Tooltip, Legend);

interface DoughnutProgressProps {
    percentage: number; // Progress percentage (0 to 100)
    label: string; // Label to display below the chart
    color?: string; // Optional color for the progress bar
}

const DoughnutProgress: React.FC<DoughnutProgressProps> = ({
    percentage,
    label = " ",
    color = "#0FAE44", // Default green color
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
                innerRadius: am5.percent(80), // Make it a donut chart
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
            cornerRadius: 5,
            strokeOpacity: 0,
        });

        // Set data
        series.data.setAll([
            {
                category: "Progress",
                value: clampedPercentage,
                color: {
                    fill:
                        clampedPercentage < 100
                            ? am5.color("#FF9900")
                            : am5.color("#0FAE44"),
                    stroke:
                        clampedPercentage < 100
                            ? am5.color("#FF9900")
                            : am5.color("#0FAE44"),
                    pulled: true,
                    cornerRadius: 10,
                    strokeOpacity: 0,
                },
            },
            {
                category: "Remaining",
                value: 100 - clampedPercentage,
                color: {
                    fill: am5.color("#f2f2f2"),
                    stroke: am5.color("#f2f2f2"),
                    pulled: false,
                    // cornerRadius: 10,
                    // strokeOpacity: 0,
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
                fontSize: 40,
                fontWeight: "bold",
                centerX: am5.percent(50),
                centerY: am5.percent(50),
                populateText: true,
            }),
        );

        // Add animations
        // series.appear(1000, 100);
        // Set up exporting
        const exporting = Exporting.new(root, {
            pngOptions: {
                quality: 0.8,
                maintainPixelRatio: true,
            },
        });

        // Automatically export the chart as an image after a short delay
        setTimeout(() => {
            exporting.export("png").then((imageData) => {
                // Send the image data to the server
                sendImageToServer(imageData);
            });
        }, 1000); // Adjust the delay as needed

        function sendImageToServer(imageData: string) {
            // Remove the prefix "data:image/png;base64," from the image data
            const base64Data = imageData.split(",")[1];

            // Send the image data to the server using fetch
            fetch(`${EndPointRoutePumk.RekapGenerateChartImage}`, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    "X-CSRF-TOKEN": (
                        document.querySelector(
                            'meta[name="csrf-token"]',
                        ) as HTMLMetaElement
                    ).content,
                },
                body: JSON.stringify({ image: base64Data }),
            })
                .then((response) => response.json())
                .then((data) => {
                    console.log("Success:", data);
                })
                .catch((error) => {
                    console.error("Error:", error);
                });
        }

        return () => {
            root.dispose();
        };
    }, [percentage]);

    return (
        <div
            ref={canvasRef}
            style={{
                width: 300,
                height: 300,
                textAlign: "center",
                position: "relative",
            }}
        ></div>
    );
};

export default DoughnutProgress;
