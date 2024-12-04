import React from "react";
import MainPUMK from "@/Layouts/MainPUMK";
import Maps from "@/Components/PUMK/Components/Maps/Maps";

const Index = () => {
    return (
        <>
            <MainPUMK title="Dashboard" secondTitle="Main Dashboard">
                <Maps />
            </MainPUMK>
        </>
    );
};

export default Index;
