import { TDataPermission } from "../../Permission";

export type TDataRole = {
    id: number;
    key: string;
    name: string;
    permissions: TDataPermission[]
};

export type TFormRole = Omit<TDataRole, 'id' | 'permissions'>

export type TFormRolePermission = Omit<TDataRole, 'id' | 'key' | 'permissions'> & {
    roleId: number,
    permissionKeys: string[]
}
