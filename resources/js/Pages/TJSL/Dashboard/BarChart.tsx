import React, { useRef } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

export interface BarChartProps {
    categories: string[];
    series: Array<{
        name: string;
        data: number[];
    }>;
    height?: number;
    loading?: boolean;
}

const gradientColors: Highcharts.GradientColorObject[] = [
    {
        linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
        stops: [
            [0, "#8AAFE8"],
            [1, "#3268BD"],
        ] as [number, string][],
    },
    {
        linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
        stops: [
            [0, "#FFBB8E"],
            [1, "#EF7421"],
        ] as [number, string][],
    },
    {
        linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
        stops: [
            [0, "#14EBAC"],
            [1, "#016A4B"],
        ] as [number, string][],
    },
    {
        linearGradient: { x1: 0, y1: 0, x2: 0, y2: 1 },
        stops: [
            [0, "#FFE989"],
            [1, "#F5D446"],
        ] as [number, string][],
    },
];

const BarChart: React.FC<BarChartProps> = ({
    categories,
    series,
    height,
    loading,
}) => {
    const chartComponentRef = useRef<HighchartsReact.RefObject>(null);

    // Loading state
    if (loading) {
        return (
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    height: height || 300,
                }}
            >
                <style>
                    {`
                        .bar-loading-spinner {
                            border: 4px solid #f3f3f3;
                            border-top: 4px solid #2193b0;
                            border-radius: 50%;
                            width: 36px;
                            height: 36px;
                            animation: bar-spin 1s linear infinite;
                        }
                        @keyframes bar-spin {
                            0% { transform: rotate(0deg); }
                            100% { transform: rotate(360deg); }
                        }
                    `}
                </style>
                <div className="bar-loading-spinner" />
            </div>
        );
    }

    // Empty state
    if (
        !Array.isArray(series) ||
        series.length === 0 ||
        !Array.isArray(categories) ||
        categories.length === 0
    ) {
        return (
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    height: height || 300,
                }}
            >
                <span style={{ color: "#888", fontSize: 16 }}>
                    Data Tidak Tersedia
                </span>
            </div>
        );
    }

    // helper to escape HTML characters for safe injection into label HTML
    const escapeHtml = (unsafe: string) =>
        unsafe
            .replace(/&/g, "&amp;")
            .replace(/</g, "&lt;")
            .replace(/>/g, "&gt;")
            .replace(/"/g, "&quot;")
            .replace(/'/g, "&#039;");

    // Map series to use gradient colors
    const coloredSeries = series.map((s, idx) => ({
        ...s,
        name: s.name,
        type: "column" as const,
        color: gradientColors[idx % gradientColors.length],
        borderRadius: 8,
        // pointWidth: dynamicPointWidth,
        data: Array.isArray(s.data) ? s.data : [],
    }));

    const chartOptions: Highcharts.Options = {
        chart: {
            type: "column",
            height: height || 300,
            style: { fontFamily: "inherit" },
        },
        title: { text: "" },
        xAxis: {
            categories,
            // Use HTML labels so long category words wrap and show full text on hover
            labels: {
                useHTML: true,
                formatter: function (this: any) {
                    const text = String(this.value ?? "");
                    // width here controls when the label will wrap; adjust as needed
                    return `<span style="white-space: normal; display:inline-block; width:90px; word-break:break-word; line-height:1.15;" title="${escapeHtml(
                        text,
                    )}">${escapeHtml(text)}</span>`;
                },
                style: { fontSize: "12px", color: "#333" },
                rotation: 0,
                autoRotation: undefined, // Prevent auto-rotation/hiding
                step: 1, // Show every label
                autoRotationLimit: 999, // Prevent auto-hiding due to width
            },
            lineColor: "#eee",
            tickColor: "#eee",
        },
        yAxis: {
            min: 0,
            title: { text: "" },
            labels: {
                enabled: false, // Hide only yAxis labels
            },
        },
        legend: {
            enabled: false, // legend removed
        },
        plotOptions: {
            column: {
                borderWidth: 0,
                pointPadding: 0,
                borderRadius: 8,
                // pointWidth: dynamicPointWidth,
                dataLabels: {
                    enabled: false,
                },
                animation: { duration: 1200 },
                states: {
                    inactive: { opacity: 1 },
                },
            },
        },
        tooltip: {
            shared: false, // Only show tooltip for hovered bar
            borderRadius: 8,
            backgroundColor: "#fff",
            borderColor: "#2193b0",
            style: { color: "#333", fontSize: "13px" },
            formatter: function () {
                const rupiah = (value: number) =>
                    value.toLocaleString("id-ID", {
                        style: "currency",
                        currency: "IDR",
                        minimumFractionDigits: 0,
                    });

                // @ts-ignore
                return `<span>${this.series.name} :  ${rupiah(this.y)} </span>`;
            },
        },
        credits: { enabled: false },
        series: coloredSeries as Highcharts.SeriesColumnOptions[],
    };

    return (
        <div>
            <HighchartsReact
                ref={chartComponentRef}
                highcharts={Highcharts}
                options={chartOptions}
                key={JSON.stringify(series) + JSON.stringify(categories)}
            />
        </div>
    );
};

export default BarChart;
