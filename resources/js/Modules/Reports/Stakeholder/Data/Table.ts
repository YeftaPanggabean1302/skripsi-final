import { MoneyFormatter } from "@/Utils/utils";

export const BudgetTableColumn = [
  {
      title: "Nama Proposal",
      key: "title",
      dataIndex: "title",
  },
  {
    title: "Tahap",
    key: "phase",
    dataIndex: "phase",
  },
  {
    title: "Stakeholder",
    key: "stakeholder_name",
    dataIndex: "stakeholder_name",
  },
  {
    title: "Pengusul",
    key: "stakeholder_proposer",
    dataIndex: "stakeholder_proposer",
  },
  {
    title: "Direktorat",
    key: "stakeholder_department",
    dataIndex: "stakeholder_department",
  },
  {
    title: "Anggaran (Rp.)",
    key: "proposed_budget",
    dataIndex: "proposed_budget",
    render: (value) => MoneyFormatter.format(value),
  },
  {
    title: "Status",
    key: "proposal_status",
    dataIndex: "proposal_status",
  },
];
