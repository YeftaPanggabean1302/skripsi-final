import FilterBox from "@/Components/TJSL/Components/Inputs/FilterBox";
import { toCurrency } from "@/Utils/utils";
import React, { useState, useEffect } from "react";

interface ProgressBarData {
    data?: any;
    showFilter?: boolean; // <-- new prop to control filter visibility
    filterPlaceholder?: string; // <-- new prop for filter placeholder
    monthFilter?: number;
    setMonthFilter?: (val: number) => void;
}

const curYear = new Date().getFullYear();

const ProgressBar = ({
    data,
    showFilter = false,
    filterPlaceholder,
    monthFilter,
    setMonthFilter,
}: ProgressBarData) => {
    // Animation states
    const [animatedPercentage, setAnimatedPercentage] = useState(0);

    // Example year options (replace with your actual options)
    const optionList = [
        { label: "January", value: 1 },
        { label: "February", value: 2 },
        { label: "March", value: 3 },
        { label: "April", value: 4 },
        { label: "May", value: 5 },
        { label: "June", value: 6 },
        { label: "July", value: 7 },
        { label: "August", value: 8 },
        { label: "September", value: 9 },
        { label: "October", value: 10 },
        { label: "November", value: 11 },
        { label: "December", value: 12 },
    ];

    useEffect(() => {
        const end = data?.percentage ? data.percentage : 0;
        if (end === 0) {
            setAnimatedPercentage(0);
            return;
        }
        const duration = 1000; // ms
        const increment = end / (duration / 20);
        let current = 0;
        const timer = setInterval(() => {
            current += increment;
            if (current >= end) {
                setAnimatedPercentage(end);
                clearInterval(timer);
            } else {
                setAnimatedPercentage(Math.round(current));
            }
        }, 20);
        return () => clearInterval(timer);
    }, [data?.percentage]);

    return (
        <>
            {/* Top Section */}
            <div className="d-flex mb-3 justify-content-between align-items-center">
                {/* Title (left) */}
                <label
                    style={{
                        fontSize: "18px",
                        fontWeight: "600",
                        color: "white",
                    }}
                >
                    Progress Realisasi Dana Anggaran Bantuan TJSL{" "}
                    {data?.year ?? curYear}
                </label>
                {/* Last Updated + Filter (right) */}
                <div
                    className="d-flex align-items-center"
                    style={{ gap: "10px" }}
                >
                    <span
                        style={{
                            background: "#FFF0DD",
                            padding: "7px 16px",
                            borderRadius: "8px",
                            fontSize: "12px",
                            fontWeight: "800",
                            display: "inline-block",
                        }}
                    >
                        <strong style={{ color: "red" }}>Last updated:</strong>
                        {` ${data?.latestUpdate ?? "-"}`}
                    </span>
                    {showFilter && setMonthFilter && (
                        <div>
                            <FilterBox
                                items={optionList}
                                onChange={setMonthFilter}
                                defaultValue={monthFilter}
                                placeholderOptions={
                                    filterPlaceholder ?? " Bulan"
                                }
                                selectAll={false}
                                addStyle={{
                                    fontSize: "0.9rem",
                                    minWidth: "fit-content",
                                }}
                            />
                        </div>
                    )}
                </div>
            </div>
            {/* End Top Section */}

            <div
                className="d-flex justify-content-between"
                style={{
                    fontSize: "14px",
                    fontWeight: "600",
                    color: "#AAABAE",
                    paddingRight: "10%",
                }}
            >
                <label>Total Anggaran</label>
                <label>Total Sisa Anggaran</label>
            </div>

            <div
                className="d-flex justify-content-between mb-2"
                style={{
                    fontSize: "14px",
                    fontWeight: "600",
                    color: "white",
                    paddingRight: "10%",
                }}
            >
                <label>{toCurrency(data?.total_anggaran)}</label>
                <label>{toCurrency(data?.sisah_anggaran)}</label>
            </div>

            <div className="d-flex">
                <div className="progress-bar-outstanding">
                    <div
                        className="progress-bar-outstanding-indicator"
                        style={{
                            width: `${animatedPercentage}%`,
                            transition: "width 1s ease",
                        }}
                    ></div>
                </div>
                <div className="progress-bar-percentage">
                    <label>{animatedPercentage} %</label>
                </div>
            </div>
        </>
    );
};

export default ProgressBar;
