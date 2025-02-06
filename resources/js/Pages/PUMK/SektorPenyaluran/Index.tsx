// import TablePUMK from "@/Components/PUMK/Components/Table/TablePUMK";
import TablePUMK from "@/Components/PUMK/Components/TableAno/TablePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import React from "react";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import { TableColumnMitraBinaan } from "@/Modules/PUMK";
import SectorDistribution from "@/Components/PUMK/Components/ChartAno/SectorDistribution";
// import { TableLembagaPenyalur } from "@/Modules/PUMK";

const Index = () => {
    const formattedColumns = TableColumnMitraBinaan.map((col) => ({
        key: col.accessorKey,
        label: col.header,
    }));

    return (
        <MainPUMK
            header="Sektor Penyaluran"
            title="Data Sektor Penyaluran"
            secondTitle=""
            hasSecondTitle={false}
        >
            <div>
                <SectorDistribution />
            </div>
        </MainPUMK>
    );
};

export default Index;
