import React from "react";
import TableTJSL from "@/Components/TJSL/Components/Table/TableTJSL";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { TableMemoPayungViewColumns } from "@/Modules/TJSL/Data/Table";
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
                linkAdd={``}
                linkDetail={`${RouteTJSL.DetailMemoPayungView}`}
                columns={TableMemoPayungViewColumns}
                apiEndpoint={`${EndPointRouteTJSL.MemoPayungListView}`}
                yearFormatColumn={["tahun"]}
                dateFormatColumn={["tanggal_memo"]}
                showStatusFilter={false}
                showButtonAdd={false}
            />
        </MainTJSL>
    );
};

export default Index;
