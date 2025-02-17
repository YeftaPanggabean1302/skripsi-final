import React, { useState } from "react";
import MainPUMK from "@/Layouts/MainPUMK";
import Maps from "@/Components/PUMK/Components/Maps/Maps";
import { usePage } from "@inertiajs/inertia-react";
import CardNoHeader from "@/Components/PUMK/Components/Cards/CardNoHeader";
import ProgressBar from "./ProgressBar";
import { zIndex } from "html2canvas/dist/types/css/property-descriptors/z-index";

const Index = () => {
    const { props } = usePage();

    return (
        <>
            <MainPUMK
                header="Dashboard"
                title="Dashboard"
                secondTitle="Main Dashboard"
            >
                <CardNoHeader addClass={"shadow"}>
                    <h4
                        style={{
                            textAlign: "center",
                            fontSize: "1.5em",
                            fontWeight: "600",
                        }}
                    >
                        Peta Penyaluran Dana PUMK
                    </h4>
                    <Maps existData={props.active} />
                </CardNoHeader>

                <CardNoHeader
                    addStyle={{
                        backgroundColor: "var(--primary-pumk)",
                        borderColor: "var(--primary-pumk)",
                        zIndex: -1,
                    }}
                >
                    <ProgressBar />
                </CardNoHeader>
            </MainPUMK>
        </>
    );
};

export default Index;
