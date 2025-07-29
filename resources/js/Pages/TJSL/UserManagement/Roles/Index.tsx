import React from "react";
import TableTJSL from "@/Components/TJSL/Components/Table/TableTJSL";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { TableRolesColumns } from "@/Modules/TJSL/Data/Table";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { PermissionTJSL } from "@/Enums/PermissionTJSL";

const Index = () => {
    return (
        <MainTJSL
            header="Peran"
            title="Daftar Peran"
            secondTitle=""
            hasSecondTitle={false}
        >
            <TableTJSL
                linkAdd={`${RouteTJSL.CreateRole}`}
                linkDetail={`${RouteTJSL.DetailRole}`}
                columns={TableRolesColumns}
                apiEndpoint={`${EndPointRouteTJSL.RoleMasterList}`}
                showStatusFilter={false}
                showYearFilter={false}
                yearFormatColumn={["name"]}
                dateFormatColumn={[""]}
                showButtonAdd={PermissionCheck([
                    PermissionTJSL.daftarRole.toString(),
                ])}
            />
        </MainTJSL>
    );
};

export default Index;
