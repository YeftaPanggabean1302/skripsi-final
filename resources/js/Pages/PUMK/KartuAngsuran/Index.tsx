import TablePUMK from "@/Components/PUMK/Components/Table/TablePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import React from "react";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import { TableColumnKartuAngsuran } from "@/Modules/PUMK";

const Index = () => {
    return (
        <MainPUMK
            header="Kartu Angsuran"
            title="Daftar Kartu Angsuran"
            secondTitle=""
            hasSecondTitle={false}
        >
            <TablePUMK
                linkAdd={``}
                linkDetail={`${RoutePUMK.DetailKartuAngsuranView}`}
                columns={TableColumnKartuAngsuran}
                apiEndpoint={`${EndPointRoutePumk.KartuAngsuranList}`}
                showYearFilter={false}
                toCurrencyColumn={["jumlah_anggaran_pumk"]}
                yearFormatColumn={[
                    "tahun_penyaluran",
                    "jangka_waktu_pembayaran",
                    "angsuran",
                ]}
                showButtonAdd={false}
            />
        </MainPUMK>
    );
};

export default Index;
