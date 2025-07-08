import React from "react";
import TableTJSL from "@/Components/TJSL/Components/Table/TableTJSL";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { TableMemoPenyaluranColumns } from "@/Modules/TJSL/Data/Table";
import { usePage } from "@inertiajs/inertia-react";

const Index = () => {
    return (
        <MainTJSL
            header="Memo Penyaluran"
            title="Daftar Memo Penyaluran"
            secondTitle=""
            hasSecondTitle={false}
        >
            <TableTJSL
                linkAdd={RouteTJSL.CreateMemoPenyaluran}
                linkDetail={`${RouteTJSL.DetailMemoPenyaluran}`}
                columns={TableMemoPenyaluranColumns}
                apiEndpoint={`${EndPointRouteTJSL.MemoPenyaluranList}`}
                yearFormatColumn={["tahun"]}
                showButtonAdd={true}
                toCurrencyColumn={["anggaran_program_tjsl"]}
            />
        </MainTJSL>
    );
};

export default Index;
