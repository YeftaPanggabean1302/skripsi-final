import { TDataPermission } from "../../Permission";
import { TDataRole } from "../../Role";

export type TDataRolePermission = {
    id: number;
    role: TDataRole,
    permission: TDataPermission,
};

export type TFormRolePermission = Omit<TDataRolePermission, 'id' | 'role' | 'permission'> & {
    roleId: number;
    permissionId: number;
}
