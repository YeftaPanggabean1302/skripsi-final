import React from "react";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import { PermissionTJSL } from "@/Enums/PermissionTJSL";
import { TableColumnCovenant } from "@/Modules/TJSL/Data/Table";
import MainTJSL from "@/Layouts/MainTJSL";
import TableTJSL from "@/Components/TJSL/Components/Table/TableTJSL";

const Index = () => {
    return (
        <MainTJSL
            header="Covenant"
            title="Daftar Covenant"
            secondTitle=""
            hasSecondTitle={false}
        >
            <TableTJSL
                linkAdd={`${RouteTJSL.CreateCovenant}`}
                linkDetail={`${RouteTJSL.DetailCovenant}`}
                columns={TableColumnCovenant}
                apiEndpoint={`${EndPointRouteTJSL.CovenantList}`}
                yearFormatColumn={["tahun_penyaluran"]}
                showButtonAdd={PermissionCheck([
                    PermissionTJSL.tjslCovenantsCreate.toString(),
                ])}
                showStatusFilter={false}
                showCustomFilter={true}
                customFilterPlaceholder="Status"
                customFilterOptions={[
                    { label: "Selesai", value: "selesai" },
                    { label: "Draft", value: "draft" },
                    { label: "Diproses", value: "diproses" },
                ]}
            />
        </MainTJSL>
    );
};

export default Index;
