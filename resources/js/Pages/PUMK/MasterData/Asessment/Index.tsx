import TablePUMK from "@/Components/PUMK/Components/Table/TablePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import React, { useMemo } from "react";
import { RoutePUMK, EndPointRoutePumk } from "@/Enums/RoutePUMK";
import { TableColumnAssessment } from "@/Modules/PUMK";

const Index = () => {
    return (
        <MainPUMK title="Asssessment" secondTitle="Dashboard">
            {/* <></> */}
            <TablePUMK
                linkAdd={`${RoutePUMK.CreateAsessment}`}
                linkDetail={`${RoutePUMK.DetailAssessment}`}
                columns={TableColumnAssessment}
                apiEndpoint={`${EndPointRoutePumk.AssessmentList}`}
                toCurrencyColumn={["jumlah_anggaran"]}
            />
        </MainPUMK>
    );
};

export default Index;
