import React, { useState } from 'react';
import Highcharts from 'highcharts';
import HighchartsReact from 'highcharts-react-official';

const ChartBudgetBySector: React.FC = () => {
    const categories = [
        'Seni dan Budaya',
        'Pengentasan Kemiskinan',
        'Pelestarian Alam',
        'Sarana Ibadah',
        'Prasarana dan/atau Sarana Umum',
        'Peningkatan Kesehatan',
        'Pendidikan dan/atau Pelatihan',
        'Bencana Alam',
    ];

    const options: Highcharts.Options = {
        chart: {
            type: 'column',
            backgroundColor: 'transparent',
        },
        title: {
            text: 'Grafik Anggaran Per-Sektor',
            align: 'left',
            style: {
                fontWeight: 'bold',
                fontSize: '16px',
            },
        },
        xAxis: {
            categories,
            crosshair: true,
            labels: {
                style: {
                    fontSize: '12px',
                },
            },
        },
        yAxis: {
            min: 0,
            title: {
                text: 'Nilai Anggaran',
            },
            labels: {
                style: {
                    fontSize: '12px',
                },
            },
        },
        tooltip: {
            headerFormat: '<span style="font-size:10px">{point.key}</span><br/>',
            pointFormat:
                '<span style="color:{series.color}">\u25CF</span> {series.name}: <b>{point.y}</b><br/>',
            shared: true,
            useHTML: true,
        },
        plotOptions: {
            column: {
                pointPadding: 0.15,
                borderWidth: 0,
                borderRadius: 4,
            },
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
                data: [2, 6, 4, 8, 1, 3, 4, 1], // Contoh data, sesuaikan dengan data yang sebenarnya
                color: '#7b83f7',
            },
            {
                name: 'Komitmen',
                type: 'column',
                data: [2, 6, 4, 7, 1, 3, 4, 1], // Contoh data, sesuaikan dengan data yang sebenarnya
                color: '#f57b3f',
            },
            {
                name: 'Realisasi',
                type: 'column',
                data: [2, 6, 5, 8, 1, 3, 4, 1], // Contoh data, sesuaikan dengan data yang sebenarnya
                color: '#3ff579',
            },
        ],
    };

    return (
        <div>
            <HighchartsReact highcharts={Highcharts} options={options} />
        </div>
    );
};

export default ChartBudgetBySector;
