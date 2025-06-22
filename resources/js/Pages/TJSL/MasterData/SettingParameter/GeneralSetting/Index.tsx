import React from "react";
import TableTJSL from "@/Components/TJSL/Components/Table/TableTJSL";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { TableGeneralSettingColumns } from "@/Modules/TJSL/Data/Table";

const Index = () => {
    return (
        <MainTJSL
            header="General Setting"
            title="Daftar General Setting"
            secondTitle=""
            hasSecondTitle={false}
        >
            <TableTJSL
                linkAdd={`${RouteTJSL.CreateGeneralSetting}`}
                linkDetail={`${RouteTJSL.DetailGeneralSetting}`}
                columns={TableGeneralSettingColumns}
                apiEndpoint={`${EndPointRouteTJSL.GeneralSettingList}`}
                showYearFilter={false}
                showStatusFilter={false}
                showButtonAdd={true}
                yearFormatColumn={['index', 'name', 'type', 'value']}
            />
        </MainTJSL>
    );
};

export default Index;
