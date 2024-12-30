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
        <MainPUMK title="Daftar Rekap Penyaluran" secondTitle="">
            <TablePUMK
                linkAdd={`${RoutePUMK.CreateRekap}`}
                linkDetail={`${RoutePUMK.DetailRekap}`}
                // linkMitra={`${EndPointRoutePumk.RekapListMitra}/2`}
                columns={formattedColumns}
                apiEndpoint={`${EndPointRoutePumk.RekapList}`}
                showYearFilter={true}
                showStatusFilter={false}
                toCurrencyColumn={["jumlah_anggaran_pumk"]}
                yearFormatColumn={[
                    "tahun_penyaluran",
                    "jangka_waktu_pembayaran",
                ]}
            />
        </MainPUMK>
    );
};

export default Index;
