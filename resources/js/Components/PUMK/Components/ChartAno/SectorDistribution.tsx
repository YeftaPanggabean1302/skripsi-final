import React, { useState, useEffect } from "react";
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend,
    Title,
    PieController,
} from "chart.js";
import axios from "axios";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import SelectBox from "../Inputs/SelectBox";
import { YearList } from "@/Enums/YearList";

interface DataItem {
    label: string;
    value: number;
    color: string;
}

const SectorDistribution: React.FC = () => {
    const [selectedYear, setSelectedYear] = useState<string | number>("");
    const [selectedInstitution, setSelectedInstitution] = useState<
        string | number
    >("");
    const [mitraData, setMitraData] = useState<DataItem[]>([]);
    const [pembiayaanData, setPembiayaanData] = useState<DataItem[]>([]);
    const mitraChartRef = React.useRef<HTMLCanvasElement | null>(null);
    const pembiayaanChartRef = React.useRef<HTMLCanvasElement | null>(null);
    const mitraChartInstanceRef = React.useRef(null);
    const pembiayaanChartInstanceRef = React.useRef(null);
    const [institutionList, setInstitutionList] = useState<DataItem[]>([]);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // const mitraResponse = await axios.get(`${EndPointRoutePumk.SektorPenyalurMitra}`);
                // const pembiayaanResponse = await axios.get(`${EndPointRoutePumk.SektorPenyalurPembiayan}`);
                const mitraResponse = await axios.get(
                    `${EndPointRoutePumk.SektorPenyalurMitra}`,
                    {
                        params: {
                            year: selectedYear,
                            institution: selectedInstitution,
                        },
                    },
                );
                const pembiayaanResponse = await axios.get(
                    `${EndPointRoutePumk.SektorPenyalurPembiayan}`,
                    {
                        params: {
                            year: selectedYear,
                            institution: selectedInstitution,
                        },
                    },
                );
                const institutionListResponse = await axios.get(
                    `${EndPointRoutePumk.LembagaPenyalurListData}`,
                );

                // Convert 'value' field to a number
                const mitraDataWithNumbers = mitraResponse.data.map((item) => ({
                    ...item,
                    value: Number(item.value), // Convert value to a number
                }));

                const pembiayaanDataWithNumbers = pembiayaanResponse.data.map(
                    (item) => ({
                        ...item,
                        value: Number(item.value), // Convert value to a number
                    }),
                );

                const institutionListData = institutionListResponse.data.map(
                    (item) => ({
                        label: item.nama_lembaga_penyalur, // Convert value to a number
                        value: item.id, // Convert value to a number
                    }),
                );

                // Add "Semua Lembaga" for default
                institutionListData.unshift({
                    label: "Semua Lembaga",
                    value: "",
                });

                // Add "Semua Tahun" for default
                const allYearExists = YearList.some(
                    (item) => item.label === "Semua Tahun" && item.value === "",
                );

                if (!allYearExists) {
                    YearList.unshift({
                        label: "Semua Tahun",
                        value: "",
                    });
                }

                setMitraData(mitraDataWithNumbers);
                setPembiayaanData(pembiayaanDataWithNumbers);
                setInstitutionList(institutionListData);
            } catch (error) {
                console.error("Error fetching data:", error);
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
            const ctx = mitraChartRef.current.getContext("2d");

            if (mitraChartInstanceRef.current) {
                mitraChartInstanceRef.current.destroy();
            }

            if (ctx) {
                mitraChartInstanceRef.current = new ChartJS(ctx, {
                    type: "pie",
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
                                text: "Persentase Mitra Binaan Per Sektor",
                            },
                            tooltip: {
                                callbacks: {
                                    label: (context) => {
                                        const total = mitraData.reduce(
                                            (sum, data) => sum + data.value,
                                            0,
                                        );
                                        const value = context.raw as number;
                                        const percentage = (
                                            (value / total) *
                                            100
                                        ).toFixed(2);
                                        const valueLabel = `${value} Mitra`;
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
            const ctx = pembiayaanChartRef.current.getContext("2d");

            if (pembiayaanChartInstanceRef.current) {
                pembiayaanChartInstanceRef.current.destroy();
            }

            if (ctx) {
                pembiayaanChartInstanceRef.current = new ChartJS(ctx, {
                    type: "pie",
                    data: {
                        labels: pembiayaanData.map((d) => d.label),
                        datasets: [
                            {
                                data: pembiayaanData.map((d) => d.value),
                                backgroundColor: pembiayaanData.map(
                                    (d) => d.color,
                                ),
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
                                text: "Persentase Pembiayaan Per Sektor",
                            },
                            tooltip: {
                                callbacks: {
                                    label: (context) => {
                                        const total = pembiayaanData.reduce(
                                            (sum, data) => sum + data.value,
                                            0,
                                        );
                                        const value = context.raw as number;
                                        const percentage = (
                                            (value / total) *
                                            100
                                        ).toFixed(2);
                                        const valueLabel =
                                            value >= 1000
                                                ? `${value / 1000} T`
                                                : `${value} JT`;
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

    const handleInstitutionChange = (
        e: React.ChangeEvent<HTMLSelectElement>,
    ) => {
        setSelectedInstitution(e.target.value);
    };

    return (
        // <></>
        <div className="container bg-white rounded shadow p-4">
            <h2 className="text-center mb-4">Data Sektor Penyaluran</h2>

            <div className="row mb-4">
                <div className="col-md-6">
                    <label htmlFor="year-select" className="form-label my-1">
                        Tahun Penyaluran
                    </label>
                    <SelectBox
                        items={YearList}
                        onChange={setSelectedYear}
                        defaultValue={selectedYear}
                        placeholderOptions={"Filter"}
                    />
                </div>

                <div className="col-md-6">
                    <label htmlFor="institution-select" className="form-label">
                        Lembaga Penyalur
                    </label>
                    <SelectBox
                        items={institutionList}
                        onChange={setSelectedInstitution}
                        defaultValue={selectedInstitution}
                        placeholderOptions={"Filter"}
                    />
                </div>
            </div>

            <div className="row">
                <div className="col-md-6 text-center">
                    <div className="card">
                        <div className="card-body">
                            <h5>
                                Total Mitra Binaan:{" "}
                                {mitraData.reduce(
                                    (acc, item) => acc + item.value,
                                    0,
                                )}{" "}
                                Mitra
                            </h5>
                        </div>
                    </div>
                    <div className="card">
                        <div className="card-body text-center">
                            <h5>Persentase Mitra Binaan Per Sektor</h5>
                            {!mitraData.length ? (
                                <div
                                    className="mx-auto my-2 d-flex justify-content-center align-items-center bg-light text-dark rounded-circle shadow"
                                    style={{ width: "300px", height: "300px" }}
                                >
                                    Data Tidak Tersedia
                                </div>
                            ) : (
                                <canvas
                                    ref={mitraChartRef}
                                    width="300"
                                    height="300"
                                ></canvas>
                            )}
                            <h5 className="my-3">
                                Rincian Jumlah Mitra Binaan Per Sektor
                            </h5>
                            <div className="container">
                                <div className="row">
                                    {/* {mitraData.map((item, index) => (
                                        <div
                                            key={index}
                                            className="col-md-6 mb-3"
                                        >
                                            <div className="d-flex justify-content-between align-items-center m2-3">
                                                <div
                                                    style={{
                                                        display: "flex",
                                                        alignItems: "center",
                                                    }}
                                                >
                                                    <span
                                                        style={{
                                                            width: "15px",
                                                            height: "15px",
                                                            backgroundColor:
                                                                item.color,
                                                            display:
                                                                "inline-block",
                                                            marginRight: "10px",
                                                            borderRadius: "50%",
                                                        }}
                                                    ></span>
                                                    {item.label}
                                                </div>
                                                <span>{item.value} Mitra</span>
                                            </div>
                                        </div>
                                    ))} */}
                                    <div className="col-md-6 mb-3">
                                        <div className="d-flex justify-content-between align-items-center m2-3">
                                            <div
                                                style={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                }}
                                            >
                                                <span
                                                    style={{
                                                        width: "15px",
                                                        height: "15px",
                                                        backgroundColor:
                                                            "#2196f3",
                                                        display: "inline-block",
                                                        marginRight: "10px",
                                                        borderRadius: "50%",
                                                    }}
                                                ></span>
                                                Jasa
                                            </div>
                                            <span>
                                                {mitraData.find(
                                                    (item) =>
                                                        item.label.toLowerCase() ===
                                                        "Jasa".toLowerCase(),
                                                )?.value || 0}{" "}
                                                Mitra
                                            </span>
                                        </div>
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <div className="d-flex justify-content-between align-items-center m2-3">
                                            <div
                                                style={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                }}
                                            >
                                                <span
                                                    style={{
                                                        width: "15px",
                                                        height: "15px",
                                                        backgroundColor:
                                                            "#ff5722",
                                                        display: "inline-block",
                                                        marginRight: "10px",
                                                        borderRadius: "50%",
                                                    }}
                                                ></span>
                                                Kerajinan/Kriya
                                            </div>
                                            <span>
                                                {mitraData.find(
                                                    (item) =>
                                                        item.label.toLowerCase() ===
                                                        "Kerajinan/Kriya".toLowerCase(),
                                                )?.value || 0}{" "}
                                                Mitra
                                            </span>
                                        </div>
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <div className="d-flex justify-content-between align-items-center m2-3">
                                            <div
                                                style={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                }}
                                            >
                                                <span
                                                    style={{
                                                        width: "15px",
                                                        height: "15px",
                                                        backgroundColor:
                                                            "#4caf50",
                                                        display: "inline-block",
                                                        marginRight: "10px",
                                                        borderRadius: "50%",
                                                    }}
                                                ></span>
                                                Perdagangan
                                            </div>
                                            <span>
                                                {mitraData.find(
                                                    (item) =>
                                                        item.label.toLowerCase() ===
                                                        "Perdagangan".toLowerCase(),
                                                )?.value || 0}{" "}
                                                Mitra
                                            </span>
                                        </div>
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <div className="d-flex justify-content-between align-items-center m2-3">
                                            <div
                                                style={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                }}
                                            >
                                                <span
                                                    style={{
                                                        width: "15px",
                                                        height: "15px",
                                                        backgroundColor:
                                                            "#9c27b0",
                                                        display: "inline-block",
                                                        marginRight: "10px",
                                                        borderRadius: "50%",
                                                    }}
                                                ></span>
                                                Perkebunan
                                            </div>
                                            <span>
                                                {mitraData.find(
                                                    (item) =>
                                                        item.label.toLowerCase() ===
                                                        "Perkebunan".toLowerCase(),
                                                )?.value || 0}{" "}
                                                Mitra
                                            </span>
                                        </div>
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <div className="d-flex justify-content-between align-items-center m2-3">
                                            <div
                                                style={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                }}
                                            >
                                                <span
                                                    style={{
                                                        width: "15px",
                                                        height: "15px",
                                                        backgroundColor:
                                                            "#ffeb3b",
                                                        display: "inline-block",
                                                        marginRight: "10px",
                                                        borderRadius: "50%",
                                                    }}
                                                ></span>
                                                Pertanian
                                            </div>
                                            <span>
                                                {mitraData.find(
                                                    (item) =>
                                                        item.label.toLowerCase() ===
                                                        "Pertanian".toLowerCase(),
                                                )?.value || 0}{" "}
                                                Mitra
                                            </span>
                                        </div>
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <div className="d-flex justify-content-between align-items-center m2-3">
                                            <div
                                                style={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                }}
                                            >
                                                <span
                                                    style={{
                                                        width: "15px",
                                                        height: "15px",
                                                        backgroundColor:
                                                            "#00bcd4",
                                                        display: "inline-block",
                                                        marginRight: "10px",
                                                        borderRadius: "50%",
                                                    }}
                                                ></span>
                                                Peternakan
                                            </div>
                                            <span>
                                                {mitraData.find(
                                                    (item) =>
                                                        item.label.toLowerCase() ===
                                                        "Peternakan".toLowerCase(),
                                                )?.value || 0}{" "}
                                                Mitra
                                            </span>
                                        </div>
                                    </div>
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
                                {new Intl.NumberFormat("id-ID", {
                                    style: "currency",
                                    currency: "IDR",
                                }).format(
                                    pembiayaanData.reduce(
                                        (acc, item) => acc + item.value,
                                        0,
                                    ),
                                )}
                            </h5>
                        </div>
                    </div>
                    <div className="card">
                        <div className="card-body">
                            <h5>Persentase Pembiayaan Per Sektor</h5>
                            {!pembiayaanData.length ? (
                                <div
                                    className="mx-auto my-2 d-flex justify-content-center align-items-center bg-light text-dark rounded-circle shadow"
                                    style={{ width: "300px", height: "300px" }}
                                >
                                    Data Tidak Tersedia
                                </div>
                            ) : (
                                <canvas
                                    ref={pembiayaanChartRef}
                                    width="300"
                                    height="300"
                                ></canvas>
                            )}
                            <h5 className="my-3">
                                Rincian Jumlah Pembiayaan Per Sektor
                            </h5>
                            <div className="container">
                                <div className="row">
                                    {/* {pembiayaanData.map((item, index) => (
                                        <div
                                            key={index}
                                            className="col-md-6 mb-3"
                                        >
                                            <div className="d-flex justify-content-between align-items-center m2-3">
                                                <div
                                                    style={{
                                                        display: "flex",
                                                        alignItems: "center",
                                                    }}
                                                >
                                                    <span
                                                        style={{
                                                            width: "15px",
                                                            height: "15px",
                                                            backgroundColor:
                                                                item.color,
                                                            display:
                                                                "inline-block",
                                                            marginRight: "10px",
                                                            borderRadius: "50%",
                                                        }}
                                                    ></span>
                                                    {item.label}
                                                </div>
                                                <span>
                                                    {item.value >= 1000
                                                        ? `${
                                                              item.value / 1000
                                                          } T`
                                                        : `${item.value} JT`}
                                                </span>
                                            </div>
                                        </div>
                                    ))} */}
                                    <div className="col-md-6 mb-3">
                                        <div className="d-flex justify-content-between align-items-center m2-3">
                                            <div
                                                style={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                }}
                                            >
                                                <span
                                                    style={{
                                                        width: "15px",
                                                        height: "15px",
                                                        backgroundColor:
                                                            "#2196f3",
                                                        display: "inline-block",
                                                        marginRight: "10px",
                                                        borderRadius: "50%",
                                                    }}
                                                ></span>
                                                Jasa
                                            </div>
                                            <span>
                                                {pembiayaanData.find(
                                                    (item) =>
                                                        item.label.toLowerCase() ===
                                                        "Jasa".toLowerCase(),
                                                )?.value || 0}{" "}
                                                JT
                                            </span>
                                        </div>
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <div className="d-flex justify-content-between align-items-center m2-3">
                                            <div
                                                style={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                }}
                                            >
                                                <span
                                                    style={{
                                                        width: "15px",
                                                        height: "15px",
                                                        backgroundColor:
                                                            "#ff5722",
                                                        display: "inline-block",
                                                        marginRight: "10px",
                                                        borderRadius: "50%",
                                                    }}
                                                ></span>
                                                Kerajinan/Kriya
                                            </div>
                                            <span>
                                                {pembiayaanData.find(
                                                    (item) =>
                                                        item.label.toLowerCase() ===
                                                        "Kerajinan/Kriya".toLowerCase(),
                                                )?.value || 0}{" "}
                                                JT
                                            </span>
                                        </div>
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <div className="d-flex justify-content-between align-items-center m2-3">
                                            <div
                                                style={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                }}
                                            >
                                                <span
                                                    style={{
                                                        width: "15px",
                                                        height: "15px",
                                                        backgroundColor:
                                                            "#4caf50",
                                                        display: "inline-block",
                                                        marginRight: "10px",
                                                        borderRadius: "50%",
                                                    }}
                                                ></span>
                                                Perdagangan
                                            </div>
                                            <span>
                                                {pembiayaanData.find(
                                                    (item) =>
                                                        item.label.toLowerCase() ===
                                                        "Perdagangan".toLowerCase(),
                                                )?.value || 0}{" "}
                                                JT
                                            </span>
                                        </div>
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <div className="d-flex justify-content-between align-items-center m2-3">
                                            <div
                                                style={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                }}
                                            >
                                                <span
                                                    style={{
                                                        width: "15px",
                                                        height: "15px",
                                                        backgroundColor:
                                                            "#9c27b0",
                                                        display: "inline-block",
                                                        marginRight: "10px",
                                                        borderRadius: "50%",
                                                    }}
                                                ></span>
                                                Perkebunan
                                            </div>
                                            <span>
                                                {pembiayaanData.find(
                                                    (item) =>
                                                        item.label.toLowerCase() ===
                                                        "Perkebunan".toLowerCase(),
                                                )?.value || 0}{" "}
                                                JT
                                            </span>
                                        </div>
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <div className="d-flex justify-content-between align-items-center m2-3">
                                            <div
                                                style={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                }}
                                            >
                                                <span
                                                    style={{
                                                        width: "15px",
                                                        height: "15px",
                                                        backgroundColor:
                                                            "#ffeb3b",
                                                        display: "inline-block",
                                                        marginRight: "10px",
                                                        borderRadius: "50%",
                                                    }}
                                                ></span>
                                                Pertanian
                                            </div>
                                            <span>
                                                {pembiayaanData.find(
                                                    (item) =>
                                                        item.label.toLowerCase() ===
                                                        "Pertanian".toLowerCase(),
                                                )?.value || 0}{" "}
                                                JT
                                            </span>
                                        </div>
                                    </div>
                                    <div className="col-md-6 mb-3">
                                        <div className="d-flex justify-content-between align-items-center m2-3">
                                            <div
                                                style={{
                                                    display: "flex",
                                                    alignItems: "center",
                                                }}
                                            >
                                                <span
                                                    style={{
                                                        width: "15px",
                                                        height: "15px",
                                                        backgroundColor:
                                                            "#00bcd4",
                                                        display: "inline-block",
                                                        marginRight: "10px",
                                                        borderRadius: "50%",
                                                    }}
                                                ></span>
                                                Peternakan
                                            </div>
                                            <span>
                                                {pembiayaanData.find(
                                                    (item) =>
                                                        item.label.toLowerCase() ===
                                                        "Peternakan".toLowerCase(),
                                                )?.value || 0}{" "}
                                                JT
                                            </span>
                                        </div>
                                    </div>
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
