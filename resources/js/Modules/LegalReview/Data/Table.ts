import { EDecision } from "../Entity/LegalReview";

export const TableColumn = [
    {
        title: "Nomor Legal Review",
        key: "legal_review_number",
        dataIndex: "legal_review_number",
        sorter: true,
    },
    {
        title: "No Proposal",
        key: "proposal_number",
        dataIndex: "proposal_number",
        sorter: true,
    },
    {
        title: "Lampiran Legal Review",
        key: "attachments_sheet_upload_file",
        dataIndex: "attachments_sheet_upload_file",
    },
    {
        title: "Status",
        key: "status",
        dataIndex: "status",
        sorter: false,
    },
];

export const decisions = [EDecision.Ditolak, EDecision.Feedback];
