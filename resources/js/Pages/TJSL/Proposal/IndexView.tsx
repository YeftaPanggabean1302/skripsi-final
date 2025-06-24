import React from "react";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { TableProposalViewColumns } from "@/Modules/TJSL/Data/Table";
import TableTJSLPic from "@/Components/TJSL/Components/Table/TableTJSLPic";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { PermissionTJSL } from "@/Enums/PermissionTJSL";
import {
    StatusProposalKadiv,
    StatusProposalTL,
    StatusSurveiList,
} from "@/Enums/StatusList";

const IndexView = () => {
    return (
        <MainTJSL
            header="Proposal"
            title="Daftar Proposal"
            secondTitle=""
            hasSecondTitle={false}
        >
            <TableTJSLPic
                linkAdd={`#`}
                linkDetail={`${RouteTJSL.DetailViewProposal}`}
                columns={TableProposalViewColumns}
                apiEndpoint={`${EndPointRouteTJSL.ProposalListView}`}
                showStatusFilter={true}
                showYearFilter={true}
                yearFormatColumn={[""]}
                dateFormatColumn={[""]}
                showButtonAdd={false}
                showPicFilter={PermissionCheck([
                    PermissionTJSL.tjslProposalApprove.toString(),
                ])}
                picOptions={[]}
                statusOptions={
                    PermissionCheck([
                        PermissionTJSL.tjslProposalApprove.toString(),
                    ])
                        ? StatusProposalTL
                        : StatusProposalKadiv
                }
            />
        </MainTJSL>
    );
};

export default IndexView;
