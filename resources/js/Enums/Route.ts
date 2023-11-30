export const Route = {
    Dashboard: "/dashboard",
    Logout: "/logout",
    Login: "/login",

    User: "/users",
    CreateUser: "/users/create",
    UpdateUser: "/users/update",
    LdapFindUser: "/users/ldap-find",
    LdapGetUser: "/users/ldap-get",

    RolePermission: "/role-permissions",
    CreateRolePermission: "/role-permissions/create",
    UpdateRolePermission: "/role-permissions/update",

    Locations: "/locations",
    CreateLocation: "/locations/create",
    UpdateLocation: "/locations/update",

    Stakeholders: "/stakeholders",
    CreateStakeholder: "/stakeholders/create",
    UpdateStakeholder: "/stakeholders/update",

    TemplateForm: "/template-forms",
    CreateTemplateForm: "/template-forms/create",
    UpdateTemplateForm: "/template-forms/update",

    WhatsappTemplate: "/whatsapp-templates",
    CreateWhatsappTemplate: "/whatsapp-templates/create",
    UpdateWhatsappTemplate: "/whatsapp-templates/update",

    Sectors: "/sectors",
    CreateSector: "/sectors/create",
    UpdateSector: "/sectors/update",

    Headcounts: "/headcounts",
    CreateHeadcount: "/headcounts/create",
    UpdateHeadcount: "/headcounts/update",

    AttachmentShow: "/attachment/show",

    SupportDocument: "/support-documents",
    CreateSupportDocument: "/support-documents/create",
    UpdateSupportDocument: "/support-documents/update",

    Beneficiary: "/beneficiaries",
    CreateBeneficiary: "/beneficiaries/create",
    UpdateBeneficiary: "/beneficiaries/update",

    UpdateBeneficiaryDocument: "/beneficiary_documents/update",
    DeleteBeneficiaryDocument: "/beneficiary_documents/delete",

    Proposals: "/proposals",
    CreateProposal: "/proposals/create",
    CreateProposalAutosave: "/proposals/create-autosave",
    UpdateProposal: "/proposals/update",

    LegalReview: "/legal-reviews",
    LegalReviewCreate: "/legal-reviews/create",
    LegalReviewCreateAutosave: "/legal-reviews/autosave",
    LegalReviewUpdate: "/legal-reviews/update",
    LegalReviewRevision: "/legal-reviews/revision",
    LegalReviewFinal: "/legal-reviews/final",
    LegalReviewApproval: "/approval",

    LegalReviewSubmission: "/legal-review-submissions",
    LegalReviewSubmissionCreate: "/legal-review-submissions/create",
    LegalReviewSubmissionCreateAutosave: "/legal-review-submissions/autosave",
    LegalReviewSubmissionUpdate: "/legal-review-submissions/update",
    LegalReviewSubmissionRevision: "/legal-review-submissions/revision",
    LegalReviewSubmissionFinal: "/legal-review-submissions/final",
    LegalReviewSubmissionApproval: "/approval",

    BAST: "/basts",
    CreateBAST: "/basts/create",
    CreateBASTAutosave: "/basts/autosave",
    DecisionBAST: "/basts/decision",
    UpdateBAST: "/basts/update",
    FinalBast: "/basts/final",

    DistributionMemo: "/distribution-memos",
    CreateDistributionMemo: "/distribution-memos/create",
    CreateDistributionMemoAutosave: "/distribution-memos/autosave",
    UpdateDistributionMemo: "/distribution-memos/update",
    DeleteDistributionMemo: "/distribution-memos/delete",

    ProsesFsaProposal: "/fsa-process",
    ProsesSurveyProposal: "/survey-process",

    FPKK: "/fpkks",
    CreateFPKK: "/fpkks/create",
    CreateFPKKAutosave: "/fpkks/autosave",
    UpdateFPKK: "/fpkks/update",
    RevisionFPKK: "/fpkks/revision",
    UploadFinalFPKK: "/fpkks/final",
    ApproveFPKK: "/approval",
    ApproveFPKKHeadcount: "/headcount-approval",
    CreateHeadcountFPKK: "/create-headcount",

    ProcessFsaProposal: "/fsa-process",
    ProcessSurveyProposal: "/survey-process",
    ProcessAssessmentProposal: "/assessment-process",
    UpdateAssessmentProposal: "/assessment-update",
    FeedbackAssessmentProposal: "/assessment-feedback",

    SPM: "/spm",
    CreateSPM: "/spm/create",
    CreateSPMAutosave: "/spm/autosave",
    DecisionSPM: "/spm/decision",
    UpdateSPM: "/spm/update",
    RevisionSPM: "/spm/revision",

    PKS: "/pks",
    UpdatePKS: "/pks/update",
    UploadPKS: "/pks/upload",

    DraftPKS: "/draft-pks",
    CreateDraftPKS: "/draft-pks/create",
    CreateDraftPKSAutosave: "/draft-pks/autosave",
    UpdateDraftPKS: "/draft-pks/update",
    DocumentDraftPKS: "/draft-pks/beneficiaries",

    Reminder: "/reminders",
    CreateReminder: "/reminders/create",
    UpdateReminder: "/reminders/update",

    Notification: "/notification-settings",
    CreateNotification: "/notification-settings/create",
    UpdateNotification: "/notification-settings/update",

    ReportSector: "/reports/sector",
    ReportSectorBudget: "/reports/sector/budget",
    ReportSectorRecap: "/reports/sector/recap",
    ReportStakeholderBudget: "/reports/stakeholders/budget",
    ReportSectorDownload: "/reports/sector/download",
    ReportStakeholderDownload: "/reports/stakeholders/download",

    ProgramMonitoring: "/program-monitorings",
    CreateProgramMonitoring: "/program-monitorings/create",
    UpdateProgramMonitoring: "/program-monitorings/update",
};

