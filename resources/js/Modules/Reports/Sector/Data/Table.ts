export const IndexTableColumn = [
    {
        title: "Sektor",
        key: "name",
        dataIndex: "name",
        sorter: true,
    },
    {
        title: "FSA",
        key: "fsa",
        dataIndex: "FSA",
        sorter: true,
    },
    {
        title: "Survey",
        key: "survey",
        dataIndex: "SURVEY",
        sorter: true,
    },
    {
        title: "Assessment",
        key: "Assessment",
        dataIndex:"ASSESSMENT",
        sorter: true,
    },
    {
        title: "Memo Penyaluran",
        key: "memo",
        dataIndex: "MEMO",
        sorter: true,
    },
    {
        title: "FPKK",
        key: "fpkk",
        dataIndex: "FPKK",
        sorter: true,
    },
    {
        title: "PKS & Legal Review",
        key: "pks",
        dataIndex: "PKS",
        sorter: true,
    },
    {
        title: "BAST",
        key: "bast",
        dataIndex: "BAST",
        sorter: true,
    },
    {
        title: "SPM/PUM",
        key: "spm",
        dataIndex: "SPM",
        sorter: true,
    },
    {
        title: "Pemantauan / avg %",
        key: "budget_amount",
        dataIndex: "budget_amount",
        sorter: true,
    },
];

export const RecapTableColumn = [
    {
        title: "Sektor",
        key: "name",
        dataIndex: "name",
        sorter: true,
    },
    {
        title: "Alokasi",
        key: "allocation",
        dataIndex: ["status", "allocation"],
        sorter: true,
    },
    {
        title: "% Alokasi",
        key: "allocation_percentage",
        dataIndex: ["status", "allocation_percentage"],
        sorter: true,
    },
    {
        title: "Komitmen",
        key: "commitment",
        dataIndex: ["status", "commitment"],
        sorter: true,
    },
    {
        title: "% Komitmen",
        key: "commitment_percentage",
        dataIndex: ["status", "commitment_percentage"],
        sorter: true,
    },
    {
        title: "Realisasi",
        key: "realization",
        dataIndex: ["status", "realization"],
        sorter: true,
    },
    {
        title: "% Realisasi",
        key: "realization_percentage",
        dataIndex: ["status", "realization_percentage"],
        sorter: true,
    },
];

export const BudgetTableColumn = [
    {
        title: "Sektor",
        key: "name",
        dataIndex: "name",
        sorter: true,
    },
    {
        title: "Tahap 1",
        children: [
            {
                title: "Komitment",
                key: "commitment_tahap_1",
                dataIndex: "commitment",
                sorter: true,
            },
            {
                title: "Realisasi",
                key: "realization_tahap_1",
                dataIndex: "realization",
                sorter: true,
            },
        ],
    },
    {
        title: "Tahap 2",
        children: [
            {
                title: "Komitment",
                key: "commitment_tahap_2",
                dataIndex: "commitment",
                sorter: true,
            },
            {
                title: "Realisasi",
                key: "realization_tahap_2",
                dataIndex: "realization",
                sorter: true,
            },
        ],
    },
    {
        title: "Tahap 3",
        children: [
            {
                title: "Komitment",
                key: "commitment_tahap_3",
                dataIndex: "commitment",
                sorter: true,
            },
            {
                title: "Realisasi",
                key: "realization_tahap_3",
                dataIndex: "realization",
                sorter: true,
            },
        ],
    },
];
