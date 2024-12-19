import TablePUMK from "@/Components/PUMK/Components/TableAno/TablePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import React, { useEffect, useState } from "react";
import { RoutePUMK, EndPointRoutePumk } from "@/Enums/RoutePUMK";
import { TableColumnVerifikasi } from "@/Modules/PUMK";
import { format } from "maplibre-gl";

const Index = () => {
    const formattedColumns = TableColumnVerifikasi.map((col) => ({
        key: col.accessorKey,
        label: col.header,
    }));

    return (
        <MainPUMK title="Verifikasi" secondTitle="Dashboard">
            <TablePUMK
                linkAdd={`${RoutePUMK.CreateVerifikasi}`}
                linkDetail={`${RoutePUMK.DetailVerifikasi}`}
                columns={formattedColumns}
                apiEndpoint={`${EndPointRoutePumk.VerifikasiList}`}
                yearFormatColumn={["tahun_penyaluran"]}
                dateFormatColumn={["tanggal_verifikasi"]}
            />
        </MainPUMK>
    );
};

export default Index;
