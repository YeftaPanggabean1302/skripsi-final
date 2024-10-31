import TablePUMK from "@/Components/PUMK/Components/Table/TablePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import React, { useMemo } from "react";
import { RoutePUMK, EndPointRoutePumk } from "@/Enums/RoutePUMK";
import { TableColumn } from "@/Modules/PUMK";

const Index = () => {
    const Columns = useMemo(() => TableColumn, []);

    return (
        <MainPUMK title="Asssessment" secondTitle="Dashboard">
            <></>
            {/* <TablePUMK
                linkAdd={`${RoutePUMK.CreateAsessment}`}
                columns={Columns}
                apiEndpoint={`${EndPointRoutePumk.AssessmentList}`}
            /> */}
        </MainPUMK>
    );
};

export default Index;
