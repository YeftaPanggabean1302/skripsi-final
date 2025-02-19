import TablePUMK from "@/Components/PUMK/Components/Table/TablePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import React, { useMemo } from "react";
import { RoutePUMK, EndPointRoutePumk } from "@/Enums/RoutePUMK";
import { TableColumnCovenant } from "@/Modules/PUMK";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { PermissionPUMK } from "@/Enums/PermissionPUMK";
import Table from "@/Components/PUMK/Components/Table/Main/Table";

const Index = () => {
    return (
        <MainPUMK
            header="Covenant"
            title="Daftar Covenant"
            secondTitle=""
            hasSecondTitle={false}
        >
            <TablePUMK
                linkAdd={`${RoutePUMK.CreateCovenant}`}
                linkDetail={`${RoutePUMK.DetailCovenant}`}
                columns={TableColumnCovenant}
                apiEndpoint={`${EndPointRoutePumk.CovenantList}`}
                yearFormatColumn={["tahun_penyaluran"]}
                showButtonAdd={PermissionCheck([
                    PermissionPUMK.pumkCovenantCreate.toString(),
                ])}
            />
        </MainPUMK>
    );
};

export default Index;
