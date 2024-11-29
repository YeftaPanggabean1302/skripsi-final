import React, { useState, useEffect } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, Title, PieController } from 'chart.js';

interface ChartData {
  labels: string[];
  datasets: {
    data: number[];
    backgroundColor: string[];
  }[];
}

const SectorDistribution: React.FC = () => {
  const [selectedYear, setSelectedYear] = useState('');
  const [selectedInstitution, setSelectedInstitution] = useState('');
  const mitraChartRef = React.useRef<HTMLCanvasElement | null>(null);
  const pembiayaanChartRef = React.useRef<HTMLCanvasElement | null>(null);

  const mitraData = [
    { label: 'Perdagangan', value: 105, color: '#4caf50' },
    { label: 'Jasa', value: 65, color: '#2196f3' },
    { label: 'Pertanian', value: 45, color: '#ffeb3b' },
    { label: 'Kerajinan/Kriya', value: 45, color: '#ff5722' },
    { label: 'Perkebunan', value: 85, color: '#9c27b0' },
    { label: 'Peternakan', value: 35, color: '#00bcd4' },
  ];

  const pembiayaanData = [
    { label: 'Perdagangan', value: 3000, color: '#4caf50' }, // 3 T
    { label: 'Jasa', value: 800, color: '#2196f3' }, // 800 JT
    { label: 'Pertanian', value: 2000, color: '#ffeb3b' }, // 2 T
    { label: 'Kerajinan/Kriya', value: 600, color: '#ff5722' }, // 600 JT
    { label: 'Perkebunan', value: 1000, color: '#9c27b0' }, // 1 T
    { label: 'Peternakan', value: 300, color: '#00bcd4' }, // 300 JT
  ];

  useEffect(() => {
    // Register Chart.js components
    ChartJS.register(ArcElement, Tooltip, Legend, Title, PieController);

    // Chart for Mitra Binaan
    if (mitraChartRef.current) {
      const ctx = mitraChartRef.current.getContext('2d');
      if (ctx) {
        new ChartJS(ctx, {
          type: 'pie',
          data: {
            labels: mitraData.map((d) => d.label),
            datasets: [
              {
                data: mitraData.map((d) => d.value),
                backgroundColor: mitraData.map((d) => d.color),
              },
            ],
          },
          options: {
            responsive: true,
            plugins: {
              legend: {
                display: false, // Hide default legend
              },
              title: {
                display: true,
                text: 'Persentase Mitra Binaan Per Sektor',
              },
              tooltip: {
                callbacks: {
                  label: (context) => {
                    const total = mitraData.reduce((sum, data) => sum + data.value, 0);
                    const value = context.raw as number;
                    const percentage = ((value / total) * 100).toFixed(2);
                    const valueLabel =`${value} Mitra`
                      // value >= 1000 ? `${value / 1000} T` : `${value} JT`;
                    return `${context.label}: ${valueLabel} (${percentage}%)`;
                  },
                },
              },
            },
          },
        });
      }
    }

    // Chart for Pembiayaan
    if (pembiayaanChartRef.current) {
      const ctx = pembiayaanChartRef.current.getContext('2d');
      if (ctx) {
        new ChartJS(ctx, {
          type: 'pie',
          data: {
            labels: pembiayaanData.map((d) => d.label),
            datasets: [
              {
                data: pembiayaanData.map((d) => d.value),
                backgroundColor: pembiayaanData.map((d) => d.color),
              },
            ],
          },
          options: {
            responsive: true,
            plugins: {
              legend: {
                display: false, // Hide default legend
              },
              title: {
                display: true,
                text: 'Persentase Pembiayaan Per Sektor',
              },
              tooltip: {
                callbacks: {
                  label: (context) => {
                    const total = pembiayaanData.reduce((sum, data) => sum + data.value, 0);
                    const value = context.raw as number;
                    const percentage = ((value / total) * 100).toFixed(2);
                    const valueLabel =
                      value >= 1000 ? `${value / 1000} T` : `${value} JT`;
                    return `${context.label}: ${valueLabel} (${percentage}%)`;
                  },
                },
              },
            },
          },
        });
      }
    }
  }, []);

  const handleYearChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedYear(e.target.value);
  };

  const handleInstitutionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedInstitution(e.target.value);
  };

  return (
    <div className="container bg-white rounded shadow p-4">
      <h2 className="text-center mb-4">Data Sektor Penyaluran</h2>

      <div className="row mb-4">
        <div className="col-md-6">
          <label htmlFor="year-select" className="form-label">
            Tahun Penyaluran
          </label>
          <select
            id="year-select"
            className="form-select"
            value={selectedYear}
            onChange={handleYearChange}
          >
            <option value="">Filter Tahun</option>
            <option value="2023">2023</option>
            <option value="2024">2024</option>
          </select>
        </div>

        <div className="col-md-6">
          <label htmlFor="institution-select" className="form-label">
            Lembaga Penyalur
          </label>
          <select
            id="institution-select"
            className="form-select"
            value={selectedInstitution}
            onChange={handleInstitutionChange}
          >
            <option value="">Filter Lembaga Penyalur</option>
            <option value="institution1">Lembaga A</option>
            <option value="institution2">Lembaga B</option>
          </select>
        </div>
      </div>

      <div className="row">
        <div className="col-md-6 text-center">
          <h5>Persentase Mitra Binaan Per Sektor</h5>
          <canvas ref={mitraChartRef}></canvas>
          <ul className="list-group mt-3">
            {mitraData.map((item, index) => (
              <li
                key={index}
                className="list-group-item d-flex justify-content-between align-items-center"
              >
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <span
                    style={{
                      width: '15px',
                      height: '15px',
                      backgroundColor: item.color,
                      display: 'inline-block',
                      marginRight: '10px',
                      borderRadius: '50%',
                    }}
                  ></span>
                  {item.label}
                </div>
                <span>{item.value} Mitra</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-md-6 text-center">
          <h5>Persentase Pembiayaan Per Sektor</h5>
          <canvas ref={pembiayaanChartRef}></canvas>
          <ul className="list-group mt-3">
            {pembiayaanData.map((item, index) => (
              <li
                key={index}
                className="list-group-item d-flex justify-content-between align-items-center"
              >
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <span
                    style={{
                      width: '15px',
                      height: '15px',
                      backgroundColor: item.color,
                      display: 'inline-block',
                      marginRight: '10px',
                      borderRadius: '50%',
                    }}
                  ></span>
                  {item.label}
                </div>
                <span>
                  {item.value >= 1000
                    ? `${item.value / 1000} T`
                    : `${item.value} JT`}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default SectorDistribution;
