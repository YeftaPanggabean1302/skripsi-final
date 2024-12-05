import TablePUMK from "@/Components/PUMK/Components/Table/TablePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import React from "react";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import { TableColumnMitraBinaan } from "@/Modules/PUMK";
// import { TableLembagaPenyalur } from "@/Modules/PUMK";

const Index = () => {
    return (
        <MainPUMK title="Master Mitra Binaan" secondTitle="Dashboard">  
            <TablePUMK
                linkAdd={`${RoutePUMK.CreateMitraBinaan}`}
                linkDetail={``}
                // linkDetail={`${RoutePUMK.DetailMitraBinaanMasterData}`}
                columns={TableColumnMitraBinaan}
                apiEndpoint={`${EndPointRoutePumk.MitraBinaanList}`}
                showYearFilter={false}
                toCurrencyColumn={["jumlah_penyaluran_pumk"]}
            />
        </MainPUMK>
    );
};

export default Index;
