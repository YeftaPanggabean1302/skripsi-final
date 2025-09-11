import React from "react";
import Highcharts from "highcharts";
import HighchartsReact from "highcharts-react-official";

interface ChartBudgetBySectorProps {
    anggaran?: any; // Adjust type as needed
    height?: number;
    loading?: boolean; // Add loading prop
}

const ChartBudgetBySector: React.FC<ChartBudgetBySectorProps> = ({
    anggaran,
    height,
    loading, // Add loading prop
}) => {
    const categories = anggaran?.category || [];
    const alokasi = anggaran?.alokasi || [];
    const komitmen = anggaran?.komitment || [];
    const realisasi = anggaran?.realisasi || [];

    // Show loading animation if loading
    if (loading) {
        return (
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    height: height || 400,
                }}
            >
                <style>
                    {`
                        .donut-loading-spinner {
                            border: 4px solid #f3f3f3;
                            border-top: 4px solid #7b83f7;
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
    const isEmpty =
        (!Array.isArray(alokasi) ||
            alokasi.length === 0 ||
            alokasi.every((v) => !v)) &&
        (!Array.isArray(komitmen) ||
            komitmen.length === 0 ||
            komitmen.every((v) => !v)) &&
        (!Array.isArray(realisasi) ||
            realisasi.length === 0 ||
            realisasi.every((v) => !v));

    if (isEmpty) {
        return (
            <div
                style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    height: height || 200,
                }}
            >
                <span style={{ color: "#888", fontSize: 16 }}>
                    Data Tidak Ditemukan
                </span>
            </div>
        );
    }

    const options: Highcharts.Options = {
        chart: {
            type: "column",
            backgroundColor: "transparent",
            height: height || 400,
        },
        title: {
            text: "",
            align: "left",
            style: {
                fontWeight: "bold",
                fontSize: "16px",
            },
        },
        xAxis: {
            categories,
            crosshair: true,
            accessibility: {
                description: "Countries",
            },
        },
        yAxis: {
            min: 0,
            title: {
                text: "",
            },
            labels: {
                enabled: false, // Hide only yAxis labels
                style: {
                    fontSize: "12px",
                },
            },
            // gridLineWidth is by default 1, so grid lines will still show
        },
        tooltip: {
            valueSuffix: "",
        },
        plotOptions: {
            column: {
                pointPadding: 0,
                borderWidth: 0,
                borderRadius: 8,
            },
        },
        legend: {
            align: "center",
            verticalAlign: "top",
            layout: "horizontal",
            itemMarginTop: -43,
            itemMarginBottom: 5,
            symbolRadius: 6,
            symbolHeight: 12,
            symbolWidth: 12,
            itemStyle: {
                fontWeight: "bold",
                fontSize: "13px",
            },
        },
        series: [
            {
                name: "Alokasi",
                type: "column",
                data: alokasi,
                color: "#7b83f7",
            },
            {
                name: "Komitmen",
                type: "column",
                data: komitmen,
                color: "#f57b3f",
            },
            {
                name: "Realisasi",
                type: "column",
                data: realisasi,
                color: "#3ff579",
            },
        ],
        credits: { enabled: false },
    };

    return (
        <div>
            <HighchartsReact highcharts={Highcharts} options={options} />
        </div>
    );
};

export default ChartBudgetBySector;
