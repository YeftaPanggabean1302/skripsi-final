<?php

use App\Domain\IAM\Constants\PermissionConstant;

return [
    'usersManagement' => [
        PermissionConstant::BACKOFFICE_SHOW_USER,
        PermissionConstant::BACKOFFICE_DETAIL_USER,
        PermissionConstant::BACKOFFICE_CREATE_USER,
        PermissionConstant::BACKOFFICE_UPDATE_USER,
        PermissionConstant::BACKOFFICE_DELETE_USER,
    ],
    'rolePermissionsManagement' => [
        PermissionConstant::BACKOFFICE_SHOW_ROLE_PERMISSION,
        PermissionConstant::BACKOFFICE_DETAIL_ROLE_PERMISSION,
        PermissionConstant::BACKOFFICE_CREATE_ROLE_PERMISSION,
        PermissionConstant::BACKOFFICE_UPDATE_ROLE_PERMISSION,
        PermissionConstant::BACKOFFICE_DELETE_ROLE_PERMISSION,
    ],
    'masterDataLocations' => [
        PermissionConstant::BACKOFFICE_SHOW_LOCATION,
        PermissionConstant::BACKOFFICE_DETAIL_LOCATION,
        PermissionConstant::BACKOFFICE_CREATE_LOCATION,
        PermissionConstant::BACKOFFICE_UPDATE_LOCATION,
        PermissionConstant::BACKOFFICE_DELETE_LOCATION,
    ],
    'masterDataSectors' => [
        PermissionConstant::BACKOFFICE_SHOW_SECTOR,
        PermissionConstant::BACKOFFICE_DETAIL_SECTOR,
        PermissionConstant::BACKOFFICE_CREATE_SECTOR,
        PermissionConstant::BACKOFFICE_UPDATE_SECTOR,
        PermissionConstant::BACKOFFICE_DELETE_SECTOR,
    ],
    'masterDataTemplateForms' => [
        PermissionConstant::BACKOFFICE_SHOW_TEMPLATE_FORM,
        PermissionConstant::BACKOFFICE_DETAIL_TEMPLATE_FORM,
        PermissionConstant::BACKOFFICE_CREATE_TEMPLATE_FORM,
        PermissionConstant::BACKOFFICE_UPDATE_TEMPLATE_FORM,
        PermissionConstant::BACKOFFICE_DELETE_TEMPLATE_FORM,
    ],
    'masterDataSupportDocument' => [
        PermissionConstant::BACKOFFICE_SHOW_SUPPORT_DOCUMENT,
        PermissionConstant::BACKOFFICE_DETAIL_SUPPORT_DOCUMENT,
        PermissionConstant::BACKOFFICE_CREATE_SUPPORT_DOCUMENT,
        PermissionConstant::BACKOFFICE_UPDATE_SUPPORT_DOCUMENT,
        PermissionConstant::BACKOFFICE_DELETE_SUPPORT_DOCUMENT,
    ],
    'masterDataBeneficiaries' => [
        PermissionConstant::BACKOFFICE_SHOW_BENEFICIARY,
        PermissionConstant::BACKOFFICE_DETAIL_BENEFICIARY,
        PermissionConstant::BACKOFFICE_CREATE_BENEFICIARY,
        PermissionConstant::BACKOFFICE_UPDATE_BENEFICIARY,
        PermissionConstant::BACKOFFICE_DELETE_BENEFICIARY,
    ],
    'masterDataBeneficiaryDocuments' => [
        PermissionConstant::BACKOFFICE_SHOW_BENEFICIARY_DOCUMENT,
        PermissionConstant::BACKOFFICE_DETAIL_BENEFICIARY_DOCUMENT,
        PermissionConstant::BACKOFFICE_CREATE_BENEFICIARY_DOCUMENT,
        PermissionConstant::BACKOFFICE_UPDATE_BENEFICIARY_DOCUMENT,
        PermissionConstant::BACKOFFICE_DELETE_BENEFICIARY_DOCUMENT,
    ],
    'DataProposals' => [
        PermissionConstant::BACKOFFICE_SHOW_PROPOSAL,
        PermissionConstant::BACKOFFICE_DETAIL_PROPOSAL,
        PermissionConstant::BACKOFFICE_CREATE_PROPOSAL,
        PermissionConstant::BACKOFFICE_UPDATE_PROPOSAL,
        PermissionConstant::BACKOFFICE_DELETE_PROPOSAL,
        // FSA
        PermissionConstant::BACKOFFICE_FSA_PROCESS,
        PermissionConstant::BACKOFFICE_FSA_FINAL_UPLOAD,
        PermissionConstant::BACKOFFICE_FSA_UPDATE,
        PermissionConstant::BACKOFFICE_FSA_DETAIL,
        PermissionConstant::BACKOFFICE_FSA_APPROVAL,
        // SURVEY
        PermissionConstant::BACKOFFICE_SURVEY_PROCESS,
        PermissionConstant::BACKOFFICE_SURVEY_FINAL_UPLOAD,
        PermissionConstant::BACKOFFICE_SURVEY_UPDATE,
        PermissionConstant::BACKOFFICE_SURVEY_DETAIL,
        PermissionConstant::BACKOFFICE_SURVEY_APPROVAL,
        // ASSESSMENT
        PermissionConstant::BACKOFFICE_ASSESSMENT_PROCESS,
        PermissionConstant::BACKOFFICE_ASSESSMENT_FINAL_UPLOAD,
        PermissionConstant::BACKOFFICE_ASSESSMENT_UPDATE,
        PermissionConstant::BACKOFFICE_ASSESSMENT_DETAIL,
        PermissionConstant::BACKOFFICE_ASSESSMENT_APPROVAL,
        PermissionConstant::BACKOFFICE_ASSESSMENT_FEEDBACK,
    ],
    'DataDistributionMemos' => [
        PermissionConstant::BACKOFFICE_SHOW_DISTRIBUTION_MEMO,
        PermissionConstant::BACKOFFICE_DETAIL_DISTRIBUTION_MEMO,
        PermissionConstant::BACKOFFICE_CREATE_DISTRIBUTION_MEMO,
        PermissionConstant::BACKOFFICE_UPDATE_DISTRIBUTION_MEMO,
        PermissionConstant::BACKOFFICE_DELETE_DISTRIBUTION_MEMO,
        PermissionConstant::BACKOFFICE_APPROVAL_DISTRIBUTION_MEMO,
    ],
];
