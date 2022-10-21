import { MoneyFormatter } from "@/Utils/utils";

export const IndexTableColumn = [
    {
        title: "Sektor",
        key: "name",
        dataIndex: "name",
    },
    {
        title: "FSA",
        key: "fsa",
        dataIndex: "FSA",
        render: (value) => MoneyFormatter.format(value),
    },
    {
        title: "Survey",
        key: "survey",
        dataIndex: "SURVEY",
        render: (value) => MoneyFormatter.format(value),
    },
    {
        title: "Assessment",
        key: "Assessment",
        dataIndex: "ASSESSMENT",
        render: (value) => MoneyFormatter.format(value),
    },
    {
        title: "Memo Penyaluran",
        key: "memo",
        dataIndex: "MEMO",
        render: (value) => MoneyFormatter.format(value),
    },
    {
        title: "FPKK",
        key: "fpkk",
        dataIndex: "FPKK",
        render: (value) => MoneyFormatter.format(value),
    },
    {
        title: "PKS & Legal Review",
        key: "pks",
        dataIndex: "PKS",
        render: (value) => MoneyFormatter.format(value),
    },
    {
        title: "BAST",
        key: "bast",
        dataIndex: "BAST",
        render: (value) => MoneyFormatter.format(value),
    },
    {
        title: "SPM/PUM",
        key: "spm",
        dataIndex: "SPM",
        render: (value) => MoneyFormatter.format(value),
    },
    {
        title: "Pemantauan / avg %",
        key: "pemantauan",
        dataIndex: "pemantauan",
        render: (value) => `${value % 1 === 0 ? value : parseFloat(value).toFixed(2)}%`,
    },
];

export const RecapTableColumn = [
    {
        title: "Sektor",
        key: "name",
        dataIndex: "name",
    },
    {
        title: "Alokasi",
        key: "allocation",
        dataIndex: "allocation",
        render: (value) => MoneyFormatter.format(value),
    },
    {
        title: "% Alokasi",
        key: "allocation_percentage",
        dataIndex: "allocation_percentage",
        render: (value) => `${value % 1 === 0 ? value : parseFloat(value).toFixed(2)}%`,
    },
    {
        title: "Komitmen",
        key: "commitment",
        dataIndex: "commitment",
        render: (value) => MoneyFormatter.format(value),
    },
    {
        title: "% Komitmen",
        key: "commitment_percentage",
        dataIndex: "commitment_percentage",
        render: (value) => `${value % 1 === 0 ? value : parseFloat(value).toFixed(2)}%`,

    },
    {
        title: "Realisasi",
        key: "realization",
        dataIndex: "realization",
        render: (value) => MoneyFormatter.format(value),
    },
    {
        title: "% Realisasi",
        key: "realization_percentage",
        dataIndex: "realization_percentage",
        render: (value) => `${value % 1 === 0 ? value : parseFloat(value).toFixed(2)}%`,
    },
];

export const BudgetTableColumn = [
    {
        title: "Sektor",
        key: "name",
        dataIndex: "name",
    },
    {
        title: "Tahap 1",
        children: [
            {
                title: "Komitment",
                key: "commitment_tahap_1",
                dataIndex: ["batch_1", "commitment"],
                render: (value) => MoneyFormatter.format(value),
            },
            {
                title: "Realisasi",
                key: "realization_tahap_1",
                dataIndex: ["batch_1", "realization"],
                render: (value) => MoneyFormatter.format(value),
            },
        ],
    },
    {
        title: "Tahap 2",
        children: [
            {
                title: "Komitment",
                key: "commitment_tahap_2",
                dataIndex: ["batch_2", "commitment"],
                render: (value) => MoneyFormatter.format(value),
            },
            {
                title: "Realisasi",
                key: "realization_tahap_2",
                dataIndex: ["batch_2", "realization"],
                render: (value) => MoneyFormatter.format(value),
            },
        ],
    },
    {
        title: "Tahap 3",
        children: [
            {
                title: "Komitment",
                key: "commitment_tahap_3",
                dataIndex: ["batch_3", "commitment"],
                render: (value) => MoneyFormatter.format(value),
            },
            {
                title: "Realisasi",
                key: "realization_tahap_3",
                dataIndex: ["batch_3", "realization"],
                render: (value) => MoneyFormatter.format(value),
            },
        ],
    },
];

export const BudgetRecapTableColumn = [
    {
        title: "Tahapan",
        key: "name",
        dataIndex: "name",
    },
    {
        title: "Komitment",
        key: "commitment",
        dataIndex: "commitment",
        render: (value) => MoneyFormatter.format(value),
    },
    {
        title: "% Komitment",
        key: "commitment_percentage",
        dataIndex: "commitment_percentage",
        render: (value) => `${value % 1 === 0 ? value : parseFloat(value).toFixed(2)}%`,
    },
    {
        title: "Realisasi",
        key: "realization",
        dataIndex: "realization",
        render: (value) => MoneyFormatter.format(value),
    },
    {
        title: "% Realisasi",
        key: "realization_percentage",
        dataIndex: "realization_percentage",
        render: (value) => `${value % 1 === 0 ? value : parseFloat(value).toFixed(2)}%`,
    },
];
