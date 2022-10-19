import { EDecision } from "../Entity/LegalReviewSubmission";

export const TableColumn = [
    {
        title: "Nomor Pengajuan LR",
        key: "submission_number",
        dataIndex: "submission_number",
        sorter: true,
    },
    {
        title: "Perihal",
        key: "description",
        dataIndex: "description",
        sorter: true,
    },
    {
        title: "Jumlah",
        key: "count",
        dataIndex: "count",
        sorter: true,
    },
    {
        title: "Lampiran Pengajuan LR",
        key: "attachment_sheet",
        dataIndex: "attachment_sheet",
    },
    {
        title: "Status",
        key: "status",
        dataIndex: "status",
        sorter: true,
    },
];

export const decisions = [EDecision.Approved, EDecision.Feedback];
