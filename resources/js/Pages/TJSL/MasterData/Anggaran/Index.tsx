import React from "react";
import TableTJSL from "@/Components/TJSL/Components/Table/TableTJSL";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { TableAnggaranColumns } from "@/Modules/TJSL/Data/Table";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { PermissionTJSL } from "@/Enums/PermissionTJSL";

const Index = () => {
    return (
        <MainTJSL
            header="Anggaran TJSL"
            title="Daftar Anggaran"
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
                    "total_komitment",
                    "total_realisasi",
                ]}
                showButtonAdd={PermissionCheck([
                    PermissionTJSL.tjslAnggaranCreate.toString(),
                ])}
            />
        </MainTJSL>
    );
};

export default Index;
