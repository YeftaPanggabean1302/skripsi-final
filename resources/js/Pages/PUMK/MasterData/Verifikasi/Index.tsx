import TablePUMK from "@/Components/PUMK/Components/Table/TablePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import React from "react";
import { RoutePUMK, EndPointRoutePumk } from "@/Enums/RoutePUMK";
import { TableColumnVerifikasi } from "@/Modules/PUMK";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { PermissionPUMK } from "@/Enums/PermissionPUMK";

const Index = () => {
    return (
        <MainPUMK
            header="Verifikasi"
            title="Daftar Verifikasi"
            secondTitle=""
            hasSecondTitle={false}
        >
            <TablePUMK
                linkAdd={`${RoutePUMK.CreateVerifikasi}`}
                linkDetail={`${RoutePUMK.DetailVerifikasi}`}
                columns={TableColumnVerifikasi}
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
