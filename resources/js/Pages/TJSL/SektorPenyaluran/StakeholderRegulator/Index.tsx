import React, { useState, useEffect } from "react";
import { EndPointRouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import CardNoHeader from "@/Components/TJSL/Components/Cards/CardNoHeader";
import FilterBox from "@/Components/TJSL/Components/Inputs/FilterBox";
import { YearListNum } from "@/Enums/YearList";
import ProgressBar from "./ProgresssBar";
import Axios from "axios";
import DonutChart from "./DonutChart";
import BarChart from "./BarChart";

const Index = () => {
    const curYear = new Date().getFullYear();
    const curMonth = new Date().getMonth() + 1;

    const [yearFilter, setYearFilter] = useState<any>(curYear);
    const [monthFilter, setMonthFilter] = useState<any>(curMonth);
    const [progressBarData, setProgressBarData] = useState<any>({});
    const [firstYear, setFirstYear] = useState<number>(curYear);
    const [secondYear, setSecondYear] = useState<number>(curYear + 3);
    const [donutData, setDonutData] = useState<any>({
        partai: [],
        wilayah: [],
        sektor: [],
    });
    const [donutLoading, setDonutLoading] = useState<boolean>(false); // Add loading state
    const [barChartData, setBarChartData] = useState<any>({
        categories: [],
        series: [],
    });
    const [barChartLoading, setBarChartLoading] = useState<boolean>(false);

    // Generate first year options: current year to current year + 3
    const firstYearOptions = Array.from({ length: 4 }, (_, i) => {
        const year = curYear + i;
        return { label: year.toString(), value: year };
    });

    // Generate second year options: from firstYear up to firstYear + 3
    const secondYearOptions = Array.from({ length: 4 }, (_, i) => {
        const year = firstYear + i;
        return { label: year.toString(), value: year };
    });

    // When first year changes, set secondYear to firstYear + 3 (default select)
    useEffect(() => {
        setSecondYear(firstYear + 3);
    }, [firstYear]);

    useEffect(() => {
        Axios.get(`${EndPointRouteTJSL.SektorPenyaluranRegulatorProgressBar}`, {
            params: { year: yearFilter, month: monthFilter },
        }).then((res) => setProgressBarData(res.data));
    }, [yearFilter, monthFilter]);

    useEffect(() => {
        setDonutLoading(true); // Start loading
        Axios.get(`${EndPointRouteTJSL.SektorPenyaluranRegulatorDonutChart}`, {
            params: { year: yearFilter },
        })
            .then((res) => {
                setDonutData(res.data);
                setDonutLoading(false); // End loading
            })
            .catch(() => setDonutLoading(false));
    }, [yearFilter]);

    // Fetch BarChart data when firstYear or secondYear changes
    useEffect(() => {
        setBarChartLoading(true);
        Axios.get(EndPointRouteTJSL.SektorPenyaluranRegulatorBarChart, {
            params: {
                firstYear,
                secondYear,
            },
        })
            .then((res) => {
                setBarChartData(res.data);
                setBarChartLoading(false);
            })
            .catch(() => setBarChartLoading(false));
    }, [firstYear, secondYear]);

    console.log(barChartData);

    return (
        <MainTJSL
            header="Stakeholder Regulator"
            title="Daftar Stakeholder Regulator"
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

            <CardNoHeader addClassCard="mt-3">
                <div
                    className="col-12"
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

                {/* Partai Section */}
                <div className="col-4 pl-0">
                    <CardNoHeader
                        addClassCard="mt-3"
                        addStyle={{
                            boxShadow:
                                "rgb(224 224 224 / 0%) 0px 0px 9px 3px, rgba(0, 0, 0, 0.15) 0px 0px 20px",
                        }}
                    >
                        <label>
                            <b>Anggaran Bantuan TJSL Regulator Per-Partai</b>
                        </label>
                        <DonutChart
                            chartData={donutData.partai}
                            loading={donutLoading}
                        />
                    </CardNoHeader>
                </div>

                {/* End Partai Section */}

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
                            <b>Anggaran Bantuan TJSL Regulator Per-Wilayah</b>
                        </label>
                        <DonutChart
                            chartData={donutData.wilayah}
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
                            <b>Anggaran Bantuan TJSL Regulator Per-Sektor</b>
                        </label>
                        <DonutChart
                            chartData={donutData.sektor}
                            loading={donutLoading}
                        />
                    </CardNoHeader>
                </div>
                {/* End Sector Section */}

                {/* Progress Bar Section */}
                <div className="col-12 pl-0 pr-0">
                    <CardNoHeader
                        addClassCard="mt-2"
                        addStyle={{
                            boxShadow:
                                "rgb(224 224 224 / 0%) 0px 0px 9px 3px, rgba(0, 0, 0, 0.15) 0px 0px 20px",
                        }}
                    >
                        <div>
                            <div className="d-flex justify-content-between">
                                <div className="fs-7 fw-bold">
                                    Anggaran Bantuan TJSL Regulator Per-Sektor
                                    Dari {firstYear} ke {secondYear}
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
                                            Tahun Pertama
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
                                            Tahun Kedua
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
                                            Tahun Ketiga
                                        </span>
                                    </div>
                                    <div className="d-flex align-items-center mx-2">
                                        <div
                                            style={{
                                                width: 14,
                                                height: 12,
                                                backgroundColor: "#FFE989",
                                                borderRadius: "50%",
                                                marginRight: 6,
                                            }}
                                        ></div>
                                        <span className="fs-9 text-white">
                                            Tahun Terakhir
                                        </span>
                                    </div>
                                </div>
                                <div className="d-flex">
                                    <FilterBox
                                        items={firstYearOptions}
                                        onChange={(item) =>
                                            setFirstYear(Number(item))
                                        }
                                        defaultValue={firstYear}
                                        placeholderOptions={"Tahun"}
                                        selectAll={false}
                                        addStyle={{
                                            fontSize: "0.9rem",
                                            minWidth: "fit-content",
                                        }}
                                        HasSelectedAll={false}
                                    />
                                    <span
                                        className="d-flex align-items-center"
                                        style={{
                                            fontSize: "1.2em",
                                        }}
                                    >
                                        -
                                    </span>

                                    {/* Second Year (user can select, but only up to firstYear+3) */}
                                    <FilterBox
                                        items={secondYearOptions}
                                        onChange={(item) =>
                                            setSecondYear(Number(item))
                                        }
                                        defaultValue={secondYear}
                                        placeholderOptions={"Tahun"}
                                        selectAll={false}
                                        addStyle={{
                                            fontSize: "0.9rem",
                                            minWidth: "fit-content",
                                        }}
                                        HasSelectedAll={false}
                                    />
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
            </CardNoHeader>
        </MainTJSL>
    );
};

export default Index;
