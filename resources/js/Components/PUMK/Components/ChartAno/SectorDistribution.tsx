import React, { useState, useEffect } from 'react';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, Title, PieController } from 'chart.js';
import axios from 'axios';
import { EndPointRoutePumk, RoutePUMK } from '@/Enums/RoutePUMK';

interface DataItem {
  label: string;
  value: number;
  color: string;
}

const SectorDistribution: React.FC = () => {
  const [selectedYear, setSelectedYear] = useState('');
  const [selectedInstitution, setSelectedInstitution] = useState('');
  const [mitraData, setMitraData] = useState<DataItem[]>([]);
  const [pembiayaanData, setPembiayaanData] = useState<DataItem[]>([]);
  const mitraChartRef = React.useRef<HTMLCanvasElement | null>(null);
  const pembiayaanChartRef = React.useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // const mitraResponse = await axios.get(`${EndPointRoutePumk.SektorPenyalurMitra}`);
        // const pembiayaanResponse = await axios.get(`${EndPointRoutePumk.SektorPenyalurPembiayan}`);
        const mitraResponse = await axios.get(`${EndPointRoutePumk.SektorPenyalurMitra}`, {
          params: {
            year: 1999,
            institution: selectedInstitution,
          },
        });
        const pembiayaanResponse = await axios.get(`${EndPointRoutePumk.SektorPenyalurPembiayan}`, {
          params: {
            year: selectedYear,
            institution: selectedInstitution,
          },
        });
        // Convert 'value' field to a number
        const mitraDataWithNumbers = mitraResponse.data.map((item) => ({
          ...item,
          value: Number(item.value), // Convert value to a number
        }));
        
        const pembiayaanDataWithNumbers = pembiayaanResponse.data.map((item) => ({
          ...item,
          value: Number(item.value), // Convert value to a number
        }));
  
        setMitraData(mitraDataWithNumbers);
        setPembiayaanData(pembiayaanDataWithNumbers);
      } catch (error) {
        console.error('Error fetching data:', error);
      }
    };
    fetchData();
  }, [selectedYear, selectedInstitution]);

  useEffect(() => {

    if (!mitraData.length || !pembiayaanData.length) return;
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
  }, [mitraData, pembiayaanData]);

  const handleYearChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedYear(e.target.value);
  };

  const handleInstitutionChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setSelectedInstitution(e.target.value);
  };
 
  return (
    // <></>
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
          <div className="card">
            <div className="card-body">
            <h5>Total Mitra Binaan: {mitraData.reduce((acc, item) => acc + item.value, 0)} Mitra</h5>
            </div>
          </div>
          <div className="card">
            <div className="card-body">
              <h5>Persentase Mitra Binaan Per Sektor</h5>
              <canvas ref={mitraChartRef} width="300" height="300"></canvas>
              <h5 className="my-3">Rincian Jumlah Mitra Binaan Per Sektor</h5>
              <div className="container">
                <div className="row">
                  {mitraData.map((item, index) => (
                    <div key={index} className="col-md-6 mb-3">
                      <div className="d-flex justify-content-between align-items-center m2-3">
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
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>          
        </div>

        <div className="col-md-6 text-center">
          <div className="card">
            <div className="card-body"> 
              <h5>
                Total Pembiayaan :  
                {new Intl.NumberFormat('id-ID', {
                  style: 'currency',
                  currency: 'IDR',
                }).format(pembiayaanData.reduce((acc, item) => acc + item.value, 0))}
              </h5>
            </div>
          </div>
          <div className="card">
            <div className="card-body">
              <h5>Persentase Pembiayaan Per Sektor</h5>
              <canvas ref={pembiayaanChartRef} width="300" height="300"></canvas>
              <h5 className="my-3">Rincian Jumlah Pembiayaan Per Sektor</h5>
              <div className="container">
                <div className="row">
                  {pembiayaanData.map((item, index) => (
                    <div key={index} className="col-md-6 mb-3">
                      <div className="d-flex justify-content-between align-items-center m2-3">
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
                      </div>
                      </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SectorDistribution;
