import React from "react";
import TableTJSL from "@/Components/TJSL/Components/Table/LembagaPenyalur/TableTJSL";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { TableLembagaPenyalurBantuanColumns } from "@/Modules/TJSL/Data/Table";

const Index = () => {
    return (
        <MainTJSL
            header="Lembaga Penyalur Bantuan test"
            title="Daftar Lembaga Penerima Bantuan"
            secondTitle=""
            hasSecondTitle={false}
        >
            <TableTJSL
                linkAdd={`${RouteTJSL.CreateLembagaPenyalurBantuan}`}
                linkDetail={`${RouteTJSL.DetailLembagaPenyalurBantuan}`}
                columns={TableLembagaPenyalurBantuanColumns}
                apiEndpoint={`${EndPointRouteTJSL.LembagaPenyalurBantuanList}`}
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
