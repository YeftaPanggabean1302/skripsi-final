import React from "react";
import TableTJSL from "@/Components/TJSL/Components/Table/Assessment/TableTJSL";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import {
    TableSuratPernyataanColumns,
    TableSuratPernyataanPicColumns,
} from "@/Modules/TJSL/Data/Table";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { PermissionTJSL } from "@/Enums/PermissionTJSL";

const Index = () => {
    const canChangePic = PermissionCheck([
        PermissionTJSL.tjslSuratPernyataanChangePic,
    ]);
    const selectedColumns = canChangePic
        ? TableSuratPernyataanPicColumns
        : TableSuratPernyataanColumns;

    return (
        <MainTJSL
            header="Surat Pernyataan"
            title="Daftar Surat Pernyataan"
            secondTitle=""
            hasSecondTitle={false}
        >
            <TableTJSL
                showPicFilter={canChangePic}
                linkAdd={
                    !canChangePic
                        ? `${RouteTJSL.CreateSuratPernyataan}`
                        : undefined
                }
                linkDetail={`${RouteTJSL.DetailSuratPernyataan}`}
                columns={selectedColumns}
                apiEndpoint={`${EndPointRouteTJSL.SuratPernyataanList}`}
                yearFormatColumn={[
                    "tahun_penerimaan_bantuan",
                    "tanggal_surat_pernyataan",
                    "nama_lembaga_penerima_bantuan",
                    "sektor",
                    "pic_pt_smi",
                    "nomor_proposal",
                ]}
                picOptions={[]}
                showButtonAdd={
                    !canChangePic &&
                    PermissionCheck([
                        PermissionTJSL.tjslSuratPernyataanCreate.toString(),
                    ])
                }
            />
        </MainTJSL>
    );
};

export default Index;
