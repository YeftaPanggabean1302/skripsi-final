import TableTJSL from "@/Components/TJSL/Components/Table/WithTabPane/TableTJSL";
import { PermissionTJSL } from "@/Enums/PermissionTJSL";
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
                    linkAdd={`${RouteTJSL.CreateProposal}`}
                    linkDetail={`${RouteTJSL.DetailProposal}`}
                    showButtonAdd={PermissionCheck([
                        PermissionTJSL.tjslProposalCreate.toString(),
                    ])}
                    tabs={[
                        {
                            key: "mytask",
                            label: "Assigned Task",
                            apiEndpoint: EndPointRouteTJSL.ProposalListMyTask,
                            columns: TableProposalColumns,
                            dateFormatColumn: ["tanggal_proposal"],
                            yearFormatColumn: ["tahun"],
                        },
                        {
                            key: "alltask",
                            label: "All Task",
                            apiEndpoint: EndPointRouteTJSL.ProposalListAllTask,
                            columns: TableProposalColumns,
                            dateFormatColumn: ["tanggal_proposal"],
                            yearFormatColumn: ["tahun"],
                        },
                    ]}
                />
            </MainTJSL>
        </>
    );
};

export default Index;
