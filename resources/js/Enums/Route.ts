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
    UpdateProposal: "/proposals/update",

    LegalReview: "/legal-reviews",
    LegalReviewDecision: "/decision",

    LegalReviewSubmission: "/legal-review-submissions",
    LegalReviewSubmissionCreate: "/legal-review-submissions/create",
    LegalReviewSubmissionUpdate: "/legal-review-submissions/update",
    LegalReviewSubmissionRevision: "/legal-review-submissions/revision",
    LegalReviewSubmissionFinal: "/legal-review-submissions/final",
    LegalReviewSubmissionApproval: "/approval",
    SubmissionLegalReview: "/submission-legal-reviews",
    CreateSubmissionLegalReview: "/submission-legal-reviews/create",
    DecisionSubmissionLegalReview: "/submission-legal-reviews/decision",
    UpdateSubmissionLegalReview: "/submission-legal-reviews/update",
    FinalSubmissionLegalReview: "/submission-legal-reviews/final",

    BAST: "/basts",
    CreateBAST: "/basts/create",
    DecisionBAST: "/basts/decision",
    UpdateBAST: "/basts/update",
    FinalBast: "/basts/final",

    DistributionMemo: "/distribution-memos",
    CreateDistributionMemo: "/distribution-memos/create",
    UpdateDistributionMemo: "/distribution-memos/update",
    DeleteDistributionMemo: "/distribution-memos/delete",

    ProsesFsaProposal: "/fsa-process",
    ProsesSurveyProposal: "/survey-process",

    FPKK: "/fpkks",
    CreateFPKK: "/fpkks/create",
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

    SPM: "/spms",
    CreateSPM: "/spms/create",
    DecisionSPM: "/spms/decision",
    UpdateSPM: "/spms/update",

    PKS: "/pks",
    CreatePKS: "/pks/create",
    UpdatePKS: "/pks/update",
    DeletePKS: "/pks/delete",
    UploadPKS: "/pks/upload",

    DraftPKS: "/draft-pks",
    CreateDraftPKS: "/draft-pks/create",
    UpdateDraftPKS: "/draft-pks/update",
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
    UpdateProposal: "/proposals/update",
    DeleteProposal: "/proposals/delete",

    CreateDistributionMemo: "/distribution-memos/create",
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
    SelectOptionsStakeholderDepartments:
        "/components/select-options/stakeholder-departments",
    SelectOptionsStakeholderProposers:
        "/components/select-options/stakeholder-proposers",

    CreateFPKK: "/fpkks/create",
    UpdateFPKK: "/fpkks/update",
    DeleteFPKK: "/fpkks/delete",
    ApprovalFPKK: "/fpkks/approval",
    FinalUploadFPKK: "/upload-final",
    CreateHeadcountFPKK: "/add-headcount",
    ApprovalHeadcountFPKK: "/headcount-approval",
    SelectOptionsProposals: "/components/select-options/proposals",
    GetProposalDetail: "/components/auto-field/detail-proposal-pks",

    CreateSPM: "/spms/create",
    UpdateSPM: "/spms/update",
    DeleteSPM: "/smps/delete",
    FinalSPM: "/spms/final",

    CreatePKS: "/pks/create",
    UpdatePKS: "/pks/update",
    DeletePKS: "/pks/delete",

    CreateDraftPKS: "/draft-pks/create",
    UpdateDraftPKS: "/draft-pks/update",
    SelectOptionsProposalsBeneficiaryDocument:
        "/components/select-options/proposals-beneficiary-document",

    CreateBAST: "/basts/create",
    UpdateBAST: "/basts/update",
    DeleteBAST: "/basts/delete",

    LegalReviewSubmissionCreate: "/legal-review-submissions/create",
    LegalReviewSubmissionUpdate: "/legal-review-submissions/update",
    LegalReviewSubmissionFinal: "/legal-review-submissions/final",
    LegalReviewSubmissionApproval: "/approval",
    LegalReviewSubmissionAddPicDh: "/add-pic-dh",
    CreateSubmissionLegalReview: "/submission-legal-reviews/create",
    UpdateSubmissionLegalReview: "/submission-legal-reviews/update",
    DeleteSubmissionLegalReview: "/submission-legal-reviews/delete",
    FinalSubmissionLegalReview: "/submission-legal-reviews/final",
};
