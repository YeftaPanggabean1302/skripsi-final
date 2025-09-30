import TableTJSL from "@/Components/TJSL/Components/Table/TableTJSL";
import { PermissionTJSL } from "@/Enums/PermissionTJSL";
import { StatusViewProposal } from "@/Enums/StatusList";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { TableProposalColumns } from "@/Modules/TJSL/Data/Table";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { usePage } from "@inertiajs/inertia-react";
import React from "react";

const Index = () => {
    const { props } = usePage();

    return (
        <>
            <MainTJSL
                header="Proposal"
                title="Daftar Proposal"
                secondTitle=""
                hasSecondTitle={false}
            >
                <TableTJSL
                    linkAdd={``}
                    linkDetail={`${RouteTJSL.DetailProposalView}`}
                    showButtonAdd={false}
                    showStatusFilter={false}
                    showCustomFilter={true}
                    customFilterOptions={StatusViewProposal}
                    customFilterPlaceholder="Status"
                    columns={TableProposalColumns}
                    apiEndpoint={EndPointRouteTJSL.ProposalListViewOnly}
                    yearFormatColumn={["tahun"]}
                />
            </MainTJSL>
        </>
    );
};

export default Index;
