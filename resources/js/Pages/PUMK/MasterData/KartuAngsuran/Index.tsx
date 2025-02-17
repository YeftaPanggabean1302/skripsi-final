// import TablePUMK from "@/Components/PUMK/Components/Table/TablePUMK";
import TablePUMK from "@/Components/PUMK/Components/Table/TablePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import React from "react";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import { TableColumnKartuAngsuran } from "@/Modules/PUMK";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { PermissionPUMK } from "@/Enums/PermissionPUMK";
// import { TableLembagaPenyalur } from "@/Modules/PUMK";

const Index = () => {
    return (
        <MainPUMK
            header="Kartu Angsuran"
            title="Data Kartu Angsuran"
            secondTitle=""
            hasSecondTitle={false}
        >
            <TablePUMK
                linkAdd={`${RoutePUMK.CreateKartuAngsuran}`}
                linkDetail={`${RoutePUMK.DetailKartuAngsuran}`}
                // linkMitra={`${EndPointRoutePumk.KartuAngsuranListMitra}/2`}
                // linkDetail={`${RoutePUMK.DetailKartuAngsuranMasterData}`}
                columns={TableColumnKartuAngsuran}
                apiEndpoint={`${EndPointRoutePumk.KartuAngsuranList}`}
                showYearFilter={false}
                toCurrencyColumn={["jumlah_anggaran_pumk"]}
                yearFormatColumn={[
                    "tahun_penyaluran",
                    "jangka_waktu_pembayaran",
                    "angsuran",
                ]}
                showButtonAdd={PermissionCheck([
                    PermissionPUMK.pumkKartuAngsuranCreate.toString(),
                ])}
            />
        </MainPUMK>
    );
};

export default Index;
