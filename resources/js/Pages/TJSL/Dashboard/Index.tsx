import React, { useState, useEffect } from "react";
import MainTJSL from "@/Layouts/MainTJSL";
import { usePage } from "@inertiajs/inertia-react";
import FilterBox from "@/Components/TJSL/Components/Inputs/FilterBox";
import { EndPointRouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import { YearListNum } from "@/Enums/YearList";
import CardNoHeader from "@/Components/TJSL/Components/Cards/CardNoHeader";
import ProgressBar from "./ProgressBar";
import GoogleMapsTJSL from "@/Components/PUMK/Components/Maps/GoogleMapsTJSL";
import Axios from "axios";
import DonutChart from "./DonutChart";
import BarChart from "./BarChart";

const Index = () => {
    const { props } = usePage();
    const curYear = new Date().getFullYear();
    const curMonth = new Date().getMonth() + 1;

    const [yearFilter, setYearFilter] = useState<any>(curYear);
    const [monthFilter, setMonthFilter] = useState<any>(curMonth);
    const [progressBarData, setProgressBarData] = useState<any>({});
    const [activeProvince, setActiveProvince] = useState<{ name: string }[] | null>(null);
    const [firstYear, setFirstYear] = useState<number>(curYear);
    const [secondYear, setSecondYear] = useState<number>(curYear + 3);
    const [donutData, setDonutData] = useState<any>({
        alokasi: [],
        realisasi: [],
        komitmen: [],
    });
    const [donutLoading, setDonutLoading] = useState<boolean>(false); // Add loading state
    const [barChartData, setBarChartData] = useState<any>({
        categories: [],
        series: [],
    });
    const [barChartLoading, setBarChartLoading] = useState<boolean>(false);
    const [activeProvinceLoading, setActiveProvinceLoading] = useState<boolean>(true);

    // When first year changes, set secondYear to firstYear + 3 (default select)
    useEffect(() => {
        setSecondYear(firstYear + 3);
    }, [firstYear]);

    useEffect(() => {
        Axios.get(`${EndPointRouteTJSL.DashboardProgressBar}`, {
            params: { year: yearFilter, month: monthFilter },
        }).then((res) => setProgressBarData(res.data));
    }, [yearFilter, monthFilter]);

    useEffect(() => {
        setDonutLoading(true); // Start loading
        Axios.get(`${EndPointRouteTJSL.DashboardDonutChart}`, {
            params: { year: yearFilter },
        })
            .then((res) => {
                setDonutData(res.data);
                setDonutLoading(false); // End loading
            })
            .catch(() => setDonutLoading(false));

        Axios.get(EndPointRouteTJSL.DashboardBarChart, {
            params: { year: yearFilter },
        })
            .then((res) => {
                setBarChartData(res.data);
                setBarChartLoading(false);
            })
            .catch(() => setBarChartLoading(false));

        setActiveProvinceLoading(true);
        Axios.get(`${EndPointRouteTJSL.DashboardPetaProvinsi}`, {
            params: { year: yearFilter },
        })
            .then((res) => {
                // ensure the response is treated as an array of marker objects
                setActiveProvince(res.data as { name: string }[]);
            })
            .catch(() => {
                setActiveProvince([]);
            })
            .finally(() => setActiveProvinceLoading(false));
    }, [yearFilter]);

    return (
        <>
            <MainTJSL
                header="Dashboard"
                title=""
                secondTitle=""
                hasSecondTitle={false}
            >
                <div className="search-container">
                    <div className="col-4"></div>
                    <div className="col-8 filter-options d-flex flex-row-reverse align-items-center">
                        <FilterBox
                            items={YearListNum}
                            onChange={setYearFilter}
                            defaultValue={yearFilter}
                            placeholderOptions={"Tahun"}
                            selectAll={true}
                            addStyle={{
                                fontSize: "0.9rem",
                                minWidth: "fit-content",
                            }}
                            HasSelectedAll={false}
                        />
                    </div>
                </div>
                <CardNoHeader addClassCard="mt-3 mb-3">
                    <div
                        className="mt-3 mb-3"
                        style={{
                            borderRadius: "1em",
                            overflow: "hidden",
                            backgroundColor: "#73D4E8" // biru laut
                        }}
                    >
                        {activeProvinceLoading ? (
                            <div
                                style={{
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    width: "100%", height: "500px",
                                }}
                            >
                                {/* Inline spinner style */}
                                <style>
                                    {`
                                        .donut-loading-spinner {
                                            border: 4px solid #f3f3f3;
                                            border-top: 4px solid #2193b0;
                                            border-radius: 50%;
                                            width: 36px;
                                            height: 36px;
                                            animation: donut-spin 1s linear infinite;
                                        }
                                        @keyframes donut-spin {
                                            0% { transform: rotate(0deg); }
                                            100% { transform: rotate(360deg); }
                                        }
                                    `}
                                </style>
                                <div className="donut-loading-spinner" />
                            </div>
                        ) : (
                            <GoogleMapsTJSL
                                googleMapsApiKey={props.mapsKey as string}
                                googleMapsId={props.mapsId as string}
                                activeMarker={activeProvince ?? []}
                                yearFilter={yearFilter}
                                customStyle={{
                                    width: "100%",
                                    height: "500px",
                                    backgroundColor: "#73D4E8" // biru laut
                                }}
                            />
                        )}
                    </div>
                    <div
                        className="col-12 mt-3 mb-3"
                        style={{
                            backgroundColor: "#2466AD",
                            padding: "1.5em",
                            borderRadius: "1em",
                            height: "200px",
                        }}
                    >
                        <ProgressBar
                            data={progressBarData}
                            showFilter={true}
                            monthFilter={monthFilter}
                            setMonthFilter={setMonthFilter}
                        />
                    </div>

                    {/* Progress Bar Section */}
                    <div className="col-12 pl-0 pr-0">
                        <CardNoHeader
                            addClassCard="mt-3 mb-3"
                            addStyle={{
                                boxShadow:
                                    "rgb(224 224 224 / 0%) 0px 0px 9px 3px, rgba(0, 0, 0, 0.15) 0px 0px 20px",
                            }}
                        >
                            <div>
                                <div className="d-flex justify-content-between">
                                    <div className="fs-7 fw-bold">
                                        Alokasi, Realisasi & Komitmen Anggaran Bantuan TJSL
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
                                </div>
                            </div>
                            <BarChart
                                categories={barChartData.categories}
                                series={barChartData.series}
                                loading={barChartLoading}
                            />
                        </CardNoHeader>
                    </div>
                    {/* End Progress Bar */}

                    {/* Persentase Alokasi Anggaran TJSL */}
                    <div className="col-4 pl-0">
                        <CardNoHeader
                            addClassCard="mt-3"
                            addStyle={{
                                boxShadow:
                                    "rgb(224 224 224 / 0%) 0px 0px 9px 3px, rgba(0, 0, 0, 0.15) 0px 0px 20px",
                            }}
                        >
                            <label>
                                <b>Persentase Alokasi Anggaran Bantuan TJSL</b>
                            </label>
                            <DonutChart
                                chartData={donutData.alokasi}
                                loading={donutLoading}
                            />
                        </CardNoHeader>
                    </div>

                    {/* End Persentase Alokasi Anggaran TJSL */}

                    {/* Wilayah Section */}
                    <div className="col-4">
                        <CardNoHeader
                            addClassCard="mt-3"
                            addStyle={{
                                boxShadow:
                                    "rgb(224 224 224 / 0%) 0px 0px 9px 3px, rgba(0, 0, 0, 0.15) 0px 0px 20px",
                            }}
                        >
                            <label>
                                <b>Persentase Komitmen Anggaran Bantuan TJSL</b>
                            </label>
                            <DonutChart
                                chartData={donutData.komitmen}
                                loading={donutLoading}
                            />
                        </CardNoHeader>
                    </div>
                    {/* End Wilayah Section */}

                    {/* Sector Section */}
                    <div className="col-4 pr-0">
                        <CardNoHeader
                            addClassCard="mt-3"
                            addStyle={{
                                boxShadow:
                                    "rgb(224 224 224 / 0%) 0px 0px 9px 3px, rgba(0, 0, 0, 0.15) 0px 0px 20px",
                            }}
                        >
                            <label>
                                <b>Persentase Realisasi Anggaran Bantuan TJSL</b>
                            </label>
                            <DonutChart
                                chartData={donutData.realisasi}
                                loading={donutLoading}
                            />
                        </CardNoHeader>
                    </div>
                    {/* End Sector Section */}
                </CardNoHeader>
            </MainTJSL>
        </>
    );
};

export default Index;
