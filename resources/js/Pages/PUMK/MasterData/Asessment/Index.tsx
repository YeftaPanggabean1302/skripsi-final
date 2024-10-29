import TablePUMK from "@/Components/PUMK/Components/Table/TablePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import React from "react";
import { RoutePUMK } from "@/Enums/RoutePUMK";

const Index = () => {
    return (
        <MainPUMK title="Asssessment" secondTitle="Dashboard">
            <TablePUMK linkAdd={`${RoutePUMK.CreateAsessment}`} />
        </MainPUMK>
    );
};

export default Index;
