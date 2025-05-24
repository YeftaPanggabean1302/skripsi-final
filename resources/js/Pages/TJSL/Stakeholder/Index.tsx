import React from "react";
import TableTJSL from "@/Components/TJSL/Components/Table/TableTJSL";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { TableStakeholderColumns } from "@/Modules/TJSL/Data/Table";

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
                linkDetail={`${RouteTJSL.DetailStakeholder}`}
                columns={TableStakeholderColumns}
                apiEndpoint={`${EndPointRouteTJSL.StakeholderMasterList}`}
                showStatusFilter={false}
                showYearFilter={false}
                yearFormatColumn={[""]}
                dateFormatColumn={[""]}
                // showButtonAdd={PermissionCheck([
                //     PermissionPUMK.pumkKalkulatorEkonomiCreate.toString(),
                // ])}
                showButtonAdd={true}
            />
        </MainTJSL>
    );
};

export default Index;
