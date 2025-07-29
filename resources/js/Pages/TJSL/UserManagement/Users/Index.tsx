import React from "react";
import TableTJSL from "@/Components/TJSL/Components/Table/TableTJSL";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import { TableUsersColumns } from "@/Modules/TJSL/Data/Table";
import { PermissionTJSL } from "@/Enums/PermissionTJSL";
import { PermissionCheck } from "@/Utils/PermissionCheck";
import { usePage } from "@inertiajs/inertia-react";

const Index = () => {
    const roles =
        (usePage().props as any).roles ??
        ([] as Array<{ id: number; name: string }>);

    const customFilterOptions = [
        { label: "Semua Role", value: "" },
        ...roles.map((role) => ({
            label: role.name,
            value: String(role.id),
        })),
    ];

    return (
        <MainTJSL
            header="Pengguna"
            title="Daftar Pengguna"
            secondTitle=""
            hasSecondTitle={false}
        >
            <TableTJSL
                linkAdd={`${RouteTJSL.CreateUser}`}
                linkDetail={`${RouteTJSL.DetailUser}`}
                columns={TableUsersColumns}
                apiEndpoint={`${EndPointRouteTJSL.UserMasterList}`}
                showStatusFilter={false}
                showYearFilter={false}
                yearFormatColumn={[""]}
                dateFormatColumn={[""]}
                showButtonAdd={PermissionCheck([
                    PermissionTJSL.daftarUser.toString(),
                ])}
                showCustomFilter={true}
                customFilterOptions={customFilterOptions}
                customFilterPlaceholder="Peran"
            />
        </MainTJSL>
    );
};

export default Index;
