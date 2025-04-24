import React, { useEffect, useRef } from "react";
import * as am5 from "@amcharts/amcharts5";
import * as am5percent from "@amcharts/amcharts5/percent";
import am5themes_Animated from "@amcharts/amcharts5/themes/Animated";
import { Exporting } from "@amcharts/amcharts5/plugins/exporting";
import { EndPointRoutePumk } from "@/Enums/RoutePUMK";

interface DoughnutProgressShadowProps {
    percentage: number;
    label?: string;
    color?: string;
}

const DoughnutProgressShadow: React.FC<DoughnutProgressShadowProps> = ({
    percentage,
    label = " ",
    color = "#0FAE44",
}) => {
    const containerRef = useRef<HTMLDivElement>(null);
    const hostRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        // Clean up previous host if any
        if (
            hostRef.current &&
            containerRef.current?.contains(hostRef.current)
        ) {
            containerRef.current.removeChild(hostRef.current);
        }

        // Create host and shadow root
        const host = document.createElement("div");
        host.style.width = "300px";
        host.style.height = "300px";
        const shadowRoot = host.attachShadow({ mode: "open" });
        hostRef.current = host;

        // Chart container inside shadow root
        const chartDiv = document.createElement("div");
        chartDiv.style.width = "100%";
        chartDiv.style.height = "100%";
        shadowRoot.appendChild(chartDiv);

        // Append host to container
        containerRef.current?.appendChild(host);

        // amCharts root
        const root = am5.Root.new(chartDiv);
        root.setThemes([am5themes_Animated.new(root)]);
        if (root._logo) root._logo.dispose();

        const clampedPercentage = Math.min(Math.max(percentage, 0), 100);

        const chart = root.container.children.push(
            am5percent.PieChart.new(root, {
                innerRadius: am5.percent(80),
            }),
        );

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

        series.data.setAll([
            {
                category: "Progress",
                value: clampedPercentage,
                color: {
                    fill:
                        clampedPercentage < 100
                            ? am5.color("#FF9900")
                            : am5.color(color),
                    stroke:
                        clampedPercentage < 100
                            ? am5.color("#FF9900")
                            : am5.color(color),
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
                },
            },
        ]);

        series.labels.template.set("forceHidden", true);
        series.ticks.template.set("forceHidden", true);

        chart.seriesContainer.children.push(
            am5.Label.new(root, {
                text: clampedPercentage + "%",
                fontSize: 40,
                fontWeight: "bold",
                centerX: am5.percent(50),
                centerY: am5.percent(50),
                populateText: true,
            }),
        );

        // Exporting
        const exporting = Exporting.new(root, {
            pngOptions: {
                quality: 0.8,
                maintainPixelRatio: true,
            },
        });

        setTimeout(() => {
            exporting.export("png").then((imageData: string) => {
                sendImageToServer(imageData);
            });
        }, 1000);

        function sendImageToServer(imageData: string) {
            const base64Data = imageData.split(",")[1];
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
                .then(() => {})
                .catch(() => {});
        }

        return () => {
            root.dispose();
            if (
                hostRef.current &&
                containerRef.current?.contains(hostRef.current)
            ) {
                containerRef.current.removeChild(hostRef.current);
            }
        };
    }, []);

    return (
        <div
            ref={containerRef}
            style={{
                width: 300,
                height: 300,
                textAlign: "center",
                position: "absolute",
                zIndex: -99,
                top: -600,
            }}
        />
    );
};

export default DoughnutProgressShadow;
