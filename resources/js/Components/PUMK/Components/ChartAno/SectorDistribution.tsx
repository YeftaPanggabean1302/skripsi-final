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
import FilterBox from "../Inputs/FilterBox";
import Table from "../Table/Main/Table";
import { set } from "react-hook-form";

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
    const [sektorPenyaluranData, setSektorPenyaluranData] = useState<
        DataItem[]
    >([]);
    const [mitraData, setMitraData] = useState<DataItem[]>([]);
    const [pembiayaanData, setPembiayaanData] = useState<DataItem[]>([]);
    const [institutionList, setInstitutionList] = useState<DataItem[]>([]);
    const [validationYear, setValidationYear] = React.useState("");
    const [isModalOpen, setModalOpen] = useState(false);
    const [sortColumn, setSortColumn] = useState<string | null>(null);
    const [sortOrder, setSortOrder] = useState(null);
    const [loadingData, setLoadingData] = useState(false);

    useEffect(() => {
        const fetchData = async () => {
            try {
                if (selectedStartYear != "" && selectedEndYear != "") {
                    if (selectedStartYear > selectedEndYear) {
                        setValidationYear(
                            "Tahun Awal tidak boleh lebih besar dari Tahun Akhir!",
                        );
                    } else {
                        setValidationYear(""); // Clear message
                    }
                }
                // const mitraResponse = await axios.get(`${EndPointRoutePumk.SektorPenyalurMitra}`);
                // const pembiayaanResponse = await axios.get(`${EndPointRoutePumk.SektorPenyalurPembiayan}`);
                setLoadingData(true);
                const sektorPenyaluranResponse = await axios.get(
                    `${EndPointRoutePumk.GetSektorPenyaluran}`,
                );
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
                    color: item.color,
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
                        color: item.color,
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

                setSektorPenyaluranData(sektorPenyaluranResponse.data);
                setMitraData(mitraDataWithNumbers);
                setPembiayaanData(pembiayaanDataWithNumbers);
                setInstitutionList(institutionListData);
                setLoadingData(false);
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

            var chart = root.container.children.push(
                am5percent.PieChart.new(root, {
                    innerRadius: 40,
                    layout: root.verticalLayout,
                }),
            );

            var series = chart.series.push(
                am5percent.PieSeries.new(root, {
                    valueField: "value",
                    categoryField: "label",
                }),
            );

            // Set slice colors
            series.slices.template.setAll({
                templateField: "sliceSettings",
            });

            // set the label
            series.labels.template.setAll({
                text: "{label} {valuePercentTotal.formatNumber('#.0')}%",
                fontSize: 12,
                // fontWeight: "bold",
                fontFamily: "Poppins",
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
        <>
            <div className="card card-rounded p-2">
                <div className="d-flex align-items-start justify-content-end">
                    <FilterBox
                        items={YearList}
                        onChange={(value) => {
                            setSelectedStartYear(value);
                        }}
                        defaultValue={selectedStartYear}
                        placeholderOptions={"Tahun Awal"}
                        showError={validationYear}
                        addStyle={{
                            minWidth: "fit-content",
                        }}
                    />

                    <FilterBox
                        items={YearList}
                        onChange={(value) => {
                            setSelectedEndYear(value);
                        }}
                        defaultValue={selectedEndYear}
                        placeholderOptions={"Tahun Akhir"}
                        addStyle={{
                            minWidth: "fit-content",
                        }}
                    />

                    <FilterBox
                        items={institutionList}
                        onChange={setSelectedInstitution}
                        defaultValue={selectedInstitution}
                        placeholderOptions={"Lembaga Penyalur"}
                        selectAll={true}
                        addStyle={{
                            minWidth: "fit-content",
                        }}
                    />
                </div>
            </div>
            <div className="card card-rounded p-4">
                <div className="row">
                    <div className="col-md-6 text-center">
                        <div>
                            <div className="fw-bold">Total Mitra Binaan</div>
                            <div className="fs-4 fw-bold color-light-blue d-flex justify-content-center pt-2 pb-3">
                                <button
                                    className="btn btn-outline-primary-pumk rounded align-middle"
                                    onClick={() => setModalOpen(true)}
                                    style={{
                                        left: "1rem",
                                        position: "absolute",
                                    }}
                                >
                                    <i
                                        className="ti-eye"
                                        title="List Mitra Binaan"
                                    ></i>{" "}
                                    <span className="fs-8">Lihat List</span>
                                </button>
                                <span>
                                    {mitraData.reduce(
                                        (acc, item) => acc + item.value,
                                        0,
                                    )}{" "}
                                    Mitra
                                </span>
                            </div>
                        </div>
                        <div className="card card-rounded border-primary-pumk">
                            <div className="card-body text-center pb-4">
                                <div className="fs-5 fw-bold">
                                    Persentase Mitra Binaan Per Sektor
                                </div>
                                <div
                                    ref={chartRef1}
                                    style={{
                                        width: "100%",
                                        height: "300px",
                                        display:
                                            !loadingData && mitraData.length
                                                ? "block"
                                                : "none",
                                    }}
                                />
                                {loadingData && (
                                    <div
                                        className="mx-auto my-2 d-flex justify-content-center align-items-center bg-light text-dark rounded-circle shadow"
                                        style={{
                                            width: "300px",
                                            height: "300px",
                                        }}
                                    >
                                        <i className="fa fa-spinner fa-pulse fa-3x fa-fw"></i>
                                    </div>
                                )}
                                {!loadingData && !mitraData.length && (
                                    <div
                                        className="mx-auto my-2 d-flex justify-content-center align-items-center bg-light text-dark rounded-circle shadow"
                                        style={{
                                            width: "300px",
                                            height: "300px",
                                        }}
                                    >
                                        Data Tidak Tersedia
                                    </div>
                                )}

                                <div className="fs-6 mt-3">
                                    Rincian Jumlah Mitra Binaan Per Sektor
                                </div>
                                <div className="container mt-4">
                                    <div className="row fs-8">
                                        {sektorPenyaluranData.map(
                                            (sektor, index) => (
                                                <div
                                                    key={index}
                                                    className="col-md-6 mb-3"
                                                >
                                                    <div className="d-flex justify-content-between align-items-center m2-3">
                                                        <div
                                                            style={{
                                                                display: "flex",
                                                                alignItems:
                                                                    "center",
                                                            }}
                                                        >
                                                            <span
                                                                style={{
                                                                    width: "15px",
                                                                    height: "15px",
                                                                    backgroundColor:
                                                                        sektor.color,
                                                                    display:
                                                                        "inline-block",
                                                                    marginRight:
                                                                        "10px",
                                                                    borderRadius:
                                                                        "50%",
                                                                }}
                                                            ></span>
                                                            {sektor.label}
                                                        </div>
                                                        <span>
                                                            {mitraData.find(
                                                                (item) =>
                                                                    item.label.toLowerCase() ===
                                                                    sektor.label.toLowerCase(),
                                                            )?.value || 0}{" "}
                                                            Mitra
                                                        </span>
                                                    </div>
                                                </div>
                                            ),
                                        )}
                                    </div>
                                    <div style={{ height: "18px" }}></div>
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
                                height: "600px",
                                display: "flex",
                                flexDirection: "column",
                            }}
                        >
                            <Table
                                columns={TableColumnListMitraDetail}
                                apiEndpoint={`${EndPointRoutePumk.MitraBinaanListDetailMitra}?start_year=${selectedStartYear}&end_year=${selectedEndYear}&institution=${selectedInstitution}`}
                                linkDetail={``}
                                toCurrencyColumn={["jumlah_pembiayaan"]}
                                dateFormatColumn={[]}
                                yearFormatColumn={[]}
                                showStatusFilter={false}
                                showYearFilter={false}
                                addClassTable="p-0 border-0"
                                sortColumn={sortColumn}
                                sortOrder={sortOrder}
                                setSortColumn={setSortColumn}
                                setSortOrder={setSortOrder}
                            />
                        </div>
                    </Modal>
                    <div className="col-md-6 text-center">
                        <div>
                            <div className="fw-bold">Total Pembiayaan</div>
                            <div className="fs-4 fw-bold color-light-blue d-flex justify-content-center pt-2 pb-3">
                                <span>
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
                                </span>
                            </div>
                        </div>
                        <div className="card card-rounded border-primary-pumk">
                            <div className="card-body text-center pb-4">
                                <div className="fs-5 fw-bold">
                                    Persentase Pembiayaan Per Sektor
                                </div>
                                <div
                                    ref={chartRef2}
                                    style={{
                                        width: "100%",
                                        height: "300px",
                                        display:
                                            !loadingData &&
                                            pembiayaanData.length
                                                ? "block"
                                                : "none",
                                    }}
                                />
                                {loadingData && (
                                    <div
                                        className="mx-auto my-2 d-flex justify-content-center align-items-center bg-light text-dark rounded-circle shadow"
                                        style={{
                                            width: "300px",
                                            height: "300px",
                                        }}
                                    >
                                        <i className="fa fa-spinner fa-pulse fa-3x fa-fw"></i>
                                    </div>
                                )}
                                {!loadingData && !pembiayaanData.length && (
                                    <div
                                        className="mx-auto my-2 d-flex justify-content-center align-items-center bg-light text-dark rounded-circle shadow"
                                        style={{
                                            width: "300px",
                                            height: "300px",
                                        }}
                                    >
                                        Data Tidak Tersedia
                                    </div>
                                )}
                                <div className="fs-6 mt-3">
                                    Rincian Jumlah Pembiayaan Per Sektor
                                </div>
                                <div className="container mt-4">
                                    <div className="row fs-8">
                                        {sektorPenyaluranData.map(
                                            (sektor, index) => (
                                                <div
                                                    key={index}
                                                    className="col-md-6 mb-3"
                                                >
                                                    <div className="d-flex justify-content-between align-items-center m2-3">
                                                        <div
                                                            style={{
                                                                display: "flex",
                                                                alignItems:
                                                                    "center",
                                                            }}
                                                        >
                                                            <span
                                                                style={{
                                                                    width: "15px",
                                                                    height: "15px",
                                                                    backgroundColor:
                                                                        sektor.color,
                                                                    display:
                                                                        "inline-block",
                                                                    marginRight:
                                                                        "10px",
                                                                    borderRadius:
                                                                        "50%",
                                                                }}
                                                            ></span>
                                                            {sektor.label}
                                                        </div>
                                                        <span>
                                                            {convertToJT(
                                                                pembiayaanData.find(
                                                                    (item) =>
                                                                        item.label.toLowerCase() ===
                                                                        sektor.label.toLowerCase(),
                                                                )?.value || 0,
                                                            )}{" "}
                                                        </span>
                                                    </div>
                                                </div>
                                            ),
                                        )}
                                    </div>
                                    <div className="text-right fs-9 fw-bold">
                                        <i>(Angka dalam satuan juta rupiah)</i>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
};

export default SectorDistribution;
