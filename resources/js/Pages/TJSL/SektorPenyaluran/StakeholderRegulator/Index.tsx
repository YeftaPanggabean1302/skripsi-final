import React, { useState, useEffect } from "react";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import CardNoHeader from "@/Components/TJSL/Components/Cards/CardNoHeader";
import FilterBox from "@/Components/TJSL/Components/Inputs/FilterBox";
import { YearList } from "@/Enums/YearList";
import PieDonutChart from "@/Components/TJSL/Components/Chart/PieDonutChart";
import ProgressBar from "./ProgresssBar";

const Index = () => {
    const [yearFilter, setYearFilter] = useState<any>("");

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
                    <div
                        className="col-12"
                        style={{
                            backgroundColor: "#2466AD",
                            padding: "1.5em",
                            borderRadius: "1em",
                        }}
                    >
                        <ProgressBar data={[]} />
                    </div>
                </div>
            </CardNoHeader>
        </MainTJSL>
    );
};

export default Index;
