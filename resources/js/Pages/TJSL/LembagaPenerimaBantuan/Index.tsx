import React from "react";
import TableTJSL from "@/Components/TJSL/Components/Table/LembagaPenyalur/TableTJSL";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { TableLembagaPenerimaBantuanViewOnlyColumns } from "@/Modules/TJSL/Data/Table";

const Index = () => {
    return (
        <MainTJSL
            header="Lembaga Penerima Bantuan"
            title="Daftar Lembaga Penerima Bantuan"
            secondTitle=""
            hasSecondTitle={false}
        >
            <TableTJSL
                linkAdd={`${RouteTJSL.CreateLembagaPenerimaBantuan}`}
                linkDetail={`${RouteTJSL.DetailViewLembagaPenerimaBantuan}`}
                columns={TableLembagaPenerimaBantuanViewOnlyColumns}
                apiEndpoint={`${EndPointRouteTJSL.LembagaPenerimaBantuanListView}`}
                yearFormatColumn={["lembaga_penerima_bantuan", "jumlah_kegiatan", "nama_pengusul"]}
                toCurrencyColumn={["total_bantuan"]}
                showButtonAdd={false}
            />
        </MainTJSL>
    );
};

export default Index;
