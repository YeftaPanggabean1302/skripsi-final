import TablePUMK from "@/Components/PUMK/Components/Table/TablePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import React from "react";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import { TableColumnMemoProposal } from "@/Modules/PUMK";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { PermissionPUMK } from "@/Enums/PermissionPUMK";

const Index = () => {
    return (
        <MainPUMK title="Memo Penyaluran" secondTitle="Dashboard">
            <TablePUMK
                linkAdd={`${RoutePUMK.CreateMemoPenyaluran}`}
                linkDetail={`${RoutePUMK.DetailMemoPenyaluran}`}
                columns={TableColumnMemoProposal}
                apiEndpoint={`${EndPointRoutePumk.MemoProposalList}`}
                yearFormatColumn={["tahun_penyaluran"]}
                dateFormatColumn={["tanggal_memo"]}
                showButtonAdd={PermissionCheck([
                    PermissionPUMK.pumkMemoPenyalurCreate.toString(),
                ])}
            />
        </MainPUMK>
    );
};

export default Index;
