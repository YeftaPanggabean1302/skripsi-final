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
        title: "Tolak",
        key: "reject",
        dataIndex: "reject",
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
        render: (value, record) =>
            `${value} / ${
                record.pemantauan_percentage % 1 === 0
                    ? record.pemantauan_percentage
                    : parseFloat(record.pemantauan_percentage).toFixed(2)
            }%`,
    },
];

export const RecapTableColumn = [
    {
        title: "Sektor",
        key: "name",
        dataIndex: "name",
    },
    {
        title: "Alokasi (Rp)",
        key: "allocation",
        dataIndex: "allocation",
        render: (value) => MoneyFormatter.format(value),
    },
    {
        title: "% Alokasi",
        key: "allocation_percentage",
        dataIndex: "allocation_percentage",
        render: (value) =>
            `${value % 1 === 0 ? value : parseFloat(value).toFixed(2)}%`,
    },
    {
        title: "Komitmen (Rp)",
        key: "commitment",
        dataIndex: "commitment",
        render: (value) => MoneyFormatter.format(value),
    },
    {
        title: "% Komitmen",
        key: "commitment_percentage",
        dataIndex: "commitment_percentage",
        render: (value) =>
            `${value % 1 === 0 ? value : parseFloat(value).toFixed(2)}%`,
    },
    {
        title: "Realisasi (Rp)",
        key: "realization",
        dataIndex: "realization",
        render: (value) => MoneyFormatter.format(value),
    },
    {
        title: "% Realisasi",
        key: "realization_percentage",
        dataIndex: "realization_percentage",
        render: (value) =>
            `${value % 1 === 0 ? value : parseFloat(value).toFixed(2)}%`,
    },
];

export const BudgetTableColumn = (phases = []) => {
    const formattedPhases = phases.map((phase) => ({
        title: phase,
        children: [
            {
                title: "Komitment (Rp)",
                key: `${phase}_commitment`,
                render: (_, record) => {
                    const recordSectorBudget = record.sectorBudget.find(
                        (item) => item.phase === phase,
                    );
                    if (recordSectorBudget) {
                        return MoneyFormatter.format(
                            recordSectorBudget.commitment,
                        );
                    }

                    return 0;
                },
            },
            {
                title: "Realisasi (Rp)",
                key: `${phase}_realization`,
                render: (_, record) => {
                    const recordSectorBudget = record.sectorBudget.find(
                        (item) => item.phase === phase,
                    );
                    if (recordSectorBudget) {
                        return MoneyFormatter.format(
                            recordSectorBudget.realization,
                        );
                    }

                    return 0;
                },
            },
        ],
    }));
    return [
        {
            title: "Sektor",
            key: "name",
            dataIndex: "name",
        },
        ...formattedPhases,
    ];
};

export const BudgetRecapTableColumn = [
    {
        title: "Tahapan",
        key: "phase",
        dataIndex: "phase",
    },
    {
        title: "Komitment (Rp)",
        key: "commitment",
        dataIndex: "commitment",
        render: (value) => MoneyFormatter.format(value),
    },
    {
        title: "% Komitmen",
        key: "commitment_percentage",
        dataIndex: "commitment_percentage",
        render: (value) =>
            `${value % 1 === 0 ? value : parseFloat(value).toFixed(2)}%`,
    },
    {
        title: "Realisasi (Rp)",
        key: "realization",
        dataIndex: "realization",
        render: (value) => MoneyFormatter.format(value),
    },
    {
        title: "% Realisasi",
        key: "realization_percentage",
        dataIndex: "realization_percentage",
        render: (value) =>
            `${value % 1 === 0 ? value : parseFloat(value).toFixed(2)}%`,
    },
];
