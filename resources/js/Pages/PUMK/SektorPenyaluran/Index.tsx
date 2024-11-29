// import TablePUMK from "@/Components/PUMK/Components/Table/TablePUMK";
import TablePUMK from "@/Components/PUMK/Components/TableAno/TablePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import React from "react";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import { TableColumnMitraBinaan } from "@/Modules/PUMK";
import SectorDistribution from "@/Components/PUMK/Components/ChartAno/SectorDistribution";
// import { TableLembagaPenyalur } from "@/Modules/PUMK";

const Index = () => {
    const formattedColumns = TableColumnMitraBinaan.map(col => ({
        key: col.accessorKey,
        label: col.header,
    }));

    return (
        <MainPUMK title="Master Mitra Binaan" secondTitle="Dashboard">  
            {/* <TablePUMK
                linkAdd={`${RoutePUMK.CreateMitraBinaan}`}
                linkDetail={`${RoutePUMK.DetailMitraBinaan}`}
                // linkMitra={`${EndPointRoutePumk.MitraBinaanListMitra}/2`}
                // linkDetail={`${RoutePUMK.DetailMitraBinaanMasterData}`}
                columns={formattedColumns}
                apiEndpoint={`${EndPointRoutePumk.MitraBinaanList}`}
                showYearFilter={false}
                toCurrencyColumn={["jumlah_penyaluran_pumk"]}
            /> */}
                <div>
                    <SectorDistribution />
                </div>
        </MainPUMK>
    );
};

export default Index;
