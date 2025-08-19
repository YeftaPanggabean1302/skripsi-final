import React from "react";
import TableTJSL from "@/Components/TJSL/Components/Table/TableTJSL";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { TableAnggaranColumns } from "@/Modules/TJSL/Data/Table";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { PermissionTJSL } from "@/Enums/PermissionTJSL";
import { usePage } from "@inertiajs/inertia-react";

const Index = () => {
    const { anggaranExists } = usePage().props as any;

    return (
        <MainTJSL
            header="Anggaran Bantuan TJSL"
            title="Daftar Anggaran Bantuan TJSL Per Tahun"
            secondTitle=""
            hasSecondTitle={false}
        >
            <TableTJSL
                linkAdd={`${RouteTJSL.CreateAnggaran}`}
                linkDetail={`${RouteTJSL.DetailAnggaran}`}
                columns={TableAnggaranColumns}
                apiEndpoint={`${EndPointRouteTJSL.AnggaranList}`}
                yearFormatColumn={["tahun"]}
                dateFormatColumn={["tanggal"]}
                toCurrencyColumn={[
                    "total_alokasi",
                    "total_komitmen",
                    "total_realisasi",
                    "total_sisa_anggaran",
                ]}
                showButtonAdd={PermissionCheck([
                    PermissionTJSL.tjslAnggaranCreate.toString(),
                ])}
                disableButtonAdd={anggaranExists}
            />
        </MainTJSL>
    );
};

export default Index;
