export const TableColumn = [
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
