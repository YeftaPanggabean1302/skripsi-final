import React, { useState } from "react";

const ProgressBar = () => {
    return (
        <>
            <div className="d-flex justify-content-between">
                <label>Progress Outstanding PUMK saat ini</label>
                <span>* Last Updated : 28 September 2024, 08:00 WIB</span>
            </div>
            <div className="d-flex justify-content-between">
                <label>Total Penyaluran</label>
                <label>OutStanding</label>
            </div>
            <div className="d-flex justify-content-between">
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
