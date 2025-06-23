import Detail from "@/Pages/Notifications/Detail";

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
    DetailViewProposal: "/tjsl/proposal/detail/view",
    ViewProposal: "/tjsl/proposal/view",

    LembagaPenerimaBantuan: "/tjsl/lembaga-penerima-bantuan",
    ViewLembagaPenerimaBantuan: "/tjsl/lembaga-penerima-bantuan/view",
    CreateLembagaPenerimaBantuan: "/tjsl/lembaga-penerima-bantuan/create",
    DetailLembagaPenerimaBantuan: "/tjsl/lembaga-penerima-bantuan/detail",
    DetailViewLembagaPenerimaBantuan: "/tjsl/lembaga-penerima-bantuan/detail/view",
    EditLembagaPenerimaBantuan: "/tjsl/lembaga-penerima-bantuan/edit",
//  DeleteLembagaPenerimaBantuan: "/tjsl/lembaga-penerima-bantuan/delete",

    FSA: "/tjsl/fsa",
    CreateFSA: "/tjsl/fsa/create",
    DetailFSA: "/tjsl/fsa/detail",
    EditFSA : "/tjsl/fsa/edit",
    DeleteFSA : "/tjsl/fsa/delete",

    Survei: "/tjsl/survei",
    CreateSurvei: "/tjsl/survei/create",
    DetailSurvei: "/tjsl/survei/detail",
    EditSurvei: "/tjsl/survei/edit",
    DeleteSurvei: "/tjsl/survei/delete",

    SurveiSetTidakSurvei: "/tjsl/survei/set-tidak-survey",

    Partai: "/tjsl/setting-parameter/partai",
    CreatePartai: "/tjsl/setting-parameter/partai/create",
    DetailPartai: "/tjsl/setting-parameter/partai/detail",
    EditPartai: "/tjsl/setting-parameter/partai/edit",
    DeletePartai: "/tjsl/setting-parameter/partai/delete",

    StakeholderType: "/tjsl/setting-parameter/stakeholder-type",
    CreateStakeholderType: "/tjsl/setting-parameter/stakeholder-type/create",
    DetailStakeholderType: "/tjsl/setting-parameter/stakeholder-type/detail",
    EditStakeholderType: "/tjsl/setting-parameter/stakeholder-type/edit",
    DeleteStakeholderType: "/tjsl/setting-parameter/stakeholder-type/delete",

    Tema: "/tjsl/setting-parameter/tema",
    CreateTema: "/tjsl/setting-parameter/tema/create",
    DetailTema: "/tjsl/setting-parameter/tema/detail",
    EditTema: "/tjsl/setting-parameter/tema/edit",
    DeleteTema: "/tjsl/setting-parameter/tema/delete",
    

    Sdgs: "/tjsl/setting-parameter/sdgs",
    CreateSdgs: "/tjsl/setting-parameter/sdgs/create",
    DetailSdgs: "/tjsl/setting-parameter/sdgs/detail",
    EditSdgs: "/tjsl/setting-parameter/sdgs/edit",
    DeleteSdgs: "/tjsl/setting-parameter/sdgs/delete",

    GeneralSetting: "/tjsl/setting-parameter/general-setting",
    CreateGeneralSetting: "/tjsl/setting-parameter/general-setting/create",
    DetailGeneralSetting: "/tjsl/setting-parameter/general-setting/detail",
    EditGeneralSetting: "/tjsl/setting-parameter/general-setting/edit",
    DeleteGeneralSetting: "/tjsl/setting-parameter/general-setting/delete",
};

