import React from "react";
import TableTJSL from "@/Components/TJSL/Components/Table/TableTJSL";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { TableAnggaranColumns } from "@/Modules/TJSL/Data/Table";

const Index = () => {
    return (
        <MainTJSL
            header="Anggaran Bantuan TJSL"
            title="Daftar Anggaran Bantuan TJSL Per Tahun"
            secondTitle=""
            hasSecondTitle={false}
        >
            <TableTJSL
                linkAdd={`#`}
                linkDetail={`${RouteTJSL.DetailAnggaranView}`}
                columns={TableAnggaranColumns}
                apiEndpoint={`${EndPointRouteTJSL.AnggaranListView}`}
                yearFormatColumn={["tahun"]}
                dateFormatColumn={["tanggal"]}
                toCurrencyColumn={[
                    "total_alokasi",
                    "total_komitmen",
                    "total_realisasi",
                    "total_sisa_anggaran",
                ]}
                showButtonAdd={false}
            />
        </MainTJSL>
    );
};

export default Index;
