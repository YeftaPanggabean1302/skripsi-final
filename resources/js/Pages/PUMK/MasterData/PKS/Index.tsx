import TablePUMK from "@/Components/PUMK/Components/Table/TablePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import React from "react";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import { TableColumnMemoProposal, TableColumnPks } from "@/Modules/PUMK";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { PermissionPUMK } from "@/Enums/PermissionPUMK";

const Index = () => {
    return (
        <MainPUMK title="Perjanjian Kerjasama" secondTitle="Dashboard">
            <TablePUMK
                linkAdd={`${RoutePUMK.CreatePks}`}
                linkDetail={`${RoutePUMK.DetailPks}`}
                columns={TableColumnPks}
                apiEndpoint={`${EndPointRoutePumk.PksList}`}
                yearFormatColumn={["tahun_penyaluran"]}
                dateFormatColumn={["tanggal_pks"]}
                showButtonAdd={PermissionCheck([
                    PermissionPUMK.pumkPerjanjianKerjasamaCreate.toString(),
                ])}
            />
        </MainPUMK>
    );
};

export default Index;
