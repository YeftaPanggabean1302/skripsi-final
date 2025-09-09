import React, { useRef } from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';
import Modal from '@/Components/TJSL/Components/Modal/Modal';

export interface PieDonutChartProps {
    chartData: any; // Adjust type as needed
    height?: number;
    isClick?: boolean;
    onChartPointClick?: (point: any) => void;
}

const PieDonutChart: React.FC<PieDonutChartProps> = ({ chartData, height, isClick, onChartPointClick }) => {

    // const [isOpenModal, setIsOpenModal] = React.useState(false);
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
                        }
                    }
                }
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
    };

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

