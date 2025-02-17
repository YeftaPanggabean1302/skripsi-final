import React, { useState } from "react";

const ProgressBar = () => {
    return (
        <>
            <div className="d-flex justify-content-between mb-3">
                <label
                    style={{
                        fontSize: "18px",
                        fontWeight: "600",
                        color: "white",
                    }}
                >
                    Progress Outstanding PUMK saat ini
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
                    <strong style={{ color: "red" }}>* Last Updated :</strong>{" "}
                    28 September 2024, 08:00 WIB
                </span>
            </div>
            <div
                className="d-flex justify-content-between"
                style={{
                    fontSize: "14px",
                    fontWeight: "600",
                    color: "#D9D9D9",
                }}
            >
                <label>Total Penyaluran</label>
                <label>OutStanding</label>
            </div>
            <div
                className="d-flex justify-content-between mb-2"
                style={{
                    fontSize: "14px",
                    fontWeight: "600",
                    color: "#ABA9A9",
                }}
            >
                <label>Rp 2,580,000,000</label>
                <label>Rp 1,935,000,000</label>
            </div>
            <div className="d-flex">
                <div className="progress-bar-outstanding">
                    {/* <div
                        className="progress-bar-outstanding-indicator"
                        style={{ width: "30%" }}
                    ></div> */}
                </div>
                <div className="progress-bar-percentage">
                    <label>75 %</label>
                </div>
            </div>
        </>
    );
};

export default ProgressBar;
