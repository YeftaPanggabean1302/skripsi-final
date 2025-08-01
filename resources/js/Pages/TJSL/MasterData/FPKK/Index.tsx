import React from "react";
import TableTJSL from "@/Components/TJSL/Components/Table/Assessment/TableTJSL";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import {
    TableFpkksColumns,
    TableFpkksPicColumns,
} from "@/Modules/TJSL/Data/Table";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { PermissionTJSL } from "@/Enums/PermissionTJSL";

const Index = () => {
    const canChangePic = PermissionCheck([PermissionTJSL.tjslFpkkChangePic]);
    const selectedColumns = canChangePic
        ? TableFpkksPicColumns
        : TableFpkksColumns;

    return (
        <MainTJSL
            header="FPKK"
            title="Daftar FPKK"
            secondTitle=""
            hasSecondTitle={false}
        >
            <TableTJSL
                showPicFilter={canChangePic}
                linkAdd={!canChangePic ? `${RouteTJSL.CreateFpkk}` : undefined}
                linkDetail={`${RouteTJSL.DetailFpkk}`}
                columns={selectedColumns}
                apiEndpoint={`${EndPointRouteTJSL.FpkkList}`}
                yearFormatColumn={["tahun"]}
                dateFormatColumn={["tanggal"]}
                picOptions={[]}
                toCurrencyColumn={["nilai_pencairan"]}
                showButtonAdd={
                    !canChangePic &&
                    PermissionCheck([PermissionTJSL.tjslFpkkCreate.toString()])
                }
            />
        </MainTJSL>
    );
};

export default Index;
