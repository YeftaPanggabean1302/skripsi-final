import React, { useState } from "react";
import { Menu } from "antd";
import { Inertia } from "@inertiajs/inertia";
import { Main } from "../../Layouts/Main";
import { TDataRole } from "../../Modules/Role";
import { useDidUpdateEffect } from "../../Utils/hooks";
import { IPaginateResponse } from "../../Modules/Common";
import { Route } from "../../Enums/Route";
import DataGrid from "../../Components/DataGrid/DataGrid";
import CardItemRole from "../../Modules/Role/Components/CardItemRole";
import { TDataPermission } from "@Modules/Permission";

type TPropsRole = {
    data: IPaginateResponse<TDataRole>;
    id: string;
    isUpdate: boolean;
};

const IndexPage = (propsRole: TPropsRole): JSX.Element => {
    const { data } = propsRole;
    const queryParams = new URLSearchParams(window.location.search);

    const [filters, setFilters] = useState({
        search: queryParams.get("search"),
        sort: queryParams.get("sort"),
        order: queryParams.get("order") || "asc",
        page: queryParams.get("page") || "1",
        per_page: queryParams.get("per_page") || "10",
    });

    const handleSearch = (text: string) => {
        return setFilters({ ...filters, search: text, page: "1" });
    };

    const sortingRoleHandler = (idRole: string) => {
        return setFilters((prev) => ({...prev, sort: data.items.find((role) => role.id === parseInt(idRole)).key }));
    }

    useDidUpdateEffect(() => {
        Inertia.visit(window.location.pathname, {
            data: filters,
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    }, [filters]);

    const deleteRoleHandler = (data: TDataRole) => {
        // TODO
    }

    const editRoleHandler = (data: TDataRole) => {
        // TODO
    }

    const otherPermissionHandler = (data: TDataPermission) => {
        // TODO ketika klik lainnya di list permission didalam card role
    }

    const menu = (
        <Menu
            onSelect={(info) => sortingRoleHandler(info.key)}
            selectable
            items={[...data.items].map((role) => ({
                key: role.id,
                label: role.name,
            }))}
        />
      );

    return (
        <Main
            title="Peran & Akses"
            breadcrumbs={[
                { label: "Dashboard", href: Route.Dashboard },
                { label: "Peran & Akses", href: Route.RolePermission },
            ]}
        >
            <DataGrid
                data={data}
                filters={{
                    handleSearch,
                }}
                actions={{
                    isFilterActive: false,
                    hideFilter: false,
                    createDataLink: Route.CreateRolePermission,
                    menu,
                    createDataText: 'Tambah Peran & Akses'
                }}
                renderItem={(item: TDataRole) => (
                    <CardItemRole
                        deleteHandler={deleteRoleHandler}
                        editHandler={editRoleHandler}
                        otherHandler={otherPermissionHandler}
                        key={item.id}
                        data={item} />
                )}
            />
        </Main>
    );
};

export default IndexPage;
