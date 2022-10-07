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
        dataIndex: ["status", "FSA"],
        sorter: true,
    },
    {
        title: "Survey",
        key: "survey",
        dataIndex: ["status", "SURVEY"],
        sorter: true,
    },
    {
        title: "Assessment",
        key: "Assessment",
        dataIndex:["status", "ASSESSMENT"],
        sorter: true,
    },
    {
        title: "Memo Penyaluran",
        key: "memo",
        dataIndex: ["status", "MEMO"],
        sorter: true,
    },
    {
        title: "FPKK",
        key: "fpkk",
        dataIndex: ["status", "FPKK"],
        sorter: true,
    },
    {
        title: "PKS & Legal Review",
        key: "pks",
        dataIndex: ["status", "PKS"],
        sorter: true,
    },
    {
        title: "BAST",
        key: "bast",
        dataIndex: ["status", "BAST"],
        sorter: true,
    },
    {
        title: "SPM/PUM",
        key: "spm",
        dataIndex: ["status", "SPM"],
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
