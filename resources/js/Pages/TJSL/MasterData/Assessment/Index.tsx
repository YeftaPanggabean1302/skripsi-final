import React from "react";
import TableTJSL from "@/Components/TJSL/Components/Table/Assessment/TableTJSL";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import {
    TableAssessmentColumns,
    TableAssessmentPicColumns,
} from "@/Modules/TJSL/Data/Table";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { PermissionTJSL } from "@/Enums/PermissionTJSL";

const Index = () => {
    const canChangePic = PermissionCheck([
        PermissionTJSL.tjslAssessmentChangePic,
    ]);

    const canViewOnly = PermissionCheck([PermissionTJSL.tjslAssessmentCreate]);
    const selectedColumns = canChangePic
        ? TableAssessmentPicColumns
        : TableAssessmentColumns;

    return (
        <MainTJSL
            header="Assessment"
            title="Daftar Assessment"
            secondTitle=""
            hasSecondTitle={false}
        >
            <TableTJSL
                showPicFilter={canChangePic}
                linkAdd={
                    !canChangePic ? `${RouteTJSL.CreateAssessment}` : undefined
                }
                linkDetail={`${RouteTJSL.DetailAssessment}`}
                columns={selectedColumns}
                apiEndpoint={`${EndPointRouteTJSL.AssessmentList}`}
                yearFormatColumn={["tahun"]}
                dateFormatColumn={["tanggal_assessment"]}
                picOptions={[]}
                toCurrencyColumn={[
                    "jumlah_bantuan_diajukan",
                    "jumlah_bantuan_disetujui",
                ]}
                showButtonAdd={
                    !canChangePic &&
                    PermissionCheck([
                        PermissionTJSL.tjslAssessmentCreate.toString(),
                    ])
                }
            />
        </MainTJSL>
    );
};

export default Index;
