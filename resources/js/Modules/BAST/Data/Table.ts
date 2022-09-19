import { EDecision } from "@/Modules/Bast/Entity/BAST";

export const TableColumn = [
    {
        title: "No",
    },
    {
        title: "Nomor Legal Review",
        key: "legal_review_number",
        dataIndex: "legal_review_number",
        sorter: true,
    },
    {
        title: "No Proposal",
        key: "proposal_id",
        dataIndex: "proposal_id",
        sorter: true,
    },
    {
        title: "Lampiran Review Draft PKS",
        key: "attachment_draft",
        dataIndex: "attachment_draft",
    },
    {
        title: "Lampiran Legal Review",
        key: "attachment_review",
        dataIndex: "attachment_review",
    },
    {
        title: "Status",
        key: "status",
        dataIndex: "status",
        sorter: false,
    },
];

export const decisions = [EDecision.Ditolak, EDecision.Feedback];
