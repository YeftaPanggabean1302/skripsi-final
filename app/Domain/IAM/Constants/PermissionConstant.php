<?php

namespace App\Domain\IAM\Constants;

class PermissionConstant
{
    const FULL_ACCESS = 'full-access';

    /** User Managements */
    const BACKOFFICE_SHOW_USER = 'backoffice-show-user';
    const BACKOFFICE_DETAIL_USER = 'backoffice-detail-user';
    const BACKOFFICE_UPDATE_USER = 'backoffice-update-user';
    const BACKOFFICE_CREATE_USER = 'backoffice-create-user';
    const BACKOFFICE_DELETE_USER = 'backoffice-delete-user';

    /** Roles & Permissions */
    const BACKOFFICE_SHOW_ROLE_PERMISSION = 'backoffice-show-role-permission';
    const BACKOFFICE_DETAIL_ROLE_PERMISSION = 'backoffice-detail-role-permission';
    const BACKOFFICE_UPDATE_ROLE_PERMISSION = 'backoffice-update-role-permission';
    const BACKOFFICE_CREATE_ROLE_PERMISSION = 'backoffice-create-role-permission';
    const BACKOFFICE_DELETE_ROLE_PERMISSION = 'backoffice-delete-role-permission';

    /** Master Data Locations */
    const BACKOFFICE_SHOW_LOCATION = 'backoffice-show-location';
    const BACKOFFICE_DETAIL_LOCATION = 'backoffice-detail-location';
    const BACKOFFICE_CREATE_LOCATION = 'backoffice-create-location';
    const BACKOFFICE_UPDATE_LOCATION = 'backoffice-update-location';
    const BACKOFFICE_DELETE_LOCATION = 'backoffice-delete-location';
}
