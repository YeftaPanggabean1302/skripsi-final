// import TablePUMK from "@/Components/PUMK/Components/Table/TablePUMK";
import TablePUMK from "@/Components/PUMK/Components/TableAno/TablePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import React from "react";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import { TableColumnRekap } from "@/Modules/PUMK";
// import { TableLembagaPenyalur } from "@/Modules/PUMK";

const Index = () => {
    const formattedColumns = TableColumnRekap.map((col) => ({
        key: col.accessorKey,
        label: col.header,
    }));

    return (
        <MainPUMK title="Rekap Penyaluran" secondTitle="Dashboard">
            <TablePUMK
                linkAdd={`${RoutePUMK.CreateRekap}`}
                linkDetail={`${RoutePUMK.DetailRekap}`}
                // linkMitra={`${EndPointRoutePumk.RekapListMitra}/2`}
                // linkDetail={`${RoutePUMK.DetailRekapMasterData}`}
                columns={formattedColumns}
                apiEndpoint={`${EndPointRoutePumk.RekapList}`}
                showYearFilter={true}
                // toCurrencyColumn={["jumlah_anggaran_pumk"]}
                yearFormatColumn={["tahun_penyaluran"]}
            />
        </MainPUMK>
    );
};

export default Index;
