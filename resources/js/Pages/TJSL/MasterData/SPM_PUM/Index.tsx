import React from "react";
import TableTJSL from "@/Components/TJSL/Components/Table/Assessment/TableTJSL";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import {
    TableSpmPumColumns,
    TableSpmPumPicColumns,
} from "@/Modules/TJSL/Data/Table";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { PermissionTJSL } from "@/Enums/PermissionTJSL";
import { usePage } from "@inertiajs/inertia-react";

const Index = () => {
    const canChangePic = PermissionCheck([PermissionTJSL.tjslSpmPumChangePic]);
    const selectedColumns = canChangePic
        ? TableSpmPumPicColumns
        : TableSpmPumColumns;
    const customFilterStatusOptions = [
        { value: "selesai", label: "Selesai" },
        { value: "draft", label: "Draft" },
        { value: "diproses", label: "Diproses" },
    ];

    return (
        <MainTJSL
            header="SPM/PUM"
            title="Daftar SPM/PUM"
            secondTitle=""
            hasSecondTitle={false}
        >
            <TableTJSL
                showPicFilter={canChangePic}
                linkAdd={
                    !canChangePic ? `${RouteTJSL.CreateSPM_PUM}` : undefined
                }
                linkDetail={`${RouteTJSL.DetailSPM_PUM}`}
                columns={selectedColumns}
                apiEndpoint={`${EndPointRouteTJSL.SPM_PUMList}`}
                yearFormatColumn={["tahun", "termin", "sektor_tjsl"]}
                toCurrencyColumn={["nilai_pencairan"]}
                picOptions={[]}
                showButtonAdd={
                    !canChangePic &&
                    PermissionCheck([
                        PermissionTJSL.tjslSpmPumCreate.toString(),
                    ])
                }
                showStatusFilter={true}
                statusOptions={customFilterStatusOptions}
            />
        </MainTJSL>
    );
};

export default Index;
