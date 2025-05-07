import TableTJSL from "@/Components/TJSL/Components/Table/Proposal/TableTJSL";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { TableProposalColumns } from "@/Modules/TJSL/Data/Table";
import { usePage } from "@inertiajs/inertia-react";
import React from "react";

const Index = () => {
    const { props } = usePage();

    return (
        <>
            <MainTJSL
                header="Proposal"
                title=""
                secondTitle=""
                hasSecondTitle={false}
            >
                <TableTJSL
                    linkAdd={`${RouteTJSL.CreateProposal}`}
                    linkDetail={`${RouteTJSL.DetailProposal}`}
                    columns={TableProposalColumns}
                    apiEndpoint={`${EndPointRouteTJSL.ProposalList}`}
                    yearFormatColumn={["tahun"]}
                    dateFormatColumn={["tanggal_proposal"]}
                    showButtonAdd={true}
                />
            </MainTJSL>
        </>
    );
};

export default Index;
