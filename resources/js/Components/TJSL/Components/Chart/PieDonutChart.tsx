import React, { useRef } from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';

export interface PieDonutChartProps {
    chartData: Highcharts.PointOptionsObject[];
    isLoading?: boolean;
}

const PieDonutChart: React.FC<PieDonutChartProps> = ({ chartData, isLoading }) => {
    const chartComponentRef = useRef<HighchartsReact.RefObject>(null);

    const chartOptions: Highcharts.Options = {
        chart: {
            type: 'pie',
        },
        title: {
            text: '',
        },
        plotOptions: {
            pie: {
                innerSize: '40%',
                allowPointSelect: true,
                cursor: 'pointer',
                dataLabels: {
                    enabled: true,
                    distance: 30,
                    formatter: function () {
                        return `${this.name}<br/>${this.y}%`;
                    },
                    style: {
                        fontWeight: 'normal',
                        fontSize: '12px',
                        color: '#333',
                    },
                    connectorColor: '#888',
                },
                showInLegend: false,
                animation: {
                    duration: 1500,
                },
            },
        },
        series: [
            {
                name: 'Persentase',
                data: chartData,
                type: 'pie',
            } as Highcharts.SeriesPieOptions,
        ],
        tooltip: {
            formatter: function (this: Highcharts.Point) {
                const rupiah = (value: number) => value.toLocaleString('id-ID', { style: 'currency', currency: 'IDR', minimumFractionDigits: 0 });
                // @ts-expect-error: custom is custom property
                return `Jumlah Bantuan: <b>${rupiah(this.custom?.total)}</b>`;
            },
        },
    };

    return (
        <div style={{ textAlign: 'center', position: 'relative', minHeight: 300 }}>
            {isLoading && (
                <div style={{
                    position: 'absolute',
                    top: '50%',
                    left: '50%',
                    transform: 'translate(-50%, -50%)',
                    zIndex: 2,
                }}>
                    <div style={{
                        width: 48,
                        height: 48,
                        display: 'inline-block',
                    }}>
                        <svg style={{ display: 'block', margin: 'auto' }} width="48" height="48" viewBox="0 0 48 48">
                            <circle
                                cx="24"
                                cy="24"
                                r="20"
                                stroke="#007bff"
                                strokeWidth="4"
                                fill="none"
                                strokeDasharray="100"
                                strokeDashoffset="60"
                                style={{
                                    animation: 'loading-circle 1s linear infinite',
                                }}
                            />
                            <style>{`
                                @keyframes loading-circle {
                                    0% { stroke-dashoffset: 100; }
                                    100% { stroke-dashoffset: 0; }
                                }
                            `}</style>
                        </svg>
                    </div>
                </div>
            )}
            <div style={{ opacity: isLoading ? 0.3 : 1, pointerEvents: isLoading ? 'none' : 'auto' }}>
                <HighchartsReact
                    ref={chartComponentRef}
                    highcharts={Highcharts}
                    options={chartOptions}
                />
            </div>
        </div>
    );
};

export default PieDonutChart;
