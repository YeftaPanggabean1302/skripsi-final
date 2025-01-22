import { TUserInfo } from "@/Modules/User";
import { usePage } from "@inertiajs/inertia-react";

// Pass the permission string, check on "../Enums/PermissionPUMK"
export const PermissionCheck = (permission: string[], allExist = true) => {

    const userInfo = (usePage().props.user as TUserInfo)?.info || null;

    const permissionKeys: string[] =
        userInfo.role.permissions.map((perm) => {
            return perm.key;
        }) || [];

    return allExist ? permission.every(string => permissionKeys.includes(string)) : permission.some(string => permissionKeys.includes(string));

};
