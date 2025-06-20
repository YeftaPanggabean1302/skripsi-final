import React from "react";
import TableTJSL from "@/Components/TJSL/Components/Table/TableTJSL";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { TableStakeholderType } from "@/Modules/TJSL/Data/Table";

const Index = () => {

    return (
        <MainTJSL
            header="Stakeholder Type"
            title="Daftar Stakeholder Type"
            secondTitle=""
            hasSecondTitle={false}
        >
            <TableTJSL
                linkAdd={`${RouteTJSL.CreateStakeholderType}`}
                linkDetail={`${RouteTJSL.DetailStakeholderType}`}
                columns={TableStakeholderType}
                apiEndpoint={`${EndPointRouteTJSL.StakeholderTypeList}`}
                showYearFilter={false}
                showStatusFilter={false}
                showButtonAdd={true}
                yearFormatColumn={["index", "nama"]}
            />
        </MainTJSL>
    );
};

export default Index;
