import TablePUMK from "@/Components/PUMK/Components/Table/TablePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import React, { useMemo } from "react";
import { RoutePUMK, EndPointRoutePumk } from "@/Enums/RoutePUMK";
import { TableAuditTrail, TableColumnAssessment } from "@/Modules/PUMK";

const Index = () => {
    return (
        <MainPUMK title="Audit Trail" secondTitle="Audit">
            {/* <></> */}
            <TablePUMK
                linkAdd={``}
                linkDetail={``}
                columns={TableAuditTrail}
                apiEndpoint={`${EndPointRoutePumk.AuditTrailList}`}
                showButtonAdd={false}
                showYearFilter={false}
                showStatusFilter={false}
                showRangedDateFilter={true}
            />
        </MainPUMK>
    );
};

export default Index;
