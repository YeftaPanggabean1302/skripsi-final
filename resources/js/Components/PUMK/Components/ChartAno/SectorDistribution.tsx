import React, { useState, useEffect } from "react";
import {
    Chart as ChartJS,
    ArcElement,
    Tooltip,
    Legend,
    Title,
    PieController,
    ChartConfiguration,
} from "chart.js";
import ChartDataLabels from "chartjs-plugin-datalabels";
import axios from "axios";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import SelectBox from "../Inputs/SelectBox";
import { YearList } from "@/Enums/YearList";
import { convertToJT } from "@/Utils/convertToJT";
import * as am5 from "@amcharts/amcharts5";
import * as am5percent from "@amcharts/amcharts5/percent";
import am5themes_Animated from "@amcharts/amcharts5/themes/Animated";

// Register the datalabels plugin
// ChartJS.register(ChartDataLabels);

interface DataItem {
    label: string;
    value: number;
    color: string;
}

interface MitraData {
    label: string;
    value: number;
    color: string;
}

interface MitraPieChartProps {
    mitraData: MitraData[];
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
                    // ...item,
                    value: Number(item.value), // Convert value to a number
                    label: item.label,
                    sliceSettings: {
                        fill: am5.color(item.color),
                        stroke: am5.color(item.color),
                        pulled: true,
                    },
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
    const chartRef1 = React.useRef<HTMLDivElement>(null);
    const chartRef2 = React.useRef<HTMLDivElement>(null);
    const root1Ref = React.useRef<am5.Root | null>(null);
    const root2Ref = React.useRef<am5.Root | null>(null);

    useEffect(() => {
        if (!mitraData.length || !pembiayaanData.length) return;
        // Register Chart.js components
        ChartJS.register(ArcElement, Tooltip, Legend, Title, PieController);

        // Chart for Mitra Binaan

        // if (mitraChartRef.current) {
        //     const ctx = mitraChartRef.current.getContext("2d");

        //     if (mitraChartInstanceRef.current) {
        //         mitraChartInstanceRef.current.destroy();
        //     }

        //     if (ctx) {
        //         mitraChartInstanceRef.current = new ChartJS(ctx, {
        //             type: "pie",
        //             data: {
        //                 labels: mitraData.map((d) => d.label),
        //                 datasets: [
        //                     {
        //                         data: mitraData.map((d) => d.value),
        //                         backgroundColor: mitraData.map((d) => d.color),
        //                     },
        //                 ],
        //             },
        //             options: {
        //                 responsive: true,
        //                 plugins: {
        //                     legend: {
        //                         display: false, // Hide default legend
        //                     },
        //                     title: {
        //                         display: true,
        //                         text: "Persentase Mitra Binaan Per Sektor",
        //                     },
        //                     tooltip: {
        //                         callbacks: {
        //                             label: (context) => {
        //                                 const total = mitraData.reduce(
        //                                     (sum, data) => sum + data.value,
        //                                     0,
        //                                 );
        //                                 const value = context.raw as number;
        //                                 const percentage = (
        //                                     (value / total) *
        //                                     100
        //                                 ).toFixed(2);
        //                                 const valueLabel = `${value} Mitra`;
        //                                 // value >= 1000 ? `${value / 1000} T` : `${value} JT`;
        //                                 return `${context.label}: ${valueLabel} (${percentage}%)`;
        //                             },
        //                         },
        //                     },
        //                 },
        //             },
        //             // plugins: [ChartLabel],
        //         });
        //     }
        // }

        // Chart for Pembiayaan
        // if (pembiayaanChartRef.current) {
        //     const ctx = pembiayaanChartRef.current.getContext("2d");

        //     if (pembiayaanChartInstanceRef.current) {
        //         pembiayaanChartInstanceRef.current.destroy();
        //     }

        //     if (ctx) {
        //         pembiayaanChartInstanceRef.current = new ChartJS(ctx, {
        //             type: "pie",
        //             data: {
        //                 labels: pembiayaanData.map((d) => d.label),
        //                 datasets: [
        //                     {
        //                         data: pembiayaanData.map((d) => d.value),
        //                         backgroundColor: pembiayaanData.map(
        //                             (d) => d.color,
        //                         ),
        //                     },
        //                 ],
        //             },
        //             options: {
        //                 responsive: true,
        //                 plugins: {
        //                     legend: {
        //                         display: false, // Hide default legend
        //                     },
        //                     title: {
        //                         display: true,
        //                         text: "Persentase Pembiayaan Per Sektor",
        //                     },
        //                     tooltip: {
        //                         callbacks: {
        //                             label: (context) => {
        //                                 const total = pembiayaanData.reduce(
        //                                     (sum, data) => sum + data.value,
        //                                     0,
        //                                 );
        //                                 const value = context.raw as number;
        //                                 const percentage = (
        //                                     (value / total) *
        //                                     100
        //                                 ).toFixed(2);
        //                                 const valueLabel =
        //                                     value >= 1000
        //                                         ? `${value / 1000} T`
        //                                         : `${value} JT`;
        //                                 return `${context.label}: ${valueLabel} (${percentage}%)`;
        //                             },
        //                         },
        //                     },
        //                 },
        //             },
        //         });
        //     }
        // }

        // Function to create a pie chart
        const createPieChart = (
            chartContainer: HTMLDivElement,
            chartData: any,
            title: string,
        ) => {
            console.log(chartData);

            const root = am5.Root.new(chartContainer);

            root.setThemes([am5themes_Animated.new(root)]);

            const chart = root.container.children.push(
                am5percent.PieChart.new(root, {}),
            );
            const series = chart.series.push(
                am5percent.PieSeries.new(root, {
                    valueField: "value",
                    categoryField: "label",
                    alignLabels: false,
                }),
            );

            // Add data
            series.data.setAll(chartData);
            series.slices.template.setAll({
                templateField: "sliceSettings",
            });
            // Set slice colors

            // series.slices.template.adapters.add("fill", (fill, chartData) => {
            //     const dataContext = chartData.dataItem?.dataContext as DataItem;
            //     return am5.color(dataContext.color);
            // });

            // Customize slices with colors
            // series.slices.template.adapters.add("fill", (fill, target) => {
            //     const dataContext = target.dataItem?.dataContext as {
            //         color: am5.Color;
            //     };

            //     return dataContext?.color ?? fill;
            // });

            // Configure circular labels
            // series.labels.template.setAll({
            //     radius: 10, // Distance of label from slice center
            //     // textType: "circular", // Makes the label circular
            //     text: `{valuePercentTotal.formatNumber('0.a')}%`, // Customize the label content
            //     inside: true, // Place label outside the slice
            //     fill: am5.color(0xffffff), // Label color
            //     fontSize: 12, // Adjust font size
            // });
            series.labels.template.setAll({
                text: "{valuePercentTotal.formatNumber('#.0')}%",
                fontSize: 12,
                fontWeight: "bold",
                fill: am5.color(0x000000), // Optional: Set text color
            });

            return root;
        };

        const data = [
            {
                label: "France",
                value: 100000,
                sliceSettings: {
                    fill: am5.color("#000"),
                    stroke: am5.color("#000"),
                },
            },
            {
                label: "Spain",
                value: 160000,
                sliceSettings: {
                    fill: am5.color("#ff5722"),
                    stroke: am5.color("#ff5722"),
                },
            },
            {
                label: "United Kingdom",
                value: 80000,
                sliceSettings: {
                    fill: am5.color("#4caf50"),
                    stroke: am5.color("#4caf50"),
                },
            },
        ];

        // Initialize charts
        if (chartRef1.current) {
            root1Ref.current = createPieChart(
                chartRef1.current,
                mitraData,
                "Persentase Mitra Binaan Per Sektor",
            );
        }
        if (chartRef2.current) {
            root2Ref.current = createPieChart(
                chartRef2.current,
                pembiayaanData,
                "Persentase Pembiayaan Per Sektor",
            );
        }

        // Cleanup on unmount
        return () => {
            root1Ref.current?.dispose();
            root2Ref.current?.dispose();
        };
    }, [mitraData, pembiayaanData]);

