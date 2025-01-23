import React, { useState, useEffect } from "react";
import axios from "axios";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import SelectBox from "../Inputs/SelectBox";
import { YearList } from "@/Enums/YearList";
import { convertToJT } from "@/Utils/convertToJT";
import * as am5 from "@amcharts/amcharts5";
import * as am5percent from "@amcharts/amcharts5/percent";
import am5themes_Animated from "@amcharts/amcharts5/themes/Animated";
import Modal from "../Modal/Modal";
import { TableColumnListMitraDetail } from "@/Modules/PUMK";
import TablePUMK from "../Table/TablePUMK";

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
    const [selectedStartYear, setSelectedStartYear] = useState<string | number>(
        "",
    );
    const [selectedEndYear, setSelectedEndYear] = useState<string | number>("");
    const [selectedInstitution, setSelectedInstitution] = useState<
        string | number
    >("");
    const [mitraData, setMitraData] = useState<DataItem[]>([]);
    const [pembiayaanData, setPembiayaanData] = useState<DataItem[]>([]);
    const [institutionList, setInstitutionList] = useState<DataItem[]>([]);
    const [validationYear, setValidationYear] = React.useState("");
    const [isModalOpen, setModalOpen] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            try {
                // const mitraResponse = await axios.get(`${EndPointRoutePumk.SektorPenyalurMitra}`);
                // const pembiayaanResponse = await axios.get(`${EndPointRoutePumk.SektorPenyalurPembiayan}`);
                const mitraResponse = await axios.get(
                    `${EndPointRoutePumk.SektorPenyalurMitra}`,
                    {
                        params: {
                            start_year: selectedStartYear,
                            end_year: selectedEndYear,
                            institution: selectedInstitution,
                        },
                    },
                );
                const pembiayaanResponse = await axios.get(
                    `${EndPointRoutePumk.SektorPenyalurPembiayan}`,
                    {
                        params: {
                            start_year: selectedStartYear,
                            end_year: selectedEndYear,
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
                        label: item.label,
                        sliceSettings: {
                            fill: am5.color(item.color),
                            stroke: am5.color(item.color),
                            pulled: true,
                        },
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
    }, [selectedStartYear, selectedEndYear, selectedInstitution]);
    const chartRef1 = React.useRef<HTMLDivElement>(null);
    const chartRef2 = React.useRef<HTMLDivElement>(null);
    const root1Ref = React.useRef<am5.Root | null>(null);
    const root2Ref = React.useRef<am5.Root | null>(null);

    useEffect(() => {
        if (!mitraData.length || !pembiayaanData.length) return;

        // Function to create a pie chart
        const createPieChart = (
            chartContainer: HTMLDivElement,
            chartData: any,
            title: string,
        ) => {
            const root = am5.Root.new(chartContainer);

            root.setThemes([am5themes_Animated.new(root)]);
            // code to remove the logo
            root._logo.dispose();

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

            // Set slice colors
            series.slices.template.setAll({
                templateField: "sliceSettings",
            });

            // set the label
            series.labels.template.setAll({
                text: "{valuePercentTotal.formatNumber('#.0')}%",
                fontSize: 12,
                fontWeight: "bold",
                fill: am5.color(0x000000), // Optional: Set text color
            });

            // Add data
            series.data.setAll(chartData);

            return root;
        };

        // Chart for Mitra Binaan
        if (chartRef1.current) {
            root1Ref.current = createPieChart(
                chartRef1.current,
                mitraData,
                "Persentase Mitra Binaan Per Sektor",
            );
        }
        // Chart for Pembiayaan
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

            <div className="row mb-4 d-flex align-items-start">
                <div className="col-3">
                    <label htmlFor="institution-select" className="form-label">
                        <small>Lembaga Penyalur</small>
                    </label>
                    <SelectBox
                        items={institutionList}
                        onChange={setSelectedInstitution}
                        defaultValue={selectedInstitution}
                        placeholderOptions={"Filter"}
                    />
                </div>
                <div className="col-2">
                    <label htmlFor="year-select" className="form-label my-1">
                        <small>Tahun Awal</small>
                    </label>
                    <SelectBox
                        items={YearList}
                        onChange={(value) => {
                            setSelectedStartYear(value);
                            if (value > selectedEndYear) {
                                setValidationYear(
                                    "Tahun Awal tidak boleh lebih besar dari Tahun Akhir!",
                                );
                            } else {
                                setValidationYear(""); // Clear message
                            }
                        }}
                        defaultValue={selectedStartYear}
                        placeholderOptions={"Filter"}
                        showError={validationYear}
                    />
                </div>
                <div className="mt-4 pt-2">&nbsp;-&nbsp;</div>
                <div className="col-2">
                    <label htmlFor="year-select" className="form-label my-1">
                        <small>Tahun Akhir</small>
                    </label>
                    <SelectBox
                        items={YearList}
                        onChange={(value) => {
                            setSelectedEndYear(value);
                            if (selectedStartYear > value) {
                                setValidationYear(
                                    "Tahun Awal tidak boleh lebih besar dari Tahun Akhir!",
                                );
                            } else {
                                setValidationYear(""); // Clear message
                            }
                        }}
                        defaultValue={selectedEndYear}
                        placeholderOptions={"Filter"}
                    />
                </div>
            </div>

            <div className="row">
                <div className="col-md-6 text-center">
                    <div className="card">
                        <div className="card-body table-secondary d-flex align-items-center justify-content-center">
                            <h5>
                                Total Mitra Binaan:{" "}
                                {mitraData.reduce(
                                    (acc, item) => acc + item.value,
                                    0,
                                )}{" "}
                                Mitra
                            </h5>
                            <i
                                className="ti-eye mx-3"
                                title="List Mitra Binaan"
                                onClick={() => setModalOpen(true)}
                                style={{ cursor: "pointer" }}
                            ></i>
                        </div>
                    </div>
                    <div className="card">
                        <div className="card-body text-center pb-5">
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
                            <div className="container mt-4">
                                <div className="row">
                                    {/* DON'T REMOVE THIS!! This code for future implementation of dynamic "Sektor Penyalur" */}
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
                <Modal
                    title="List Mitra Binaan"
                    isOpen={isModalOpen}
                    addClass="modal-lg"
                    addStyle={{ maxWidth: "80%" }}
                    onClose={() => setModalOpen(false)}
                >
                    <div
                        style={{
                            height: "650px",
                            overflowY: "auto",
                        }}
                    >
                        <TablePUMK
                            linkAdd={``}
                            linkDetail={``}
                            showButtonAdd={false}
                            showSearch={false}
                            showStatusFilter={false}
                            showYearFilter={false}
                            addClassCard="p-0 border-0"
                            columns={TableColumnListMitraDetail}
                            apiEndpoint={`${EndPointRoutePumk.MitraBinaanListDetailMitra}?start_year=${selectedStartYear}&end_year=${selectedEndYear}&institution=${selectedInstitution}`}
                            toCurrencyColumn={["jumlah_pembiayaan"]}
                        />
                    </div>
                </Modal>
                <div className="col-md-6 text-center">
                    <div className="card">
                        <div className="card-body table-secondary">
                            <h5>
                                Total Pembiayaan :{" "}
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
                        <div className="card-body text-center pb-4">
                            <h5>Persentase Pembiayaan Per Sektor</h5>
                            {!pembiayaanData.length ? (
                                <div
                                    className="mx-auto my-2 d-flex justify-content-center align-items-center bg-light text-dark rounded-circle shadow"
                                    style={{ width: "300px", height: "300px" }}
                                >
                                    Data Tidak Tersedia
                                </div>
                            ) : (
                                <div
                                    ref={chartRef2}
                                    style={{ width: "100%", height: "300px" }}
                                />
                            )}
                            <h5 className="mt-3">
                                Rincian Jumlah Pembiayaan Per Sektor
                            </h5>
                            <div className="container mt-4">
                                <div className="row">
                                    {/* DON'T REMOVE THIS!! This code for future implementation of dynamic "Sektor Penyalur" */}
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
                                <small className="my-3 text-danger">
                                    <strong>
                                        (*Notes: Disajikan dalam jutaan rupiah)
                                    </strong>
                                </small>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default SectorDistribution;
