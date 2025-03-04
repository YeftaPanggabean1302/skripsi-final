import TablePUMK from "@/Components/PUMK/Components/Table/TablePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import React from "react";
import { EndPointRoutePumk } from "@/Enums/RoutePUMK";
import { TableNotifikasi } from "@/Modules/PUMK";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { PermissionPUMK } from "@/Enums/PermissionPUMK";

const Index = () => {
    return (
        <MainPUMK
            header="Notifikasi"
            title="Data Notifikasi"
            secondTitle=""
            hasSecondTitle={false}
        >
            <TablePUMK
                linkAdd={``}
                linkDetail={``}
                columns={TableNotifikasi}
                apiEndpoint={`${EndPointRoutePumk.MemoProposalList}`}
                showButtonAdd={PermissionCheck([
                    PermissionPUMK.pumkMemoPenyalurCreate.toString(),
                ])}
            />
        </MainPUMK>
    );
};

export default Index;
