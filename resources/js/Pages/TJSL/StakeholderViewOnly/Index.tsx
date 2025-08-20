import React from "react";
import TableTJSL from "@/Components/TJSL/Components/Table/TableTJSL";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { TableViewStakeholderColumns, TableStakeholderColumns } from "@/Modules/TJSL/Data/Table";
import { PermissionTJSL } from "@/Enums/PermissionTJSL";
import { PermissionCheck } from "@/Utils/PermissionCheck";

const Index = () => {
    return (
        <MainTJSL
            header="Stakeholder"
            title="Daftar Stakeholder"
            secondTitle=""
            hasSecondTitle={false}
        >
            <TableTJSL
                linkAdd={`${RouteTJSL.CreateStakeholder}`}
                linkDetail={`${RouteTJSL.DetailViewStakeholder}`}
                columns={TableViewStakeholderColumns}
                apiEndpoint={`${EndPointRouteTJSL.StakeholderListView}`}
                toCurrencyColumn={["nominal_bantuan_disetujui"]}
                showStatusFilter={false}
                showYearFilter={false}
                yearFormatColumn={[""]}
                dateFormatColumn={[""]}
                showButtonAdd={false}
            />
        </MainTJSL>
    );
};

export default Index;
