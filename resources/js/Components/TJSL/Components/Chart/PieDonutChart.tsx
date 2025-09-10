import React, { useRef } from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

export interface PieDonutChartProps {
    chartData: any; // Accepts array of { name, y, total }
    height?: number;
    isClick?: boolean;
    onChartPointClick?: (point: any) => void;
    loading?: boolean; // Add loading prop
}

const PieDonutChart: React.FC<PieDonutChartProps> = ({
    chartData,
    height,
    isClick,
    onChartPointClick,
    loading, // Add loading prop
}) => {
    const chartComponentRef = useRef<HighchartsReact.RefObject>(null);
    // Fungsi yang dipanggil saat klik chart
    const handleChartClick = (point: any) => {
        if (onChartPointClick) {
            onChartPointClick(point);
        }
    };

    // Gradient colors array
    const gradientColors = [
        {
            linearGradient: { x1: 0, y1: 0, x2: 1, y2: 1 },
            stops: [
                [0, "#6dd5ed"],
                [1, "#2193b0"],
            ],
        },
        {
            linearGradient: { x1: 0, y1: 0, x2: 1, y2: 1 },
            stops: [
                [0, "#f7971e"],
                [1, "#ffd200"],
            ],
        },
        {
            linearGradient: { x1: 0, y1: 0, x2: 1, y2: 1 },
            stops: [
                [0, "#f857a6"],
                [1, "#ff5858"],
            ],
        },
        {
            linearGradient: { x1: 0, y1: 0, x2: 1, y2: 1 },
            stops: [
                [0, "#43cea2"],
                [1, "#185a9d"],
            ],
        },
        {
            linearGradient: { x1: 0, y1: 0, x2: 1, y2: 1 },
            stops: [
                [0, "#ff9966"],
                [1, "#ff5e62"],
            ],
        },
        {
            linearGradient: { x1: 0, y1: 0, x2: 1, y2: 1 },
            stops: [
                [0, "#56ab2f"],
                [1, "#a8e063"],
            ],
        },
        {
            linearGradient: { x1: 0, y1: 0, x2: 1, y2: 1 },
            stops: [
                [0, "#614385"],
                [1, "#516395"],
            ],
        },
        {
            linearGradient: { x1: 0, y1: 0, x2: 1, y2: 1 },
            stops: [
                [0, "#eacda3"],
                [1, "#d6ae7b"],
            ],
        },
        {
            linearGradient: { x1: 0, y1: 0, x2: 1, y2: 1 },
            stops: [
                [0, "#fbc2eb"],
                [1, "#a6c1ee"],
            ],
        },
    ];

    // Map chartData to apply gradient colors
    const coloredChartData = Array.isArray(chartData)
        ? chartData.map((item: any, idx: number) => ({
              ...item,
              custom: { total: item.total ?? 0 },
              color: gradientColors[idx % gradientColors.length],
          }))
        : [];

    const chartOptions: Highcharts.Options = {
        chart: {
            type: "pie",
            height: height || 300,
        },
        title: {
            text: "",
        },
        plotOptions: {
            pie: {
                innerSize: "40%",
                allowPointSelect: true,
                cursor: "pointer",
                dataLabels: {
                    enabled: true,
                    distance: 30,
                    formatter: function () {
                        // @ts-ignore
                        return `${this.point.name}<br/>${this.point.y}%`;
                    },
                    style: {
                        fontWeight: "normal",
                        fontSize: "12px",
                        color: "#333",
                    },
                    connectorColor: "#888",
                },
                showInLegend: false,
                animation: {
                    duration: 1500,
                },
                point: {
                    events: {
                        click: function () {
                            if (isClick) {
                                // @ts-ignore
                                handleChartClick(this);
                            }
                        },
                    },
                },
            },
        },
        series: [
            {
                name: "Persentase",
                data: coloredChartData,
                type: "pie",
            } as Highcharts.SeriesPieOptions,
        ],
        tooltip: {
            formatter: function (this: Highcharts.Point) {
                const rupiah = (value: number) =>
                    value.toLocaleString("id-ID", {
                        style: "currency",
                        currency: "IDR",
                        minimumFractionDigits: 0,
                    });
                // @ts-ignore
                return `Jumlah Bantuan: <b>${rupiah(this.custom?.total)}</b>`;
            },
        },
        credits: { enabled: false },
    };

    // Show loading animation if loading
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
                {/* Inline spinner style */}
                <style>
                    {`
                        .donut-loading-spinner {
                            border: 4px solid #f3f3f3;
                            border-top: 4px solid #2193b0;
                            border-radius: 50%;
                            width: 36px;
                            height: 36px;
                            animation: donut-spin 1s linear infinite;
                        }
                        @keyframes donut-spin {
                            0% { transform: rotate(0deg); }
                            100% { transform: rotate(360deg); }
                        }
                    `}
                </style>
                <div className="donut-loading-spinner" />
            </div>
        );
    }

    // Show message if no data
    if (!Array.isArray(chartData) || chartData.length === 0) {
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

    return (
        <div style={{ textAlign: "center", position: "relative" }}>
            <div style={{ opacity: 1, pointerEvents: "auto" }}>
                <HighchartsReact
                    ref={chartComponentRef}
                    highcharts={Highcharts}
                    options={chartOptions}
                    key={JSON.stringify(coloredChartData)} // Add key to force re-render and animation
                />
            </div>
        </div>
    );
};

export default PieDonutChart;
