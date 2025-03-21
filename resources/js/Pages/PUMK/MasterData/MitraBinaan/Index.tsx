import TablePUMK from "@/Components/PUMK/Components/Table/TablePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import React from "react";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import { TableColumnMitraBinaan } from "@/Modules/PUMK";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { PermissionPUMK } from "@/Enums/PermissionPUMK";

const Index = () => {
    return (
        <MainPUMK
            header="Mitra Binaan"
            title="Data Mitra Binaan"
            secondTitle=""
            hasSecondTitle={false}
        >
            <TablePUMK
                linkAdd={`${RoutePUMK.CreateMitraBinaan}`}
                linkDetail={`${RoutePUMK.DetailMitraBinaan}`}
                columns={TableColumnMitraBinaan}
                apiEndpoint={`${EndPointRoutePumk.MitraBinaanList}`}
                apiModalEndpoint={`${EndPointRoutePumk.MitraBinaanListMitra}`}
                showYearFilter={true}
                showStatusFilter={true}
                toCurrencyColumn={["jumlah_penyaluran_pumk"]}
                yearFormatColumn={["tahun_penyaluran", "jumlah_mitra_binaan"]}
                showButtonAdd={PermissionCheck([
                    PermissionPUMK.pumkMitraBinaanCreate.toString(),
                ])}
                modules="mitra_binaan"
                modalHeader="List Mitra Binaan"
            />
        </MainPUMK>
    );
};

export default Index;
