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
    },
    {
        title: "Survey",
        key: "survey",
        dataIndex: "SURVEY",
    },
    {
        title: "Assessment",
        key: "Assessment",
        dataIndex:"ASSESSMENT",
    },
    {
        title: "Memo Penyaluran",
        key: "memo",
        dataIndex: "MEMO",
    },
    {
        title: "FPKK",
        key: "fpkk",
        dataIndex: "FPKK",
    },
    {
        title: "PKS & Legal Review",
        key: "pks",
        dataIndex: "PKS",
    },
    {
        title: "BAST",
        key: "bast",
        dataIndex: "BAST",
    },
    {
        title: "SPM/PUM",
        key: "spm",
        dataIndex: "SPM",
    },
    {
        title: "Pemantauan / avg %",
        key: "budget_amount",
        dataIndex: "budget_amount",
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
    },
    {
        title: "% Alokasi",
        key: "allocation_percentage",
        dataIndex: "allocation_percentage",
    },
    {
        title: "Komitmen",
        key: "commitment",
        dataIndex: "commitment",
    },
    {
        title: "% Komitmen",
        key: "commitment_percentage",
        dataIndex: "commitment_percentage",
    },
    {
        title: "Realisasi",
        key: "realization",
        dataIndex: "realization",
    },
    {
        title: "% Realisasi",
        key: "realization_percentage",
        dataIndex: "realization_percentage",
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
            },
            {
                title: "Realisasi",
                key: "realization_tahap_1",
                dataIndex: ["batch_1", "realization"],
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
            },
            {
                title: "Realisasi",
                key: "realization_tahap_2",
                dataIndex: ["batch_2", "realization"],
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
            },
            {
                title: "Realisasi",
                key: "realization_tahap_3",
                dataIndex: ["batch_3", "realization"],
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
    },
    {
        title: "% Komitment",
        key: "commitment_percentage",
        dataIndex: "commitment_percentage",
    },
    {
        title: "Realisasi",
        key: "realization",
        dataIndex: "realization",
    },
    {
        title: "% Realisasi",
        key: "realization_percentage",
        dataIndex: "realization_percentage",
    },
];
