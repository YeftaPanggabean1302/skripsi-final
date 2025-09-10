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

    const [yearFilter, setYearFilter] = useState<any>(props.year);
    const [showAnimated, setShowAnimated] = useState(false);
    const [chartData, setChartData] = useState<ChartData | null>(null);
    const [isLoading, setIsLoading] = useState(false);
    const [anggaran, setAnggaran] = useState<AnggaranPerSektor | null>(null);
    const [anggaranPerWilayah, setAnggaranPerWilayah] =
        useState<AnggaranPerWilayah | null>(null);
    const [selectedStakeholder, setSelectedStakeholder] = useState<any>(
        Array.isArray(props.jenisStakeholder) &&
            props.jenisStakeholder.length > 0
            ? props.jenisStakeholder[0].value
            : null,
    );
    const [startYearFilter, setStartYearFilter] = useState<any>(props.year);
    const [endYearFilter, setEndYearFilter] = useState<any>(props.year);
    const [selectedStakeholderWilayah, setSelectedStakeholderWilayah] =
        useState<any>(
            Array.isArray(props.jenisStakeholder) &&
                props.jenisStakeholder.length > 0
                ? props.jenisStakeholder[0].value
                : null,
        );
    const [isOpenModal, setIsOpenModal] = useState(false);
    const [selectedPoint, setSelectedPoint] = useState<any>(null);
    const stakeholderType = props.jenisStakeholder;

    useEffect(() => {
        setShowAnimated(false);
        setIsLoading(true); // Set loading true before fetching
        Promise.all([
            fetchDetails(yearFilter),
            fetchAnggaranPerWilayah(
                startYearFilter,
                endYearFilter,
                selectedStakeholderWilayah,
            ),
        ]).finally(() => {
            setIsLoading(false); // Set loading false after all fetches
        });
        const timer = setTimeout(() => setShowAnimated(true), 50);

        return () => clearTimeout(timer);
    }, [
        yearFilter,
        startYearFilter,
        endYearFilter,
        selectedStakeholderWilayah,
    ]);

    useEffect(() => {
        // Only fetch anggaran for ChartBudgetBySector when selectedStakeholder or yearFilter changes
        fetchAnggaranPerSektor(yearFilter, selectedStakeholder);
        // No loading state here to avoid affecting other charts
    }, [yearFilter, selectedStakeholder]);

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
                        <CardNoHeader
                            addStyle={{
                                margin: "5px",
                                boxShadow:
                                    "rgb(224 224 224 / 0%) 0px 0px 9px 3px, rgba(0, 0, 0, 0.15) 0px 0px 7px",
                                opacity: showAnimated ? 1 : 0,
                                transform: showAnimated
                                    ? "translateY(0)"
                                    : "translateY(30px)",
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
                                    height={500}
                                    loading={isLoading}
                                />
                            </div>
                        </CardNoHeader>
                    </div>
                    <div className="col-7">
                        <CardNoHeader
                            addStyle={{
                                margin: "5px",
                                boxShadow:
                                    "rgb(224 224 224 / 0%) 0px 0px 9px 3px, rgba(0, 0, 0, 0.15) 0px 0px 7px",
                                opacity: showAnimated ? 1 : 0,
                                transform: showAnimated
                                    ? "translateY(0)"
                                    : "translateY(30px)",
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
                                        <FilterBox
                                            items={
                                                Array.isArray(stakeholderType)
                                                    ? stakeholderType
                                                    : []
                                            }
                                            onChange={setSelectedStakeholder}
                                            defaultValue={selectedStakeholder}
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
                                />
                            </div>
                        </CardNoHeader>
                        <CardNoHeader
                            addStyle={{
                                margin: "5px",
                                boxShadow:
                                    "rgb(224 224 224 / 0%) 0px 0px 9px 3px, rgba(0, 0, 0, 0.15) 0px 0px 7px",
                                opacity: showAnimated ? 1 : 0,
                                transform: showAnimated
                                    ? "translateY(0)"
                                    : "translateY(30px)",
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
                                    <FilterBox
                                        items={YearList}
                                        onChange={setStartYearFilter}
                                        defaultValue={startYearFilter}
                                        placeholderOptions={"Year"}
                                        selectAll={true}
                                        addStyle={{
                                            fontSize: "0.9rem",
                                            minWidth: "fit-content",
                                        }}
                                    />
                                    &nbsp;-&nbsp;
                                    <FilterBox
                                        items={YearList}
                                        onChange={setEndYearFilter}
                                        defaultValue={endYearFilter}
                                        placeholderOptions={"Year"}
                                        selectAll={true}
                                        addStyle={{
                                            fontSize: "0.9rem",
                                            minWidth: "fit-content",
                                        }}
                                    />
                                    &nbsp;&nbsp;
                                    <FilterBox
                                        items={
                                            Array.isArray(stakeholderType)
                                                ? stakeholderType
                                                : []
                                        }
                                        onChange={setSelectedStakeholderWilayah}
                                        defaultValue={
                                            selectedStakeholderWilayah
                                        }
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
                                    height={200}
                                    isClick={true}
                                    onChartPointClick={(point) => {
                                        setSelectedPoint(point);
                                        setIsOpenModal(true);
                                    }}
                                    loading={isLoading}
                                />
                            </div>
                        </CardNoHeader>
                    </div>
                </div>
                {isOpenModal && (
                    <Modal
                        isOpen={isOpenModal}
                        onClose={() => setIsOpenModal(false)}
                        title={`List Detil Anggaran Regulator Wilayah ${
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
                                selectedPoint ? selectedPoint.options.name : ""
                            }&startYear=${startYearFilter}&endYear=${endYearFilter}&stakeholderType=${selectedStakeholderWilayah}`}
                            showStatusFilter={false}
                            showYearFilter={false}
                            showSearch={false}
                            yearFormatColumn={[""]}
                            dateFormatColumn={[""]}
                            toCurrencyColumn={["jumlah_anggaran"]}
                            showButtonAdd={false}
                        />
                    </Modal>
                )}
            </CardNoHeader>
        </MainTJSL>
    );
};

export default Index;
