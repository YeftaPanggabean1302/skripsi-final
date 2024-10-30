import TablePUMK from "@/Components/PUMK/Components/TableAno/TablePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import React from "react";
import { RoutePUMK, EndPointRoutePumk } from "@/Enums/RoutePUMK";
import { TableColumnFPKK } from "@/Modules/PUMK";
import { format } from "maplibre-gl";

const Index = () => {
    const formattedColumns = TableColumnFPKK.map(col => ({
        key: col.accessorKey,
        label: col.header,
    }));
    return (
        <MainPUMK title="FPKK" secondTitle="Dashboard">
            <TablePUMK
                linkAdd={`${RoutePUMK.CreateFPKK}`}
                columns={formattedColumns}
                apiEndpoint={`${EndPointRoutePumk.FPKKList}`}
                data={dataFPKK}
            />
        </MainPUMK>
    );
};

export default Index;
