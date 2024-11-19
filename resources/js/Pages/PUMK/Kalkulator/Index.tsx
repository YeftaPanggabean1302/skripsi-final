import TablePUMK from "@/Components/PUMK/Components/Table/TablePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import React from "react";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import { TableKalkulator } from "@/Modules/PUMK";

const Index = () => {
    return (
        <MainPUMK title="Kalkulator" secondTitle="Dashboard">
            <TablePUMK
                linkAdd={`${RoutePUMK.KalkulatorCreate}`}
                linkDetail={`${RoutePUMK.KalkulatorDetail}`}
                columns={TableKalkulator}
                apiEndpoint={`${EndPointRoutePumk.KalkulatorList}`}
                showYearFilter={false}
            />
        </MainPUMK>
    );
};

export default Index;
