import React from "react";
import TableTJSL from "@/Components/TJSL/Components/Table/Assessment/TableTJSL";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { TablePksColumns, TablePksPicColumns } from "@/Modules/TJSL/Data/Table";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { PermissionTJSL } from "@/Enums/PermissionTJSL";
import { StatusPerjanjianKerjaSama } from "@/Enums/StatusList";

const Index = () => {
    const canChangePic = PermissionCheck([PermissionTJSL.tjslPksChangePic]);
    const selectedColumns = canChangePic ? TablePksPicColumns : TablePksColumns;

    return (
        <MainTJSL
            header="Perjanjian Kerja Sama"
            title="Daftar Perjanjian Kerja Sama"
            secondTitle=""
            hasSecondTitle={false}
        >
            <TableTJSL
                showPicFilter={canChangePic}
                linkAdd={!canChangePic ? `${RouteTJSL.CreatePks}` : undefined}
                linkDetail={`${RouteTJSL.DetailPks}`}
                columns={selectedColumns}
                apiEndpoint={`${EndPointRouteTJSL.PksList}`}
                yearFormatColumn={[
                    "tahun_penyaluran",
                    "nomor_proposal",
                    "nama_lembaga_penerima_bantuan",
                    "nomor_pks",
                    "pic_pt_smi",
                    "tanggal",
                ]}
                picOptions={[]}
                showButtonAdd={false}
                disableButtonAdd={true}
                statusOptions={StatusPerjanjianKerjaSama}
            />
        </MainTJSL>
    );
};

export default Index;
