export type TDataPermission = {
    id: number;
    name: string;
    key: string;
};

export type TDataPermissionGroup = {
    access: string[];
    main: string[];
    usersManagement: string[];
    rolesManagement: string[];
    permissionsManagement: string[];
    rolePermissionsmanagement: string[];
};

export type TFormPermission = Omit<TDataPermission, 'id'>
