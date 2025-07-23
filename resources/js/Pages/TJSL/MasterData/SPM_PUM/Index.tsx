import React from "react";
import TableTJSL from "@/Components/TJSL/Components/Table/Assessment/TableTJSL";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { TableSpmPumColumns } from "@/Modules/TJSL/Data/Table";

const Index = () => {
    return (
        <MainTJSL
            header="SPM/PUM"
            title="Daftar SPM/PUM"
            secondTitle=""
            hasSecondTitle={false}
        >
            <TableTJSL
                linkAdd={`${RouteTJSL.CreateSPM_PUM}`}
                linkDetail={`${RouteTJSL.DetailSPM_PUM}`}
                columns={TableSpmPumColumns}
                apiEndpoint={`${EndPointRouteTJSL.SPM_PUMList}`}
                yearFormatColumn={["tahun", "termin"]}
                toCurrencyColumn={["nilai_pencairan"]}
                showButtonAdd={true}
                picOptions={[]}
            />
        </MainTJSL>
    );
};

export default Index;
