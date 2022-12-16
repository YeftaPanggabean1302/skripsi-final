import { ModulePermission, PermissionType, PermissionTypeChecked } from '../Entity/Role';

export const permissionsType: PermissionTypeChecked[] = [
    { id: 1, key: "read", name: "Read" },
    { id: 2, key: "add", name: "Add" },
    { id: 3, key: "edit", name: "Edit" },
    { id: 4, key: "delete", name: "Delete" },
    { id: 5, key: "active-nonactive", name: "Active/Non Active" },
    { id: 6, key: "sync", name: "Sync" },
    { id: 7, key: "update-to-sherma", name: "Update To Sherma" },
].map((el) => ({...el, isChecked: false}));

export const modulePermissions: ModulePermission[] = [
    {
        id: 1,
        key: "dahsboard",
        module: "Dashboard",
        permissions: permissionsType.filter((type) => ["read"].includes(type.key)),
    },
    {
        id: 2,
        key: "sektor",
        module: "Sektor",
        permissions: permissionsType.filter((type) => ["read","add","edit","delete","active-nonactive"].includes(type.key)),
    },
    {
        id: 3,
        key: "template-form",
        module: "Template Form",
        permissions: permissionsType.filter((type) => ["read","add","edit","delete","active-nonactive"].includes(type.key)),
    },
    {
        id: 4,
        key: "dokumen-pendukung",
        module: "Dokumen Pendukung",
        permissions: permissionsType.filter((type) => ["read","add","edit","delete","active-nonactive"].includes(type.key)),
    },
    {
        id: 5,
        key: "reminder",
        module: "Reminder",
        permissions: permissionsType.filter((type) => ["read","edit"].includes(type.key)),
    },
    {
        id: 6,
        key: "template-notifikasi",
        module: "Template Notifikasi",
        permissions: permissionsType.filter((type) => ["read","edit"].includes(type.key)),
    },
    {
        id: 7,
        key: "wilayah",
        module: "Wilayah",
        permissions: permissionsType.filter((type) => ["read","add","edit","delete","active-nonactive"].includes(type.key)),
    },
    {
        id: 8,
        key: "shareholder",
        module: "Shareholder",
        permissions: permissionsType.filter((type) => ["read","add","edit","delete","sync","update-to-sherma"].includes(type.key)),
    },
]