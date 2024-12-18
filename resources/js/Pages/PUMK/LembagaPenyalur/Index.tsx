import TablePUMK from "@/Components/PUMK/Components/Table/TablePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import React from "react";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import { TableLembagaPenyalur } from "@/Modules/PUMK";

const Index = () => {
    return (
        <MainPUMK title="Lembaga Penyalur" secondTitle="Dashboard">
            <TablePUMK
                linkAdd={`${RoutePUMK.CreateLembagaPenyalur}`}
                linkDetail={`${RoutePUMK.DetailLembagaPenyalur}`}
                columns={TableLembagaPenyalur}
                apiEndpoint={`${EndPointRoutePumk.LembagaPenyalurList}`}
                showYearFilter={false}
                showStatusFilter={false}
                toCurrencyColumn={["jumlah_penyaluran_pumk"]}
                showButtonAdd={false}
            />
        </MainPUMK>
    );
};

export default Index;
