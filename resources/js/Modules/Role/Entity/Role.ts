import { TDataPermission } from "../../Permission";

export type TDataRole = {
    id: number;
    key: string;
    name: string;
    permissions: TDataPermission[]
};

export type TFormRole = {
    name: string,
    modulePermissions: ModulePermission[]
}

export type TFormRolePermission = Omit<TDataRole, 'id' | 'key' | 'permissions'> & {
    roleId: number,
    permissionKeys: string[]
}

export type PermissionType = {
    id: number,
    key: string,
    name: string,
}

export type PermissionTypeChecked = PermissionType & {
    isChecked: boolean,
}

export type ModulePermission = {
    id: number,
    key: string,
    module: string,
    permissions: PermissionTypeChecked[]
}
