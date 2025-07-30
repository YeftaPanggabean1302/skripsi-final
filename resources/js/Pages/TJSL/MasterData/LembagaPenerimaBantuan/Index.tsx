import React from "react";
import TableTJSL from "@/Components/TJSL/Components/Table/LembagaPenyalur/TableTJSL";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { TableLembagaPenerimaBantuanColumns } from "@/Modules/TJSL/Data/Table";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { PermissionTJSL } from "@/Enums/PermissionTJSL";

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
                linkDetail={`${RouteTJSL.DetailLembagaPenerimaBantuan}`}
                columns={TableLembagaPenerimaBantuanColumns}
                apiEndpoint={`${EndPointRouteTJSL.LembagaPenerimaBantuanList}`}
                yearFormatColumn={["kriteria"]}
                // dateFormatColumn={["tanggal_memo"]}
                showButtonAdd={PermissionCheck([
                    PermissionTJSL.tjslLembagaPenerimaBantuanCreate.toString(),
                ])}
                showStatusLembagaFilter={true}
            />
        </MainTJSL>
    );
};

export default Index;
