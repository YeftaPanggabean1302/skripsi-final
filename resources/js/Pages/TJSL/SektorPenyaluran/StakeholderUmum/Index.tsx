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

interface ChartData {
    name: string;
    y: number;
    custom: {
        total: number;
    };
    color: string | Highcharts.GradientColorObject;
}

const Index = () => {
    const { props } = usePage();

    const [yearFilter, setYearFilter] = useState<any>("");
    const [showAnimated, setShowAnimated] = useState(false);
    const [chartData, setChartData] = useState<ChartData[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    // Gradient colors array
    const gradientColors = [
        { linearGradient: { x1: 0, y1: 0, x2: 1, y2: 1 }, stops: [[0, '#6dd5ed'], [1, '#2193b0']] },
        { linearGradient: { x1: 0, y1: 0, x2: 1, y2: 1 }, stops: [[0, '#f7971e'], [1, '#ffd200']] },
        { linearGradient: { x1: 0, y1: 0, x2: 1, y2: 1 }, stops: [[0, '#f857a6'], [1, '#ff5858']] },
        { linearGradient: { x1: 0, y1: 0, x2: 1, y2: 1 }, stops: [[0, '#43cea2'], [1, '#185a9d']] },
        { linearGradient: { x1: 0, y1: 0, x2: 1, y2: 1 }, stops: [[0, '#ff9966'], [1, '#ff5e62']] },
        { linearGradient: { x1: 0, y1: 0, x2: 1, y2: 1 }, stops: [[0, '#56ab2f'], [1, '#a8e063']] },
        { linearGradient: { x1: 0, y1: 0, x2: 1, y2: 1 }, stops: [[0, '#614385'], [1, '#516395']] },
        { linearGradient: { x1: 0, y1: 0, x2: 1, y2: 1 }, stops: [[0, '#eacda3'], [1, '#d6ae7b']] },
        { linearGradient: { x1: 0, y1: 0, x2: 1, y2: 1 }, stops: [[0, '#fbc2eb'], [1, '#a6c1ee']] },
    ];

    useEffect(() => {
        setYearFilter(props.year);
        setShowAnimated(false);
        const timer = setTimeout(() => setShowAnimated(true), 50);

        return () => clearTimeout(timer);
    }, []);

    useEffect(() => {
        const fetchDetails = async () => {
            setIsLoading(true);
            try {
                const res = await axios.get(
                    `${EndPointRouteTJSL.SektorPenyaluranStakeholderUmumGetDataTotalBantuan}`,
                    { params: { tahun: yearFilter } }
                );
                if (res.data) {
                    setChartData(Array.isArray(res.data)
                        ? res.data.map((item: any, idx: number) => ({
                            name: item.name,
                            y: item.y,
                            custom: { total: item.total ?? 0 },
                            color: gradientColors[idx % gradientColors.length] as any,
                        }))
                        : []);
                }
            } catch (e) {
                // Optionally handle error
            } finally {
                setIsLoading(false);
            }
        };

        fetchDetails();
    }, [yearFilter]);

    return (
        <MainTJSL
            header="Lembaga Penerima Bantuan"
            title="Daftar Lembaga Penerima Bantuan"
            secondTitle=""
            hasSecondTitle={false}
        >
            <div className="search-container">
                <div className="col-4">
                </div>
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

            <CardNoHeader
                addClassCard="mt-3"
            >

                <div className="d-flex">
                    <div className="col-5">
                        <CardNoHeader
                            addStyle={{
                                margin: "5px",
                                boxShadow:
                                    "rgb(224 224 224 / 0%) 0px 0px 9px 3px, rgba(0, 0, 0, 0.15) 0px 0px 7px",
                                opacity: showAnimated ? 1 : 0,
                                transform: showAnimated ? "translateY(0)" : "translateY(30px)",
                                transition: "opacity 0.6s ease, transform 0.6s cubic-bezier(.68,-0.55,.27,1.55)",
                            }}
                        >
                            <div className="fs-7 fw-bold">
                                Grafik Data Bantuan TJSL Per-Stakeholder
                            </div>
                            <div>
                                <PieDonutChart chartData={chartData} isLoading={isLoading} />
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
                                transform: showAnimated ? "translateY(0)" : "translateY(30px)",
                                transition: "opacity 0.6s ease, transform 0.6s cubic-bezier(.68,-0.55,.27,1.55)",
                            }}
                        >
                            <div className="fs-7 fw-bold">
                                Grafik Data Bantuan TJSL Per-Stakeholder
                            </div>

                        </CardNoHeader>
                        <CardNoHeader
                            addStyle={{
                                margin: "5px",
                                boxShadow:
                                    "rgb(224 224 224 / 0%) 0px 0px 9px 3px, rgba(0, 0, 0, 0.15) 0px 0px 7px",
                                opacity: showAnimated ? 1 : 0,
                                transform: showAnimated ? "translateY(0)" : "translateY(30px)",
                                transition: "opacity 0.6s ease, transform 0.6s cubic-bezier(.68,-0.55,.27,1.55)",
                            }}
                        >
                            <div className="fs-7 fw-bold">
                                Grafik Data Bantuan TJSL Per-Stakeholder
                            </div>

                        </CardNoHeader>
                    </div>
                </div>

            </CardNoHeader>
        </MainTJSL>
    );
};

export default Index;
