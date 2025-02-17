import TablePUMK from "@/Components/PUMK/Components/Table/TablePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import React from "react";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import { TableKalkulator } from "@/Modules/PUMK";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { PermissionPUMK } from "@/Enums/PermissionPUMK";

const Index = () => {
    return (
        <MainPUMK
            header="Kalkulator Ekonomi"
            title="Data Kalkulator Ekonomi"
            secondTitle=""
            hasSecondTitle={false}
        >
            <TablePUMK
                linkAdd={`${RoutePUMK.KalkulatorCreate}`}
                linkDetail={`${RoutePUMK.KalkulatorDetail}`}
                columns={TableKalkulator}
                apiEndpoint={`${EndPointRoutePumk.KalkulatorList}`}
                showYearFilter={false}
                yearFormatColumn={["rasio_ekonomi", "roa", "roe"]}
                showButtonAdd={PermissionCheck([
                    PermissionPUMK.pumkKalkulatorEkonomiCreate.toString(),
                ])}
            />
        </MainPUMK>
    );
};

export default Index;
