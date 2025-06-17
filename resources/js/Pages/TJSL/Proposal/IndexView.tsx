import React from "react";
import TableTJSL from "@/Components/TJSL/Components/Table/TableTJSL";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { TableProposalViewColumns } from "@/Modules/TJSL/Data/Table";

const IndexView = () => {
    return (
        <MainTJSL
            header="Proposal"
            title="Daftar Proposal"
            secondTitle=""
            hasSecondTitle={false}
        >
            <TableTJSL
                linkAdd={`#`}
                linkDetail={`${RouteTJSL.DetailViewProposal}`}
                columns={TableProposalViewColumns}
                apiEndpoint={`${EndPointRouteTJSL.ProposalListView}`}
                showStatusFilter={true}
                showYearFilter={true}
                yearFormatColumn={[""]}
                dateFormatColumn={[""]}
                showButtonAdd={false}
            />
        </MainTJSL>
    );
};

export default IndexView;
