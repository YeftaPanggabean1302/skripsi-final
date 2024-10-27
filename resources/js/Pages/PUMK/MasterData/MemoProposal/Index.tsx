import TablePUMK from "@/Components/PUMK/TablePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import React from "react";
import { RoutePUMK } from "@/Enums/RoutePUMK";

const Index = () => {
    return (
        <MainPUMK title="Main Penyaluran">
            <TablePUMK linkAdd={`${RoutePUMK.CreateMemoPenyaluran}`} />
        </MainPUMK>
    );
};

export default Index;
