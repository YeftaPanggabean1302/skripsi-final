import React from "react";
import TableTJSL from "@/Components/TJSL/Components/Table/TableTJSL";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { TableMemoPenyaluranViewColumns } from "@/Modules/TJSL/Data/Table";
import { usePage } from "@inertiajs/inertia-react";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { PermissionTJSL } from "@/Enums/PermissionTJSL";

const Index = () => {
    return (
        <MainTJSL
            header="Memo Penyaluran"
            title="Daftar Memo Penyaluran"
            secondTitle=""
            hasSecondTitle={false}
        >
            <TableTJSL
                linkAdd={''}
                linkDetail={`${RouteTJSL.DetailMemoPenyaluranView}`}
                columns={TableMemoPenyaluranViewColumns}
                apiEndpoint={`${EndPointRouteTJSL.MemoPenyaluranListView}`}
                yearFormatColumn={[
                    "tahun",
                    "nomor_memo",
                    "penyaluran_ke",
                    "tanggal",
                ]}
                showStatusFilter={false}
                showButtonAdd={false}
                dateFormatColumn={["tanggal"]}
                toCurrencyColumn={["anggaran_program_tjsl"]}
            />
        </MainTJSL>
    );
};

export default Index;
