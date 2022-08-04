import { TDataPermission } from "../../Permission";
import { TDataRole } from "../../Role";

export type TDataRolePermission = {
    id: number;
    role: TDataRole,
    permission: TDataPermission,
};

export type TFormRolePermissions = {
    roleName: string;
    groupPermissions: TDataGroupRolePermissionsWithTitle[];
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
