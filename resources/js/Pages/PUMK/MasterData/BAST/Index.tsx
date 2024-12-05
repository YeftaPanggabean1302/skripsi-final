import TablePUMK from "@/Components/PUMK/Components/TableAno/TablePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import React from "react";
import { RoutePUMK, EndPointRoutePumk } from "@/Enums/RoutePUMK";
import { TableColumnBAST } from "@/Modules/PUMK";

const Index = () => {
    const formattedColumns = TableColumnBAST.map((col) => ({
        key: col.accessorKey,
        label: col.header,
    }));

    return (
        <MainPUMK title="BAST" secondTitle="Dashboard">
            <></>
            <TablePUMK
                linkAdd={`${RoutePUMK.CreateBAST}`}
                linkDetail={`${RoutePUMK.DetailBAST}`}
                columns={formattedColumns}
                apiEndpoint={`${EndPointRoutePumk.BASTList}`}
                yearFormatColumn={["tahun_penyaluran"]}
                dateFormatColumn={["tanggal_bast"]}
            />
        </MainPUMK>
    );
};

export default Index;
