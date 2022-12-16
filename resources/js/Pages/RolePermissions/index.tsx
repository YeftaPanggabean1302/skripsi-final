import React from "react";
import { Inertia } from "@inertiajs/inertia";
import { Main } from "@/Layouts/Main";
import { TDataRole } from "@/Modules/Role";
import { useDidUpdateEffect, useTableFilter } from "@/Utils/hooks";
import { IPaginateResponse } from "@/Modules/Common";
import { EndpointRoute, Route } from "@/Enums/Route";
import DataGrid from "@/Components/DataGrid/DataGrid";
import CardItemRole from "@/Modules/Role/Components/CardItemRole";
import type { PaginationProps } from "antd";
import { Modal } from "antd";
import { ExclamationCircleFilled } from "@ant-design/icons";
import MainContent from "@/Components/Container/MainContent";

type TPropsRole = {
    data: IPaginateResponse<TDataRole>;
    id: string;
    isUpdate: boolean;
};

const IndexPage = (propsRole: TPropsRole): JSX.Element => {
    const { data } = propsRole;
    const { setQueryParams, filters } = useTableFilter<TDataRole>();

    const handlePageChange: PaginationProps["onChange"] = (page, pageSize) => {
        setQueryParams({
            page: page,
            per_page: pageSize,
        });
    };
    const handleSearch = (text: string) => {
        return setQueryParams({ search: text, page: "1" });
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
        <Main title="Peran & Akses">
            <MainContent
                breadcrumbs={[
                    { label: "Data Pengguna", href: null },
                    {
                        label: "Daftar Peran & Akses",
                        href: Route.RolePermission,
                    },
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
            </MainContent>
        </Main>
    );
};

export default IndexPage;