    return (
        // <></>
        <div className="container bg-white rounded shadow p-4">
            <h2 className="text-center mb-4">Data Sektor Penyaluran</h2>

            <div className="row mb-4 d-flex align-items-end">
                <div className="col-2">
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

                <div className="col-3">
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
                                <div
                                    ref={chartRef1}
                                    style={{ width: "100%", height: "300px" }}
                                />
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
                                    minimumFractionDigits: 0,
                                    maximumFractionDigits: 0,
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
                                // <canvas
                                //     ref={pembiayaanChartRef}
                                //     width="300"
                                //     height="300"
                                // ></canvas>
                                <div
                                    ref={chartRef2}
                                    style={{ width: "100%", height: "300px" }}
                                />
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
                                                {convertToJT(
                                                    pembiayaanData.find(
                                                        (item) =>
                                                            item.label.toLowerCase() ===
                                                            "Jasa".toLowerCase(),
                                                    )?.value || 0,
                                                )}{" "}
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
                                                {convertToJT(
                                                    pembiayaanData.find(
                                                        (item) =>
                                                            item.label.toLowerCase() ===
                                                            "Kerajinan/Kriya".toLowerCase(),
                                                    )?.value || 0,
                                                )}{" "}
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
                                                {convertToJT(
                                                    pembiayaanData.find(
                                                        (item) =>
                                                            item.label.toLowerCase() ===
                                                            "Perdagangan".toLowerCase(),
                                                    )?.value || 0,
                                                )}{" "}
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
                                                {convertToJT(
                                                    pembiayaanData.find(
                                                        (item) =>
                                                            item.label.toLowerCase() ===
                                                            "Perkebunan".toLowerCase(),
                                                    )?.value || 0,
                                                )}{" "}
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
                                                {convertToJT(
                                                    pembiayaanData.find(
                                                        (item) =>
                                                            item.label.toLowerCase() ===
                                                            "Pertanian".toLowerCase(),
                                                    )?.value || 0,
                                                )}{" "}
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
                                                {convertToJT(
                                                    pembiayaanData.find(
                                                        (item) =>
                                                            item.label.toLowerCase() ===
                                                            "Peternakan".toLowerCase(),
                                                    )?.value || 0,
                                                )}{" "}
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
