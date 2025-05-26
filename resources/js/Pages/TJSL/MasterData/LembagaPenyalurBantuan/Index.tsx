import React from "react";
import TableTJSL from "@/Components/TJSL/Components/Table/LembagaPenyalur/TableTJSL";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { TableLembagaPenerimaBantuanColumns } from "@/Modules/TJSL/Data/Table";

const Index = () => {
    return (
        <MainTJSL
            header="Lembaga Penyalur Bantuan"
            title="Daftar Lembaga Penyalur Bantuan"
            secondTitle=""
            hasSecondTitle={false}
        >
            <TableTJSL
                linkAdd={`${RouteTJSL.CreateLembagaPenerimaBantuan}`}
                linkDetail={`${RouteTJSL.DetailLembagaPenerimaBantuan}`}
                columns={TableLembagaPenerimaBantuanColumns}
                apiEndpoint={`${EndPointRouteTJSL.LembagaPenerimaBantuanList}`}
                // yearFormatColumn={["tahun"]}
                // dateFormatColumn={["tanggal_memo"]}
                // showButtonAdd={PermissionCheck([
                //     PermissionPUMK.pumkKalkulatorEkonomiCreate.toString(),
                // ])}
                showButtonAdd={true}
            />
        </MainTJSL>
    );
};

export default Index;
