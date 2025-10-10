import React from "react";
import TableTJSL from "@/Components/TJSL/Components/Table/FSA/TableTJSL";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { TableFSAColumns, TableFSAColumnsPIC } from "@/Modules/TJSL/Data/Table";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { PermissionTJSL } from "@/Enums/PermissionTJSL";

const Index = () => {
    const canChangePic = PermissionCheck([PermissionTJSL.tjslFsaChangePic]);
    const selectedColumns = canChangePic ? TableFSAColumnsPIC : TableFSAColumns;

    return (
        <MainTJSL
            header="Form Screening Awal"
            title="Daftar Form Screening Awal"
            secondTitle=""
            hasSecondTitle={false}
        >
            <TableTJSL
                showPicFilter={canChangePic}
                linkAdd={!canChangePic ? `${RouteTJSL.CreateFSA}` : undefined}
                linkDetail={`${RouteTJSL.DetailFSA}`}
                columns={selectedColumns}
                apiEndpoint={`${EndPointRouteTJSL.FSAList}`}
                dateFormatColumn={["tanggal_fsa"]}
                yearFormatColumn={["tahun"]}
                showButtonAdd={
                    !canChangePic &&
                    PermissionCheck([PermissionTJSL.tjslFsaCreate.toString()])
                }
                toCurrencyColumn={["jumlah_bantuan"]}
                picOptions={[]}
            />
        </MainTJSL>
    );
};

export default Index;
