import React from "react";
import TableTJSL from "@/Components/TJSL/Components/Table/TableTJSL";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { TableSdgs } from "@/Modules/TJSL/Data/Table";

const Index = () => {

    return (
        <MainTJSL
            header="SDGs"
            title="Daftar SDGs"
            secondTitle=""
            hasSecondTitle={false}
        >
            <TableTJSL
                linkAdd={`${RouteTJSL.CreateSdgs}`}
                linkDetail={`${RouteTJSL.DetailSdgs}`}
                columns={TableSdgs}
                apiEndpoint={`${EndPointRouteTJSL.SdgsList}`}
                showYearFilter={false}
                showStatusFilter={false}
                showButtonAdd={true}
                yearFormatColumn={["index", "nama", "image_url"]}
            />
        </MainTJSL>
    );
};

export default Index;
