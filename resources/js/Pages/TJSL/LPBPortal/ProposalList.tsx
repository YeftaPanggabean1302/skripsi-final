import React, { useState } from "react";
import MainTJSL from "@/Layouts/MainTJSL";
import { usePage } from "@inertiajs/inertia-react";
import TableTJSL from "@/Components/TJSL/Components/Table/TableTJSL";
import { EndPointRouteTJSL } from "@/Enums/TJSL/RouteTJSL";

const ProposalList = () => {
    return (
        <MainTJSL
            header="Portal LPB"
            title="Daftar Proposal Saya"
            secondTitle=""
            hasSecondTitle={false}
        >
            <TableTJSL
                columns={[
                    { header: "No. Proposal", accessorKey: "proposal_number" },
                    { header: "Judul Proposal", accessorKey: "title" },
                    { header: "Tahapan", accessorKey: "phase_label" },
                    { header: "Status", accessorKey: "status" },
                    { header: "Detail", accessorKey: "id" },
                ]}
                apiEndpoint={`/tjsl/lpb-portal/proposals`}
                linkAdd={``}
                linkDetail={`/tjsl/lpb-portal/proposal`}
                showStatusFilter={false}
                showYearFilter={false}
                yearFormatColumn={[]}
                dateFormatColumn={[]}
                showButtonAdd={false}
            />
        </MainTJSL>
    );
};

export default ProposalList;
