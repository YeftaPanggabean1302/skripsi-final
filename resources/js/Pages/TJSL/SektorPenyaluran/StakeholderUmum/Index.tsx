import React, { useState, useEffect } from "react";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import CardNoHeader from "@/Components/TJSL/Components/Cards/CardNoHeader";
import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import FilterBox from "@/Components/TJSL/Components/Inputs/FilterBox";
import { YearList } from "@/Enums/YearList";
import PieDonutChart from "@/Components/TJSL/Components/Chart/PieDonutChart";
import axios from "axios";
import { usePage } from "@inertiajs/inertia-react";
import ChartBudgetBySector from "@/Components/TJSL/Components/Chart/ChartBudgetBySector";
import { set } from "lodash";
import Modal from "@/Components/TJSL/Components/Modal/Modal";
import TableTJSL from "@/Components/TJSL/Components/Table/TableTJSL";
import { TabledataDetailWilayah } from "@/Modules/TJSL/Data/Table";

interface ChartDataItem {
    name: string;
    y: number;
    total: number;
}
type ChartData = ChartDataItem[];

interface AnggaranPerSektor {
    anggaran: any; // Adjust type as needed
}

interface AnggaranPerWilayah {
    anggaranPerWilayah: any; // Adjust type as needed
}

const Index = () => {
    const { props } = usePage();

    // Filter General (for Per-Stakeholder & Per-Sektor)
    const [yearFilter, setYearFilter] = useState<any>(props.year);

    // Per-Sektor chart filters
    const [sectorStakeholder, setSectorStakeholder] = useState<any>(
        Array.isArray(props.jenisStakeholder) &&
            props.jenisStakeholder.length > 0
            ? props.jenisStakeholder[0].value
            : null,
    );

    // Wilayah chart filters (unchanged)
    const [wilayahStartYear, setWilayahStartYear] = useState<any>(props.year);
    const [wilayahEndYear, setWilayahEndYear] = useState<any>(props.year);
    const [wilayahStakeholder, setWilayahStakeholder] = useState<any>(
        Array.isArray(props.jenisStakeholder) &&
            props.jenisStakeholder.length > 0
            ? props.jenisStakeholder[0].value
            : null,
    );

    const [chartData, setChartData] = useState<ChartData | null>(null);
    const [isLoadingChartData, setIsLoadingChartData] = useState(false);
    const [anggaran, setAnggaran] = useState<AnggaranPerSektor | null>(null);
    const [isLoadingAnggaran, setIsLoadingAnggaran] = useState(false);
    const [anggaranPerWilayah, setAnggaranPerWilayah] =
        useState<AnggaranPerWilayah | null>(null);
    const [isLoadingWilayah, setIsLoadingWilayah] = useState(false);

    const [isOpenModal, setIsOpenModal] = useState(false);
    const [selectedPoint, setSelectedPoint] = useState<any>(null);
    const [modalStartYear, setModalStartYear] = useState<any>(null);
    const [modalEndYear, setModalEndYear] = useState<any>(null);
    const [modalStakeholderWilayah, setModalStakeholderWilayah] =
        useState<any>(null);
    const stakeholderType = props.jenisStakeholder;

    // Effect for Grafik Data Bantuan TJSL Per-Stakeholder (only yearFilter)
    useEffect(() => {
        setIsLoadingChartData(true);
        fetchDetails(yearFilter).finally(() => setIsLoadingChartData(false));
    }, [yearFilter]);

    // Effect for Grafik Anggaran Per-Sektor (yearFilter + sectorStakeholder)
    useEffect(() => {
        setIsLoadingAnggaran(true);
        fetchAnggaranPerSektor(yearFilter, sectorStakeholder).finally(() =>
            setIsLoadingAnggaran(false),
        );
    }, [yearFilter, sectorStakeholder]);

    // Effect for Wilayah chart (unchanged)
    useEffect(() => {
        setIsLoadingWilayah(true);
        fetchAnggaranPerWilayah(
            wilayahStartYear,
            wilayahEndYear,
            wilayahStakeholder,
        ).finally(() => setIsLoadingWilayah(false));
    }, [wilayahStartYear, wilayahEndYear, wilayahStakeholder]);

    const fetchDetails = async (tahun) => {
        try {
            const res = await axios.get(
                `${EndPointRouteTJSL.SektorPenyaluranStakeholderUmumGetDataTotalBantuan}`,
                { params: { tahun: tahun } },
            );
            if (res.data) {
                setChartData(res.data);
            }
        } catch (e) {
            // Optionally handle error
        }
    };

    const fetchAnggaranPerSektor = async (tahun, stakeholderType) => {
        try {
            const res = await axios.get(
                `${EndPointRouteTJSL.SektorPenyaluranStakeholderUmumAnggaranPerSektor}`,
                { params: { tahun: tahun, stakeholderType: stakeholderType } },
            );

            if (res.data) {
                setAnggaran(res.data);
            }
        } catch (e) {
            // Optionally handle error
        }
    };

    const fetchAnggaranPerWilayah = async (
        startYear,
        endYear,
        stakeholderType,
    ) => {
        try {
            const res = await axios.get(
                `${EndPointRouteTJSL.SektorPenyaluranStakeholderUmumAnggaranPerWilayah}`,
                {
                    params: {
                        startYear: startYear,
                        endYear: endYear,
                        stakeholderType: stakeholderType,
                    },
                },
            );

            if (res.data) {
                setAnggaranPerWilayah(res.data);
            }
        } catch (e) {
            // Optionally handle error
        }
    };

    // When opening modal, set modal filter states from current wilayah chart filter values
    const handleChartPointClick = (point) => {
        setSelectedPoint(point);
        setModalStartYear(wilayahStartYear);
        setModalEndYear(wilayahEndYear);
        setModalStakeholderWilayah(wilayahStakeholder);
        setIsOpenModal(true);
    };

    return (
        <MainTJSL
            header="Stakeholder Umum"
            title="Data Stakeholder Umum"
            secondTitle=""
            hasSecondTitle={false}
        >
            <div className="search-container">
                <div className="col-4"></div>
                <div className="col-8 filter-options d-flex flex-row-reverse align-items-center">
                    {/* Filter General */}
                    <FilterBox
                        items={YearList}
                        onChange={setYearFilter}
                        defaultValue={yearFilter}
                        placeholderOptions={"Tahun"}
                        selectAll={true}
                        addStyle={{
                            fontSize: "0.9rem",
                            minWidth: "fit-content",
                        }}
                    />
                </div>
            </div>

            <CardNoHeader addClassCard="mt-3">
                <div className="d-flex">
                    <div className="col-5">
                        {/* Grafik Data Bantuan TJSL Per-Stakeholder */}
                        <CardNoHeader
                            addStyle={{
                                margin: "5px",
                                boxShadow:
                                    "rgb(224 224 224 / 0%) 0px 0px 9px 3px, rgba(0, 0, 0, 0.15) 0px 0px 7px",
                                opacity: 1,
                                transform: "translateY(0)",
                                transition:
                                    "opacity 0.6s ease, transform 0.6s cubic-bezier(.68,-0.55,.27,1.55)",
                            }}
                        >
                            <div className="fs-7 fw-bold">
                                Grafik Data Bantuan TJSL Per-Stakeholder
                            </div>
                            <div>
                                <PieDonutChart
                                    chartData={chartData}
                                    height={600}
                                    loading={isLoadingChartData}
                                />
                            </div>
                        </CardNoHeader>

                        {/* End Grafik Data Bantuan TJSL Per-Stakeholder */}
                    </div>

                    <div className="col-7">
                        {/* Grafik Anggaran Per-Sektor */}
                        <CardNoHeader
                            addStyle={{
                                margin: "5px",
                                boxShadow:
                                    "rgb(224 224 224 / 0%) 0px 0px 9px 3px, rgba(0, 0, 0, 0.15) 0px 0px 7px",
                                opacity: 1,
                                transform: "translateY(0)",
                                transition:
                                    "opacity 0.6s ease, transform 0.6s cubic-bezier(.68,-0.55,.27,1.55)",
                            }}
                        >
                            <div>
                                <div className="d-flex justify-content-between">
                                    <div className="fs-7 fw-bold">
                                        Grafik Anggaran Per-Sektor
                                    </div>
                                    <div
                                        className="d-flex align-items-center mb-3 p-2"
                                        style={{
                                            backgroundColor: "#1e293b",
                                            borderRadius: "40px",
                                        }}
                                    >
                                        <div className="d-flex align-items-center mx-2">
                                            <div
                                                style={{
                                                    width: 14,
                                                    height: 12,
                                                    backgroundColor: "#7b83f7",
                                                    borderRadius: "50%",
                                                    marginRight: 6,
                                                }}
                                            ></div>
                                            <span className="fs-9 text-white">
                                                Alokasi
                                            </span>
                                        </div>
                                        <div className="d-flex align-items-center mx-2">
                                            <div
                                                style={{
                                                    width: 14,
                                                    height: 12,
                                                    backgroundColor: "#f57b3f",
                                                    borderRadius: "50%",
                                                    marginRight: 6,
                                                }}
                                            ></div>
                                            <span className="fs-9 text-white">
                                                Komitmen
                                            </span>
                                        </div>
                                        <div className="d-flex align-items-center mx-2">
                                            <div
                                                style={{
                                                    width: 14,
                                                    height: 12,
                                                    backgroundColor: "#3ff579",
                                                    borderRadius: "50%",
                                                    marginRight: 6,
                                                }}
                                            ></div>
                                            <span className="fs-9 text-white">
                                                Realisasi
                                            </span>
                                        </div>
                                    </div>
                                    <div
                                        className="d-flex align-items-center"
                                        style={{ marginTop: "-16px" }}
                                    >
                                        {/* Stakeholder filter for Per-Sektor chart only */}
                                        <FilterBox
                                            items={
                                                Array.isArray(stakeholderType)
                                                    ? stakeholderType
                                                    : []
                                            }
                                            onChange={setSectorStakeholder}
                                            defaultValue={sectorStakeholder}
                                            placeholderOptions={"Stakeholder"}
                                            selectAll={true}
                                            addStyle={{
                                                fontSize: "0.9rem",
                                                minWidth: "fit-content",
                                            }}
                                            HasSelectedAll={false}
                                        />
                                    </div>
                                </div>
                                <ChartBudgetBySector
                                    anggaran={anggaran}
                                    height={200}
                                    loading={isLoadingAnggaran}
                                />
                            </div>
                            {/* End Grafik Anggaran Per-Sektor */}
                        </CardNoHeader>

                        {/* Sektor Penyaluran Wilayah */}
                        <CardNoHeader
                            addStyle={{
                                margin: "5px",
                                boxShadow:
                                    "rgb(224 224 224 / 0%) 0px 0px 9px 3px, rgba(0, 0, 0, 0.15) 0px 0px 7px",
                                opacity: 1,
                                transform: "translateY(0)",
                                transition:
                                    "opacity 0.6s ease, transform 0.6s cubic-bezier(.68,-0.55,.27,1.55)",
                            }}
                        >
                            <div className="d-flex justify-content-between">
                                <div className="fs-7 fw-bold">
                                    Grafik Anggaran Penyebaran Wilayah
                                </div>
                                <div
                                    className="d-flex align-items-center"
                                    style={{ marginTop: "-16px" }}
                                >
                                    {/* Start Year Filter */}
                                    <FilterBox
                                        items={YearList}
                                        onChange={setWilayahStartYear}
                                        defaultValue={wilayahStartYear}
                                        placeholderOptions={"Year"}
                                        selectAll={true}
                                        addStyle={{
                                            fontSize: "0.9rem",
                                            minWidth: "fit-content",
                                        }}
                                    />
                                    <span
                                        className="d-flex align-items-center"
                                        style={{
                                            fontSize: "1.2em",
                                        }}
                                    >
                                        -
                                    </span>
                                    {/* End Year Filter */}
                                    <FilterBox
                                        items={YearList}
                                        onChange={setWilayahEndYear}
                                        defaultValue={wilayahEndYear}
                                        placeholderOptions={"Year"}
                                        selectAll={true}
                                        addStyle={{
                                            fontSize: "0.9rem",
                                            minWidth: "fit-content",
                                        }}
                                    />
                                    &nbsp;&nbsp;
                                    {/* Stakeholder Type Filter */}
                                    <FilterBox
                                        items={
                                            Array.isArray(stakeholderType)
                                                ? stakeholderType
                                                : []
                                        }
                                        onChange={setWilayahStakeholder}
                                        defaultValue={wilayahStakeholder}
                                        placeholderOptions={"Stakeholder"}
                                        selectAll={true}
                                        addStyle={{
                                            fontSize: "0.9rem",
                                            minWidth: "fit-content",
                                        }}
                                        HasSelectedAll={false}
                                    />
                                </div>
                            </div>
                            <div>
                                <PieDonutChart
                                    chartData={anggaranPerWilayah}
                                    height={300}
                                    isClick={true}
                                    onChartPointClick={handleChartPointClick}
                                    loading={isLoadingWilayah}
                                />
                            </div>
                        </CardNoHeader>
                        {/* End Sektor Penyaluran Wilayah */}
                    </div>
                </div>
                {isOpenModal && (
                    <Modal
                        isOpen={isOpenModal}
                        onClose={() => setIsOpenModal(false)}
                        title={`List Detil Anggaran ${
                            selectedPoint
                                ? selectedPoint.options.stakeholder
                                : ""
                        } Wilayah ${
                            selectedPoint ? selectedPoint.options.name : ""
                        }`}
                        addStyle={{ minWidth: "60vw", minHeight: "70vh" }}
                    >
                        <TableTJSL
                            linkAdd={``}
                            linkDetail={``}
                            columns={TabledataDetailWilayah}
                            apiEndpoint={`${
                                EndPointRouteTJSL.SektorPenyaluranStakeholderUmumGetDataDetailWilayah
                            }?wilayah=${
                                selectedPoint ? selectedPoint.wilayah_id : ""
                            }&startYear=${modalStartYear}&endYear=${modalEndYear}&stakeholderType=${modalStakeholderWilayah}`}
                            showStatusFilter={false}
                            showYearFilter={false}
                            showSearch={false}
                            yearFormatColumn={[""]}
                            dateFormatColumn={[""]}
                            toCurrencyColumn={["jumlah_anggaran"]}
                            showButtonAdd={false}
                            filterShown={false}
                        />
                    </Modal>
                )}
            </CardNoHeader>
        </MainTJSL>
    );
};

export default Index;
