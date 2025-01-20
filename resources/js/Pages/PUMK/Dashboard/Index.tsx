import React, { useState } from "react";
import MainPUMK from "@/Layouts/MainPUMK";
import Maps from "@/Components/PUMK/Components/Maps/Maps";
import { usePage } from "@inertiajs/inertia-react";

const Index = () => {
    const { props } = usePage();

    return (
        <>
            <MainPUMK title="Dashboard" secondTitle="Main Dashboard">
                <div className="d-flex justify-content-center mb-4">
                    <img
                        src={"/images/smi-2.png"}
                        width="110px"
                        height="110px"
                    />{" "}
                </div>
                <h5 style={{ textAlign: "center" }}>
                    Peta Penyebaran Program PUMK
                </h5>
                {/* Send Active Regional Only */}
                <Maps existData={props.active} />
            </MainPUMK>
        </>
    );
};

export default Index;
