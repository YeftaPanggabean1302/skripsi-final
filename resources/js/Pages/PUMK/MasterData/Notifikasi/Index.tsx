import TablePUMK from "@/Components/PUMK/Components/Table/TablePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import React from "react";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import { TableNotifikasi } from "@/Modules/PUMK";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { PermissionPUMK } from "@/Enums/PermissionPUMK";

const Index = () => {
    return (
        <MainPUMK
            header="Notifikasi"
            title="Data Notifikasi"
            secondTitle=""
            hasSecondTitle={false}
        >
            <TablePUMK
                linkAdd={`${EndPointRoutePumk.NotifikasiCreate}`}
                showYearFilter={false}
                showStatusFilter={false}
                showFilterMedia={true}
                showStatusNotifikasiFilter={true}
                linkDetail={`${RoutePUMK.NotifikasiDetail}`}
                columns={TableNotifikasi}
                apiEndpoint={`${EndPointRoutePumk.NotifikasiList}`}
                showButtonAdd={PermissionCheck([
                    PermissionPUMK.pumkNotifikasiCreate.toString(),
                ])}
                centerTextColumns={["modul_formatted", "trigger", "media"]}
                capitalizeColumns={["trigger", "media"]}
                snakeCaseColumns={["modul_formatted", "trigger"]}
            />
        </MainPUMK>
    );
};

export default Index;
