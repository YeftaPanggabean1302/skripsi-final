import TablePUMK from "@/Components/PUMK/Components/TableAno/TablePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import React from "react";
import { RoutePUMK, EndPointRoutePumk } from "@/Enums/RoutePUMK";
import { TableColumnVerifikasi } from "@/Modules/PUMK";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { PermissionPUMK } from "@/Enums/PermissionPUMK";

const Index = () => {
    const formattedColumns = TableColumnVerifikasi.map((col) => ({
        key: col.accessorKey,
        label: col.header,
    }));

    return (
        <MainPUMK title="Verifikasi" secondTitle="Dashboard">
            <TablePUMK
                linkAdd={`${RoutePUMK.CreateVerifikasi}`}
                linkDetail={`${RoutePUMK.DetailVerifikasi}`}
                columns={formattedColumns}
                apiEndpoint={`${EndPointRoutePumk.VerifikasiList}`}
                yearFormatColumn={["tahun_penyaluran"]}
                dateFormatColumn={["tanggal_verifikasi"]}
                showButtonAdd={PermissionCheck([
                    PermissionPUMK.pumkVerifikasiCreate.toString(),
                ])}
            />
        </MainPUMK>
    );
};

export default Index;
