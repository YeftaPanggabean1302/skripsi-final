import TablePUMK from "@/Components/PUMK/Components/Table/TablePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import React from "react";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import { TableLembagaPenyalur } from "@/Modules/PUMK";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { PermissionPUMK } from "@/Enums/PermissionPUMK";

const Index = () => {
    return (
        <MainPUMK title="Master Lembaga Penyalur" secondTitle="Dashboard">
            <TablePUMK
                linkAdd={`${RoutePUMK.CreateLembagaPenyalur}`}
                linkDetail={`${RoutePUMK.DetailLembagaPenyalurMasterData}`}
                columns={TableLembagaPenyalur}
                apiEndpoint={`${EndPointRoutePumk.LembagaPenyalurList}`}
                showYearFilter={false}
                showStatusFilter={false}
                toCurrencyColumn={["jumlah_penyaluran_pumk"]}
                showButtonAdd={PermissionCheck([
                    PermissionPUMK.pumkLembagaPenyaluranCreate.toString(),
                ])}
            />
        </MainPUMK>
    );
};

export default Index;