export const EndpointRoute = {
    Login: "/login",
    Logout: "/logout",

    User: "/users",
    SyncUsers: "/users/sync-all",
    SyncSingleUser: "/users/sync-single",
    CreateUser: "/users/create",
    UpdateUser: "/users/update",
    DeleteUser: "/users/delete",

    RolePermission: "/role-permissions",
    CreateRolePermission: "/role-permissions/create",
    UpdateRolePermission: "/role-permissions/update",
    DeleteRolePermission: "/role-permissions/delete",

    CreateLocation: "/locations/create",
    UpdateLocation: "/locations/update",
    DeleteLocation: "/locations/delete",

    CreateStakeholder: "/stakeholders/create",
    UpdateStakeholder: "/stakeholders/update",
    DeleteStakeholder: "/stakeholders/delete",
    SyncStakeholder: "/stakeholders/sync",

    CreateTemplateForm: "/template-forms/create",
    UpdateTemplateForm: "/template-forms/update",
    DeleteTemplateForm: "/template-forms/delete",

    CreateWhatsappTemplate: "/whatsapp-templates/create",
    UpdateWhatsappTemplate: "/whatsapp-templates/update",
    DeleteWhatsappTemplate: "/whatsapp-templates/delete",

    CreateSector: "/sectors/create",
    UpdateSector: "/sectors/update",
    DeleteSector: "/sectors/delete",

    CreateHeadcount: "/headcounts/create",
    UpdateHeadcount: "/headcounts/update",
    DeleteHeadcount: "/headcounts/delete",

    UploadFile: "/commons/attachment/store",
    DeleteFile: "/commons/attachment/delete",

    CreateSupportDocument: "/support-documents/create",
    UpdateSupportDocument: "/support-documents/update",
    DeleteSupportDocument: "/support-documents/delete",

    CreateBeneficiary: "/beneficiaries/create",
    UpdateBeneficiary: "/beneficiaries/update",
    DeleteBeneficiary: "/beneficiaries/delete",

    CreateBeneficiaryDocument: "/beneficiaries",
    UpdateBeneficiaryDocument: "/beneficiary_documents/update",

    CreateProposal: "/proposals/create",
    CreateProposalAutosave: "/proposals/create-autosave",
    UpdateProposal: "/proposals/update",
    DeleteProposal: "/proposals/delete",
    UpdateToggleSurvey: "/proposals/toggle-survey",

    CreateDistributionMemo: "/distribution-memos/create",
    CreateAutosaveDistributionMemo: "/distribution-memos/autosave",
    UpdateDistributionMemo: "/distribution-memos/update",
    DeleteDistributionMemo: "/distribution-memos/delete",

    ProsesFsaProposal: "/fsa-process",
    ProsesSurveyProposal: "/survey-process",
    ProcessFsaProposal: "/fsa-process",
    DetailFsaProposal: "/fsa-detail",
    UpdateFsaProposal: "/fsa-update",
    ApprovalFsaPropsal: "/fsa-approval",
    FinalUploadFsaProposal: "/fsa-final-upload",

    ProcessSurveyProposal: "/survey-process",
    DetailSurveyProposal: "/survey-detail",
    UpdateSurveyProposal: "/survey-update",
    ApprovalSurveyProposal: "/survey-approval",
    FinalUploadSurveyProposal: "/survey-final-upload",

    ProcessAssessmentProposal: "/assessment-process",
    DetailAssessmentProposal: "/assessment-detail",
    UpdateAssessmentProposal: "/assessment-update",
    ApprovalAssessmentProposal: "/assessment-approval",
    FeedbackAssessmentProposal: "/assessment-feedback",
    FinalUploadAssessmentProposal: "/assessment-final-upload",

    SelectOptionsSector: "/components/select-options/sectors",
    SelectOptionsLocation: "/components/select-options/locations",
    SelectOptionsBeneficiary: "/components/select-options/beneficiaries",
    SelectOptionsStakeholders: "/components/select-options/stakeholders",
    SelectOptionsFpkkProposals: "/components/select-options/fpkk-get-proposals",
    SelectOptionsStakeholderProposers:
        "/components/select-options/stakeholder-proposers",
    SelectOptionsPKSFromSubmission:
        "/components/select-options/pks-from-submission",
    SelectOptionsUsers: "/components/select-options/users",
    AutoFieldDetailProposalSPM: "/components/auto-field/detail-proposal-spm",
    AutoFieldDetailPKS: "/components/auto-field/detail-pks",
    AutoFieldRegionByLocation: "/components/auto-field/get-region-by-location",

    CreateFPKK: "/fpkks/create",
    CreateAutosaveFPKK: "/fpkks/autosave",
    UpdateFPKK: "/fpkks/update",
    DeleteFPKK: "/fpkks/delete",
    ApprovalFPKK: "/fpkks/approval",
    FinalUploadFPKK: "/upload-final",
    // TODO: please provide the endpoint path
    DocumentCompletionFPKK: "",
    CreateHeadcountFPKK: "/add-headcount",
    ApprovalHeadcountFPKK: "/headcount-approval",
    SelectOptionsProposals: "/components/select-options/proposals",
    GetProposalDetail: "/components/auto-field/detail-proposal-pks",

    AutoSaveSPM: "/spm/autosave",
    SPM: "/spm",
    CreateSPM: "/spm/create",
    UpdateSPM: "/spm/update",
    DeleteSPM: "/spm/delete",
    FinalSPM: "/spm/final",

    UpdatePKS: "/pks/update",
    UploadPKS: "/pks/upload",

    AutoSaveDraftPKS: "/draft-pks/autosave",
    CreateDraftPKS: "/draft-pks/create",
    UpdateDraftPKS: "/draft-pks/update",
    DeleteDraftPKS: "/draft-pks/delete",
    SelectOptionsProposalsBeneficiaryDocument:
        "/components/select-options/proposals-beneficiary-document",
    SelectOptionsProposalsFpkkApproved:
        "/components/select-options/proposals-fpkk-approved",

    CreateBAST: "/basts/create",
    CreateAutosaveBAST: "/basts/autosave",
    UpdateBAST: "/basts/update",
    DeleteBAST: "/basts/delete",

    LegalReviewSubmissionCreate: "/legal-review-submissions/create",
    LegalReviewSubmissionCreateAutosave: "/legal-review-submissions/autosave",
    LegalReviewSubmissionUpdate: "/legal-review-submissions/update",
    LegalReviewSubmissionDelete: "/legal-review-submissions/delete",
    LegalReviewSubmissionFinal: "/legal-review-submissions/final",
    LegalReviewSubmissionApproval: "/approval",
    LegalReviewSubmissionAddPicDh: "/add-pic-dh",

    LegalReviewCreate: "/legal-reviews/create",
    LegalReviewCreateAutosave: "/legal-reviews/autosave",
    LegalReviewUpdate: "/legal-reviews/update",
    LegalReviewFinal: "/legal-reviews/final",
    LegalReviewDelete: "/legal-reviews/delete",
    LegalReviewApproval: "/approval",

    CreateReminder: "/reminders/create",
    UpdateReminder: "/reminders/update",

    CreateNotification: "/notification-settings/create",
    SelectOptionsTosByModule: "/components/select-options/tos-by-module",
    SelectOptionsTosByReminder:
        "/components/select-options/tos-by-reminder-name",
    SelectOptionsTriggersByModule:
        "/components/select-options/triggers-by-module",
    UpdateNotification: "/notification-settings/update",

    ProgramMonitoring: "/program-monitorings",
    CreateProgramMonitoring: "/program-monitorings/create",
    UpdateProgramMonitoring: "/program-monitorings/update",
    SelectOptionProposalProgramMonitoring:
        "/components/select-options/proposals-spm-approved",
    AutoFieldDetailProposalProgramMonitoring:
        "/components/auto-field/detail-proposal-monitoring-program",
};
