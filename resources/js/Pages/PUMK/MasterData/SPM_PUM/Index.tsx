import TablePUMK from "@/Components/PUMK/Components/Table/TablePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import React from "react";
import { RoutePUMK, EndPointRoutePumk } from "@/Enums/RoutePUMK";
import { TableColumnSPM_PUM } from "@/Modules/PUMK";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { PermissionPUMK } from "@/Enums/PermissionPUMK";

const Index = () => {
    return (
        <MainPUMK title="SPM/PUM" secondTitle="Dashboard">
            <TablePUMK
                linkAdd={`${RoutePUMK.CreateSPM_PUM}`}
                linkDetail={`${RoutePUMK.DetailSPM_PUM}`}
                columns={TableColumnSPM_PUM}
                apiEndpoint={`${EndPointRoutePumk.SPM_PUMList}`}
                yearFormatColumn={["tahun_penyaluran"]}
                showButtonAdd={PermissionCheck([
                    PermissionPUMK.pumkSpmPumCreate.toString(),
                ])}
            />
        </MainPUMK>
    );
};

export default Index;
