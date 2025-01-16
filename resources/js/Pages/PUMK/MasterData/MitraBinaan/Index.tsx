import TablePUMK from "@/Components/PUMK/Components/TableAno/MitraBinaan/TablePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import React from "react";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import { TableColumnMitraBinaan } from "@/Modules/PUMK";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { PermissionPUMK } from "@/Enums/PermissionPUMK";

const Index = () => {
    const formattedColumns = TableColumnMitraBinaan.map((col) => ({
        key: col.accessorKey,
        label: col.header,
    }));

    return (
        <MainPUMK title="Master Mitra Binaan" secondTitle="Dashboard">
            <TablePUMK
                linkAdd={`${RoutePUMK.CreateMitraBinaan}`}
                linkDetail={`${RoutePUMK.DetailMitraBinaan}`}
                columns={formattedColumns}
                apiEndpoint={`${EndPointRoutePumk.MitraBinaanList}`}
                showYearFilter={true}
                showStatusFilter={true}
                toCurrencyColumn={["jumlah_penyaluran_pumk"]}
                yearFormatColumn={["tahun_penyaluran"]}
                showButtonAdd={PermissionCheck([
                    PermissionPUMK.pumkMitraBinaanCreate.toString(),
                ])}
            />
        </MainPUMK>
    );
};

export default Index;
