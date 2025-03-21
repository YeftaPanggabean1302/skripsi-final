import TablePUMK from "@/Components/PUMK/Components/Table/TablePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import React, { useMemo } from "react";
import { RoutePUMK, EndPointRoutePumk } from "@/Enums/RoutePUMK";
import { TableColumnCovenant, TableColumnCovenantTL } from "@/Modules/PUMK";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { PermissionPUMK } from "@/Enums/PermissionPUMK";
import { usePage } from "@inertiajs/inertia-react";

const Index = () => {
    const permissionTL = PermissionCheck([
        PermissionPUMK.pumkCovenantApprove.toString(),
    ]);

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
                columns={
                    permissionTL ? TableColumnCovenantTL : TableColumnCovenant
                }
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
