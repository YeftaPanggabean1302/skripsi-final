export const RouteTJSL = {
    Dashboard: "/tjsl",

    MemoPayung: "/tjsl/memo-payung",
    CreateMemoPayung: "/tjsl/memo-payung/create",
    DetailMemoPayung: "/tjsl/memo-payung/detail",
    EditMemoPayung: "/tjsl/memo-payung/edit",
    DeleteMemoPayung: "/tjsl/memo-payung/delete",

    Stakeholder: "/tjsl/stakeholder",
    CreateStakeholder: "/tjsl/stakeholder/create",
    DetailStakeholder: "/tjsl/stakeholder/detail",
    EditStakeholder: "/tjsl/stakeholder/edit",
    DeleteStakeholder: "/tjsl/stakeholder/delete",

    Proposal: "/tjsl/proposal",
    CreateProposal: "/tjsl/proposal/create",
    DetailProposal: "/tjsl/proposal/detail",
    EditProposal: "/tjsl/proposal/edit",

    LembagaPenyalurBantuan: "/tjsl/lembaga-penyalur-bantuan",
    CreateLembagaPenyalurBantuan: "/tjsl/lembaga-penyalur-bantuan/create",
    DetailLembagaPenyalurBantuan: "/tjsl/lembaga-penyalur-bantuan/detail",
    EditLembagaPenyalurBantuan: "/tjsl/lembaga-penyalur-bantuan/edit",
//  DeleteLembagaPenyalurBantuan: "/tjsl/lembaga-penyalur-bantuan/delete",

};

export const EndPointRouteTJSL = {
    MemoPayungList: "/tjsl/memo-payung/list",
    MemoPayungStore: "/tjsl/memo-payung/create",
    MemoPayungUpdate: "/tjsl/memo-payung/edit",
    MemoPayungHistoryLog: "/tjsl/memo-payung/historylog",
    MemoPayungCheckNomorMemo: "/tjsl/memo-payung/check-nomor-memo",

    ProposalListAllTask: "/tjsl/proposal/list-all-task",
    ProposalListMyTask : "/tjsl/proposal/list-my-task",
    ProposalDetail: "/tjsl/proposal/detail",
    ProposalDownload : "/tjsl/proposal/download",
    ProposalDelete : "/tjsl/proposal/delete",
    ProposalStore: "/tjsl/proposal/store",
    ProposalUpdate : "/tjsl/proposal/update",
    ProposalHistoryLog: "/tjsl/proposal/historylog",
    ProposalStakeholder : "/tjsl/proposal/stakeholderList",
    ProposalLembagaPenyalur : "/tjsl/proposal/lembaga-penyalur-list",
    ProposalLembagaPenerima : "/tjsl/proposal/lembaga-penerima-list",
    ProposalLdap : "/tjsl/proposal/get-ldap-user",

    StakeholderMasterList: "/tjsl/stakeholder/list",
    StakeholderStore: "/tjsl/stakeholder/store",
    StakeholderUpdate: "/tjsl/stakeholder/update",
    StakeholderDelete: "/tjsl/stakeholder/delete",
    StakeholderHistoryLog: "/tjsl/stakeholder/historylog",
    StakeholderSuggestion: "/tjsl/stakeholder/suggestion",

    LembagaPenyalurBantuanList: "/tjsl/lembaga-penyalur-bantuan/list",

    StakeholderList: "/tjsl/stakeholder/get-list-stakeholder",

    ProposalTakeOver : "/tjsl/proposal/take-over",

    LembagaPenyalurStore: "/tjsl/lembaga-penyalur-bantuan/create",
    LembagaPenyalurGetDataProposal: "/tjsl/lembaga-penyalur-bantuan/get-data-proposal",
};
