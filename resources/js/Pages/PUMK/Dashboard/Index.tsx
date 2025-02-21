import React from "react";
import MainPUMK from "@/Layouts/MainPUMK";
import Maps from "@/Components/PUMK/Components/Maps/Maps";
import { usePage } from "@inertiajs/inertia-react";
import CardNoHeader from "@/Components/PUMK/Components/Cards/CardNoHeader";
import ProgressBar from "./ProgressBar";

const Index = () => {
    const { props } = usePage();

    return (
        <>
            <MainPUMK
                header="Dashboard"
                title=""
                secondTitle=""
                hasSecondTitle={false}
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
                    <ProgressBar data={props.outstanding} />
                </CardNoHeader>
            </MainPUMK>
        </>
    );
};

export default Index;