export const EndPointRouteTJSL = {
    MemoPayungList: "/tjsl/memo-payung/list",
    MemoPayungStore: "/tjsl/memo-payung/create",
    MemoPayungUpdate: "/tjsl/memo-payung/edit",
    MemoPayungHistoryLog: "/tjsl/memo-payung/historylog",
    MemoPayungCheckNomorMemo: "/tjsl/memo-payung/check-nomor-memo",

    ProposalListAllTask: "/tjsl/proposal/list-all-task",
    ProposalListMyTask : "/tjsl/proposal/list-my-task",
    ProposalListView: "/tjsl/proposal/list-view",
    ProposalDetail: "/tjsl/proposal/detail",
    ProposalDownload : "/tjsl/proposal/download",
    ProposalDelete : "/tjsl/proposal/delete",
    ProposalStore: "/tjsl/proposal/store",
    ProposalUpdate : "/tjsl/proposal/update",
    ProposalHistoryLog: "/tjsl/proposal/historylog",
    ProposalStakeholder : "/tjsl/proposal/stakeholderList",
    ProposaStakeholderDetail : "/tjsl/proposal/stakeholderDetail",
    ProposalLembagaPenyalur : "/tjsl/proposal/lembaga-penyalur-list",
    ProposalLembagaPenerima : "/tjsl/proposal/lembaga-penerima-list",
    ProposalLembagaPenerimaDetail: "/tjsl/proposal/lembaga-penerima-detail",
    ProposalLdap : "/tjsl/proposal/get-ldap-user",
    ProposalRejectLetter: "/tjsl/proposal/download-surat-penolakan",
    ProposalChangeStatus: "/tjsl/proposal/changestatus",

    StakeholderMasterList: "/tjsl/stakeholder/list",
    StakeholderStore: "/tjsl/stakeholder/store",
    StakeholderUpdate: "/tjsl/stakeholder/update",
    StakeholderDelete: "/tjsl/stakeholder/delete",
    StakeholderHistoryLog: "/tjsl/stakeholder/historylog",
    StakeholderSuggestion: "/tjsl/stakeholder/suggestion",

    LembagaPenerimaBantuanList: "/tjsl/lembaga-penerima-bantuan/list",
    //ini dulu


    StakeholderList: "/tjsl/stakeholder/get-list-stakeholder",

    ProposalTakeOver : "/tjsl/proposal/take-over",

    LembagaPenerimaStore: "/tjsl/lembaga-penerima-bantuan/create",
    LembagaPenerimaGetDataProposal: "/tjsl/lembaga-penerima-bantuan/get-data-proposal",
    LembagaPenerimaLookupLocation: "/tjsl/lembaga-penerima-bantuan/lookup-location",
    LembagaPenerimaGetProvinces: "/tjsl/lembaga-penerima-bantuan/provinces",
    LembagaPenerimaGetCities: "/tjsl/lembaga-penerima-bantuan/cities",
    LembagaPenerimaHistoryLog: "/tjsl/lembaga-penerima-bantuan/historylog",
    LembagaPenerimaBantuanUpdate: "/tjsl/lembaga-penerima-bantuan/edit",
    LembagaPenerimaBantuanUploadDokumen: "/tjsl/lembaga-penerima-bantuan/upload-dokumen",
    LembagaPenerimaBantuanDownloadDokumen: "/tjsl/lembaga-penerima-bantuan/download",
    LembagaPenerimaCheckNib : "/tjsl/lembaga-penerima-bantuan/check-nib",
    LembagaPenerimaCheckNpwp : "/tjsl/lembaga-penerima-bantuan/check-npwp",
    LembagaPenerimaUpdateStatus : "/tjsl/lembaga-penerima-bantuan/update-status",
    LembagaPenerimaRefreshDetail : "/tjsl/lembaga-penerima-bantuan/refresh-detail",

    FSAStore : "/tjsl/fsa/create",
    FSAUpdate : "/tjsl/fsa/edit",
    FSAHistoryLog : "/tjsl/fsa/historylog",
    FSAList:"/tjsl/fsa/list",
    FSAGetDataProposal: "/tjsl/fsa/get-proposal",
    FSADownload : "/tjsl/fsa/download",
    FSAEditPic : "/tjsl/fsa/edit-pic",
    FSARefreshDetail : "/tjsl/fsa/refresh-detail",
    FSAGetPicName:"/tjsl/fsa/pic-names",

    SurveiList: "/tjsl/survei/list",
    SurveiStore: "/tjsl/survei/create",
    SurveiUpdate: "/tjsl/survei/edit",
    SurveiHistoryLog: "/tjsl/survei/historylog",
    SurveiGetDataProposal: "/tjsl/survei/get-proposal",
    SurveiGetPicName: "/tjsl/survei/pic-names",
    SurveiDownload: "/tjsl/survei/download",
    SurveiRefreshDetail: "/tjsl/survei/refresh-detail",
    SurveiEditPic: "/tjsl/survei/edit-pic",

    PartaiList: "/tjsl/setting-parameter/partai/list",
    PartaiStore: "/tjsl/setting-parameter/partai/create",
    PartaiDelete: "/tjsl/setting-parameter/partai/delete",
    PartaiUpdate: "/tjsl/setting-parameter/partai/update",

    StakeholderTypeList: "/tjsl/setting-parameter/stakeholder-type/list",
    StakeholderTypeStore: "/tjsl/setting-parameter/stakeholder-type/create",
    StakeholderTypeDelete: "/tjsl/setting-parameter/stakeholder-type/delete",
    StakeholderTypeUpdate: "/tjsl/setting-parameter/stakeholder-type/update",

    TemaList: "/tjsl/setting-parameter/tema/list",
    TemaStore: "/tjsl/setting-parameter/tema/create",
    TemaDelete: "/tjsl/setting-parameter/tema/delete",
    TemaUpdate: "/tjsl/setting-parameter/tema/update",
    
    SdgsList: "/tjsl/setting-parameter/sdgs/list",
    SdgsStore: "/tjsl/setting-parameter/sdgs/create",
    SdgsDelete: "/tjsl/setting-parameter/sdgs/delete",
    SdgsUpdate: "/tjsl/setting-parameter/sdgs/update",

    GeneralSettingList: "/tjsl/setting-parameter/general-setting/list",
    GeneralSettingStore: "/tjsl/setting-parameter/general-setting/create",
    GeneralSettingDelete: "/tjsl/setting-parameter/general-setting/delete",
    GeneralSettingUpdate: "/tjsl/setting-parameter/general-setting/update",
};
