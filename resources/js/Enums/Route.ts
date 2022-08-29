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

    TemplateForm: "/template-forms",
    CreateTemplateForm: "/template-forms/create",
    UpdateTemplateForm: "/template-forms/update",

    Sectors: "/sectors",
    CreateSector: "/sectors/create",
    UpdateSector: "/sectors/update",

    AttachmentShow: "/attachment/show",

    SupportDocument: "/support-documents",
    CreateSupportDocument: "/support-documents/create",
    UpdateSupportDocument: "/support-documents/update",

    Beneficiary: "/beneficiaries",
    CreateBeneficiary: "/beneficiaries/create",
    UpdateBeneficiary: "/beneficiaries/update",

    CreateBeneficiaryDocument: "/beneficiaries/documents/create",
    UpdateBeneficiaryDocument: "/beneficiaries/documents/update",
    DeleteBeneficiaryDocument: "/beneficiaries/documents/delete",

    Proposals: "/proposals",
    CreateProposal: "/proposals/create",
    UpdateProposal: "/proposals/update",

    DistributionMemo: "/distribution-memos",
    CreateDistributionMemo: "/distribution-memos/create",
    UpdateDistributionMemo: "/distribution-memos/update",
    DeleteDistributionMemo: "/distribution-memos/delete",

    ProsesFsaProposal: "/fsa-process",
    ProsesSurveyProposal: "/survey-process",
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

    CreateTemplateForm: "/template-forms/create",
    UpdateTemplateForm: "/template-forms/update",
    DeleteTemplateForm: "/template-forms/delete",

    CreateSector: "/sectors/create",
    UpdateSector: "/sectors/update",
    DeleteSector: "/sectors/delete",

    UploadFile: "/commons/attachment/store",
    DeleteFile: "/commons/attachment/delete",

    CreateSupportDocument: "/support-documents/create",
    UpdateSupportDocument: "/support-documents/update",
    DeleteSupportDocument: "/support-documents/delete",

    CreateBeneficiary: "/beneficiaries/create",
    UpdateBeneficiary: "/beneficiaries/update",
    DeleteBeneficiary: "/beneficiaries/delete",

    CreateBeneficiaryDocument: "/beneficiaries/documents/create",
    UpdateBeneficiaryDocument: "/beneficiaries/documents/update",
    DeleteBeneficiaryDocument: "/beneficiaries/documents/delete",

    CreateProposal: "/proposals/create",
    UpdateProposal: "/proposals/update",
    DeleteProposal: "/proposals/delete",

    CreateDistributionMemo: "/distribution-memos/create",
    UpdateDistributionMemo: "/distribution-memos/update",
    DeleteDistributionMemo: "/distribution-memos/delete",


    ProsesFsaProposal: "/fsa-process",
    ProsesSurveyProposal: "/survey-process",

    SelectOptionsSector: "/components/select-options/sectors",
    SelectOptionsLocation: "/components/select-options/locations",
};
