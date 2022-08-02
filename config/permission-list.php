<?php

use App\Domain\IAM\Constants\PermissionConstant;

return [
    'superAdmin' => [
        PermissionConstant::FULL_ACCESS
    ],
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

];
