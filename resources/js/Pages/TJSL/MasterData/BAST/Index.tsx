import React from "react";
import TableTJSL from "@/Components/TJSL/Components/Table/Assessment/TableTJSL";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import {
    TableBastColumns,
    TableBastPicColumns,
} from "@/Modules/TJSL/Data/Table";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { PermissionTJSL } from "@/Enums/PermissionTJSL";

const Index = () => {
    const canChangePic = PermissionCheck([PermissionTJSL.tjslBastChangePic]);
    const selectedColumns = canChangePic
        ? TableBastPicColumns
        : TableBastColumns;

    return (
        <MainTJSL
            header="BAST"
            title="Daftar BAST"
            secondTitle=""
            hasSecondTitle={false}
        >
            <TableTJSL
                showPicFilter={canChangePic}
                linkAdd={!canChangePic ? `${RouteTJSL.CreateBast}` : undefined}
                linkDetail={`${RouteTJSL.DetailBast}`}
                columns={selectedColumns}
                apiEndpoint={`${EndPointRouteTJSL.BastList}`}
                yearFormatColumn={["tahun_penyaluran", "nomor_proposal", "nama_assessment", "tanggal_bast", "lembaga_penerima_bantuan"]}
                dateFormatColumn={["tanggal"]}
                picOptions={[]}
                showButtonAdd={!canChangePic}
            />
        </MainTJSL>
    );
};

export default Index;
