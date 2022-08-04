import { TDataPermission } from '@Modules/Permission';

export type TDataRolePermission = {
    id: number,
    name: string,
    permissions: string[],
};

export type TFormRolePermissions = {
    roleName: string,
    groupPermissions: string[],
}

export type TDataGroupRolePermission = {
    label: string,
    key: string
};

export type TDataRolePermissionTypeChecked = TDataGroupRolePermission & {
    isChecked: boolean,
}

export type TDataGroupRolePermissionsWithTitle = {
    label: string,
    key: string,
    permissions: TDataRolePermissionTypeChecked[]
};
