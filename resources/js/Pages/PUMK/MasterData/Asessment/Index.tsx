import TablePUMK from "@/Components/PUMK/Components/Table/TablePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import React, { useMemo } from "react";
import { RoutePUMK, EndPointRoutePumk } from "@/Enums/RoutePUMK";
import { TableColumn } from "@/Modules/PUMK";

const Index = () => {
    return (
        <MainPUMK title="Asssessment" secondTitle="Dashboard">
            {/* <></> */}
            <TablePUMK
                linkAdd={`${RoutePUMK.CreateAsessment}`}
                linkDetail={`${RoutePUMK.DetailAssessment}`}
                columns={TableColumn}
                apiEndpoint={`${EndPointRoutePumk.AssessmentList}`}
            />
        </MainPUMK>
    );
};

export default Index;
