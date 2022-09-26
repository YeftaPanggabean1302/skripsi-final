import { EDecision } from "../Entity/LegalReview";

export const TableColumn = [
    {
        title: "No",
    },
    {
        title: "Nomor BAST",
        key: "bast_number",
        dataIndex: "bast_number",
        sorter: true,
    },
    {
        title: "Penerima Bantuan",
        key: "beneficiary",
        dataIndex: "beneficiary",
        sorter: true,
    },
    {
        title: "Pilih Kedua",
        key: "second_choice",
        dataIndex: "second_choice",
        sorter: true,
    },
    {
        title: "Lampiran BAST",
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
