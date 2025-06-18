import React from "react";
import TableTJSL from "@/Components/TJSL/Components/Table/TableTJSL";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { TableTema } from "@/Modules/TJSL/Data/Table";

const Index = () => {

    return (
        <MainTJSL
            header="Tema"
            title="Daftar Tema"
            secondTitle=""
            hasSecondTitle={false}
        >
            <TableTJSL
                linkAdd={`${RouteTJSL.CreateTema}`}
                linkDetail={`${RouteTJSL.DetailTema}`}
                columns={TableTema}
                apiEndpoint={`${EndPointRouteTJSL.TemaList}`}
                showYearFilter={false}
                showStatusFilter={false}
                showButtonAdd={true}
                yearFormatColumn={["index", "nama"]}
            />
        </MainTJSL>
    );
};

export default Index;
