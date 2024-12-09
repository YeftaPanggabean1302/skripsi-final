// import TablePUMK from "@/Components/PUMK/Components/Table/TablePUMK";
import TablePUMK from "@/Components/PUMK/Components/TableAno/TablePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import React from "react";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import { TableColumnKartuAngsuran } from "@/Modules/PUMK";
// import { TableLembagaPenyalur } from "@/Modules/PUMK";

const Index = () => {
    const formattedColumns = TableColumnKartuAngsuran.map((col) => ({
        key: col.accessorKey,
        label: col.header,
    }));

    return (
        <MainPUMK title="Master Kartu Angsuran" secondTitle="Dashboard">
            <TablePUMK
                linkAdd={`${RoutePUMK.CreateKartuAngsuran}`}
                linkDetail={`${RoutePUMK.DetailKartuAngsuran}`}
                // linkMitra={`${EndPointRoutePumk.KartuAngsuranListMitra}/2`}
                // linkDetail={`${RoutePUMK.DetailKartuAngsuranMasterData}`}
                columns={formattedColumns}
                apiEndpoint={`${EndPointRoutePumk.KartuAngsuranList}`}
                showYearFilter={false}
                toCurrencyColumn={["jumlah_anggaran_pumk"]}
                yearFormatColumn={[
                    "tahun_penyaluran",
                    "jangka_waktu_pembayaran",
                    "angsuran",
                ]}
            />
        </MainPUMK>
    );
};

export default Index;
