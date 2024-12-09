// import TablePUMK from "@/Components/PUMK/Components/Table/TablePUMK";
// import TablePUMK from "@/Components/PUMK/Components/TableAno/TablePUMK";
import TablePUMK from "@/Components/PUMK/Components/TableAno/MitraBinaan/TablePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import React from "react";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import { TableColumnMitraBinaan } from "@/Modules/PUMK";
// import { TableLembagaPenyalur } from "@/Modules/PUMK";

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
                // linkMitra={`${EndPointRoutePumk.MitraBinaanListMitra}/2`}
                // linkDetail={`${RoutePUMK.DetailMitraBinaanMasterData}`}
                columns={formattedColumns}
                apiEndpoint={`${EndPointRoutePumk.MitraBinaanList}`}
                showYearFilter={true}
                toCurrencyColumn={["jumlah_penyaluran_pumk"]}
                yearFormatColumn={["tahun_penyaluran"]}
            />
        </MainPUMK>
    );
};

export default Index;
