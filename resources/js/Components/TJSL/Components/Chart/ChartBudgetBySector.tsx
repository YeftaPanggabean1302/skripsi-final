import React from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';

interface ChartBudgetBySectorProps {
    anggaran?: any; // Adjust type as needed
    height?: number;
}

const ChartBudgetBySector: React.FC<ChartBudgetBySectorProps> = ({ anggaran, height }) => {
    const categories = anggaran?.category || [];
    const alokasi = anggaran?.alokasi || [];
    const komitmen = anggaran?.komitment || [];
    const realisasi = anggaran?.realisasi || [];

    const options: Highcharts.Options = {
        chart: {
            type: 'column',
            backgroundColor: 'transparent',
            height: height || 400,
        },
        title: {
            text: '',
            align: 'left',
            style: {
                fontWeight: 'bold',
                fontSize: '16px',
            },
        },
        xAxis: {
            categories,
            crosshair: true,
            accessibility: {
                description: 'Countries'
            }
        },
        yAxis: {
            min: 0,
            title: {
                text: '',
            },
            labels: {
                style: {
                    fontSize: '12px',
                },
            },
        },
        tooltip: {
            valueSuffix: ''
        },
        plotOptions: {
            column: {
                pointPadding: 0.2,
                borderWidth: 0
            }
        },
        legend: {
            align: 'center',
            verticalAlign: 'top',
            layout: 'horizontal',
            itemMarginTop: -43,
            itemMarginBottom: 5,
            symbolRadius: 6,
            symbolHeight: 12,
            symbolWidth: 12,
            itemStyle: {
                fontWeight: 'bold',
                fontSize: '13px',
            },
        },
        series: [
            {
                name: 'Alokasi',
                type: 'column',
                data: alokasi,
                color: '#7b83f7',
            },
            {
                name: 'Komitmen',
                type: 'column',
                data: komitmen,
                color: '#f57b3f',
            },
            {
                name: 'Realisasi',
                type: 'column',
                data: realisasi,
                color: '#3ff579',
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
