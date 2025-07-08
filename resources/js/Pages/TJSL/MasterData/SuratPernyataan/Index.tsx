import React from "react";
import TableTJSL from "@/Components/TJSL/Components/Table/TableTJSL";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { TableSuratPernyataanColumns } from "@/Modules/TJSL/Data/Table";

const Index = () => {

    return (
        <MainTJSL
            header="Surat Pernyataan"
            title="Daftar Surat Pernyataan"
            secondTitle=""
            hasSecondTitle={false}
        >
            <TableTJSL
                linkAdd={`${RouteTJSL.CreateSuratPernyataan}`}
                linkDetail={`${RouteTJSL.DetailSuratPernyataan}`}
                columns={TableSuratPernyataanColumns}
                apiEndpoint={`${EndPointRouteTJSL.SuratPernyataanList}`}
                showYearFilter={true}
                showStatusFilter={true}
                showButtonAdd={true}
                yearFormatColumn={["tahun_penerimaan_bantuan", "tanggal_surat_pernyataan", "nama_lembaga_penerima_bantuan", "sektor", "nomor_proposal"]}
            />
        </MainTJSL>
    );
};

export default Index;
