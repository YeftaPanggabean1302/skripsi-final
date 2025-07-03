import React from "react";
import TableTJSLPic from "@/Components/TJSL/Components/Table/TableTJSLPic";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import {
    TableSurveiColumns,
    TableSurveiViewColumns,
} from "@/Modules/TJSL/Data/Table";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { PermissionTJSL } from "@/Enums/PermissionTJSL";

const Index = () => {
    const canChangePic = PermissionCheck([PermissionTJSL.tjslSurveyChangePic]);
    const selectedColumns = canChangePic
        ? TableSurveiViewColumns
        : TableSurveiColumns;

    return (
        <MainTJSL
            header="Survei"
            title="Daftar Survei"
            secondTitle=""
            hasSecondTitle={false}
        >
            <TableTJSLPic
                showPicFilter={canChangePic}
                linkAdd={`${RouteTJSL.CreateSurvei}`}
                linkDetail={`${RouteTJSL.DetailSurvei}`}
                columns={selectedColumns}
                apiEndpoint={`${EndPointRouteTJSL.SurveiList}`}
                yearFormatColumn={["tahun"]}
                // dateFormatColumn={["tanggal_fsa", "tanggal_survei"]}
                showButtonAdd={false}
                picOptions={[]}
            />
        </MainTJSL>
    );
};

export default Index;
