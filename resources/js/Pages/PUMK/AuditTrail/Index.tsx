import TablePUMK from "@/Components/PUMK/Components/Table/TablePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import React, { useMemo } from "react";
import { RoutePUMK, EndPointRoutePumk } from "@/Enums/RoutePUMK";
import { TableAuditTrail, TableColumnAssessment } from "@/Modules/PUMK";

const Index = () => {
    return (
        <MainPUMK
            header="Audit Trail"
            title="Audit Trail"
            secondTitle=""
            hasSecondTitle={false}
        >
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
                showModulFilter={true}
                showExportButton={true}
            />
        </MainPUMK>
    );
};

export default Index;
