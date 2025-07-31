import React from "react";
import TableTJSL from "@/Components/TJSL/Components/Table/TableTJSL";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { TableMemoPayungColumns } from "@/Modules/TJSL/Data/Table";

import { PermissionCheck } from "@/Utils/PermissionCheck";
import { PermissionTJSL } from "@/Enums/PermissionTJSL";

const Index = (prop) => {
    return (
        <MainTJSL
            header="Memo Payung"
            title="Daftar Memo Payung"
            secondTitle=""
            hasSecondTitle={false}
        >
            <TableTJSL
                linkAdd={`${RouteTJSL.CreateMemoPayung}`}
                linkDetail={`${RouteTJSL.DetailMemoPayung}`}
                columns={TableMemoPayungColumns}
                apiEndpoint={`${EndPointRouteTJSL.MemoPayungList}`}
                yearFormatColumn={["tahun"]}
                dateFormatColumn={["tanggal_memo"]}
                // showButtonAdd={PermissionCheck([
                //     PermissionPUMK.pumkKalkulatorEkonomiCreate.toString(),
                // ])}
                showButtonAdd={PermissionCheck([
                    PermissionTJSL.tjslMemoPayungCreate,
                ])}
                disableButtonAdd={prop.disableButtonAdd}
            />
        </MainTJSL>
    );
};

export default Index;
