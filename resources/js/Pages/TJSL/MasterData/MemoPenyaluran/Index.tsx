import React from "react";
import TableTJSL from "@/Components/TJSL/Components/Table/TableTJSL";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { TableMemoPenyaluranColumns } from "@/Modules/TJSL/Data/Table";
import { usePage } from "@inertiajs/inertia-react";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { PermissionTJSL } from "@/Enums/PermissionTJSL";

const Index = () => {
    const canCreate = PermissionCheck([
        PermissionTJSL.tjslMemoPenyaluranCreate,
    ]);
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
                dateFormatColumn={["tanggal"]}
                yearFormatColumn={[
                    "tahun",
                    "nomor_memo",
                    "penyaluran_ke",
                    "tanggal",
                ]}
                showButtonAdd={canCreate}
                toCurrencyColumn={["anggaran_program_tjsl"]}
            />
        </MainTJSL>
    );
};

export default Index;
