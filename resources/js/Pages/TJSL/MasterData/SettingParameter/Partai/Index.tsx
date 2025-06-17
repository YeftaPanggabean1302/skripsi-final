import React from "react";
import TableTJSL from "@/Components/TJSL/Components/Table/TableTJSL";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { TablePartaiColumns } from "@/Modules/TJSL/Data/Table";

const Index = () => {

    return (
        <MainTJSL
            header="Partai"
            title="Daftar Partai"
            secondTitle=""
            hasSecondTitle={false}
        >
            <TableTJSL
                linkAdd={`${RouteTJSL.CreatePartai}`}
                linkDetail={`${RouteTJSL.DetailPartai}`}
                columns={TablePartaiColumns}
                apiEndpoint={`${EndPointRouteTJSL.PartaiList}`}
                showYearFilter={false}
                showStatusFilter={false}
                showButtonAdd={true}
                yearFormatColumn={["index", "nama"]}
            />
        </MainTJSL>
    );
};

export default Index;
