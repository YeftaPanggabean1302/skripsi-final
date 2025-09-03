import { toCurrency } from "@/Utils/utils";
import React from "react";

interface ProgressBarData {
    data?: any;
}

const curYear = new Date().getFullYear();

const ProgressBar = ({ data }: ProgressBarData) => {
    return (
        <>
            <div className="d-flex mb-3">
                <label
                    style={{
                        fontSize: "18px",
                        fontWeight: "600",
                        color: "white",
                    }}
                >
                    Progress Realisasi Dari Komitmen Dana Bantuan TJSL{" "}
                    {data?.year ?? curYear}
                </label>
                <span
                    style={{
                        background: "#FFF0DD",
                        padding: "7px",
                        borderRadius: "8px",
                        fontSize: "14px",
                        fontWeight: "800",
                    }}
                >
                    <strong style={{ color: "red" }}>* Last Updated :</strong>
                    {` ${data?.latestUpdate}`}
                </span>
                <
            </div>
            <div
                className="d-flex justify-content-between"
                style={{
                    fontSize: "14px",
                    fontWeight: "600",
                    color: "#D9D9D9",
                    paddingRight: "10%",
                }}
            >
                <label>Total Realisasi</label>
                <label>Total Komitmen</label>
            </div>
            <div
                className="d-flex justify-content-between mb-2"
                style={{
                    fontSize: "14px",
                    fontWeight: "600",
                    color: "#ABA9A9",
                    paddingRight: "10%",
                }}
            >
                <label>{toCurrency(data?.tp)}</label>
                <label>{toCurrency(data?.outstanding)}</label>
            </div>
            <div className="d-flex">
                <div className="progress-bar-outstanding">
                    <div
                        className="progress-bar-outstanding-indicator"
                        style={{ width: `${data?.percentage}%` }}
                    ></div>
                </div>
                <div className="progress-bar-percentage">
                    <label>{data?.percentage} %</label>
                </div>
            </div>
        </>
    );
};

export default ProgressBar;
