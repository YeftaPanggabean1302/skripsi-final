import { toCurrency } from "@/Utils/utils";

export const TableColumn = [
    {
        title: "Nama Sektor",
        key: "name",
        dataIndex: "name",
        sorter: true,
    },
    {
        title: "Alokasi (Rp)",
        key: "budget_amount",
        dataIndex: "budget_amount",
        render: (value) => toCurrency(value),
        sorter: true,
    },
    {
        title: "Tahun",
        key: "year",
        dataIndex: "year",
        sorter: true,
    },
    {
        title: "Status",
        key: "is_active",
        dataIndex: "is_active",
        sorter: false,
    },
];
