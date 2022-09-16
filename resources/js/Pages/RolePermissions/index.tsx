import React, { useState } from "react";
import { Inertia } from "@inertiajs/inertia";
import { Main } from "@/Layouts/Main";
import { TDataRole } from "@/Modules/Role";
import { useDidUpdateEffect } from "@/Utils/hooks";
import { IPaginateResponse } from "@/Modules/Common";
import { EndpointRoute, Route } from "@/Enums/Route";
import DataGrid from "@/Components/DataGrid/DataGrid";
import CardItemRole from "@/Modules/Role/Components/CardItemRole";
import type { PaginationProps } from 'antd';
import { Modal } from "antd";
import { ExclamationCircleFilled } from "@ant-design/icons";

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

    const handlePageChange: PaginationProps["onChange"] = (
        page,
        pageSize,
    ) => {
        setFilters({
            ...filters,
            page: page.toString() || "1",
            per_page: pageSize.toString() || queryParams.get("per_page") || "10",
        });
    };

    const handleSearch = (text: string) => {
        return setFilters({ ...filters, search: text, page: "1" });
    };

    useDidUpdateEffect(() => {
        Inertia.visit(window.location.pathname, {
            data: filters,
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    }, [filters]);

    const detailHandler = (data: TDataRole) => {
        Inertia.get(`${Route.RolePermission}/${data.id}`);
    };

    const deleteRoleHandler = (data: TDataRole) => {
        Modal.confirm({
            title: "Anda yakin akan menghapus data ini?",
            icon: <ExclamationCircleFilled />,
            okText: "Yes",
            okType: "primary",
            cancelText: "No",
            centered: true,
            onOk() {
                Inertia.delete(
                    `${EndpointRoute.DeleteRolePermission}/${data.id}`,
                );
            },
        });
    };

    const editRoleHandler = (data: TDataRole) => {
        Inertia.get(`${Route.UpdateRolePermission}/${data.id}`);
    };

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
                handlePageChange={handlePageChange}
                actions={{
                    hideFilter: true,
                    createDataLink: Route.CreateRolePermission,
                    createDataText: "Tambah Peran & Akses",
                }}
                renderItem={(item: TDataRole) => (
                    <CardItemRole
                        detailHandler={detailHandler}
                        deleteHandler={deleteRoleHandler}
                        editHandler={editRoleHandler}
                        key={item.id}
                        data={item}
                    />
                )}
            />
        </Main>
    );
};

export default IndexPage;
