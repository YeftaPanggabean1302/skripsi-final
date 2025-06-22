import React from "react";
import TableTJSLPic from "@/Components/TJSL/Components/Table/TableTJSLPic";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { TableSurveiColumns } from "@/Modules/TJSL/Data/Table";

const Index = () => {
    return (
        <MainTJSL
            header="Survei"
            title="Daftar Survei"
            secondTitle=""
            hasSecondTitle={false}
        >
            <TableTJSLPic
                showPicFilter={true}
                linkAdd={`${RouteTJSL.CreateSurvei}`}
                linkDetail={`${RouteTJSL.DetailSurvei}`}
                columns={TableSurveiColumns}
                apiEndpoint={`${EndPointRouteTJSL.SurveiList}`}
                yearFormatColumn={["tahun"]}
                dateFormatColumn={["tanggal_fsa", "tanggal_survei"]}
                showButtonAdd={false}
                picOptions={[]}
            />
        </MainTJSL>
    );
};

export default Index;
