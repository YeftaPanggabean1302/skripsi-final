import React from "react";
import TableTJSL from "@/Components/TJSL/Components/Table/TableTJSL";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { TableUsersColumns } from "@/Modules/TJSL/Data/Table";

const Index = () => {
    return (
        <MainTJSL
            header="Users"
            title="Daftar Users"
            secondTitle=""
            hasSecondTitle={false}
        >
            <TableTJSL
                linkAdd={`${RouteTJSL.CreateUser}`}
                linkDetail={`${RouteTJSL.DetailUser}`}
                columns={TableUsersColumns}
                apiEndpoint={`${EndPointRouteTJSL.UserMasterList}`}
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
