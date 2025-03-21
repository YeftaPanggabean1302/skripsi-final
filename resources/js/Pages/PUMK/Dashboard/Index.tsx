import React from "react";
import MainPUMK from "@/Layouts/MainPUMK";
import { usePage } from "@inertiajs/inertia-react";
import CardNoHeader from "@/Components/PUMK/Components/Cards/CardNoHeader";
import ProgressBar from "./ProgressBar";
import GoogleMaps from "@/Components/PUMK/Components/Maps/GoogleMaps";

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
                <CardNoHeader
                    addClass={"shadow"}
                    addStyle={{ zIndex: 1, height: "600px" }}
                >
                    <h4
                        style={{
                            textAlign: "center",
                            fontSize: "1.5em",
                            fontWeight: "600",
                            marginBottom: "1em",
                        }}
                    >
                        Peta Penyaluran Dana PUMK
                    </h4>

                    {/* Maps here */}
                    <GoogleMaps
                        googleMapsApiKey={props.mapsKey as string}
                        googleMapsId={props.mapsId as string}
                        activeMarker={props.active as { name: string }[]}
                    />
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
