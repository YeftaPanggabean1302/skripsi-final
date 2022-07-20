import React, { useState } from "react";
import { TableColumnsType, Menu } from "antd";
import { Inertia } from "@inertiajs/inertia";
import { Main } from "../../Layouts/Main";
import { TDataRole } from "../../Modules/Role";
import { useDidUpdateEffect } from "../../Utils/hooks";
import { IPaginateResponse } from "../../Modules/Common";
import {
    FilterValue,
    SorterResult,
    TablePaginationConfig,
} from "antd/lib/table/interface";
import { EndpointRoute, Route } from "../../Enums/Route";
import DataTable from "../../Components/DataTable/DataTable";
import BulkAction from "../../Components/DataTable/BulkAction";
import ActionButton from "../../Components/DataTable/ActionButton";

const columns: TableColumnsType<TDataRole> = [
    {
        title: "Name",
        dataIndex: "name",
        key: "name",
        sorter: true,
    },
    {
        title: "Key",
        dataIndex: "key",
        key: "key",
        sorter: true,
    },
    {
        title: "Action",
        key: "action",
        render: (_, record) => {
            const onDelete = () => {
                Inertia.post(`${EndpointRoute.DeleteRole}/${record.id}`);
            };
            return (
                <ActionButton
                    detailLink={`${Route.Role}/${record.id}`}
                    updateLink={`${Route.UpdateRole}/${record.id}`}
                    onDelete={onDelete}
                />
            );
        },
    },
];

type TPropsRole = {
    data: IPaginateResponse<TDataRole>;
    id: string;
    isUpdate: boolean;
};

const IndexPage = (propsRole: TPropsRole): JSX.Element => {
    const { data } = propsRole;
    const queryParams = new URLSearchParams(window.location.search);

    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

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

    useDidUpdateEffect(() => {
        Inertia.visit(window.location.pathname, {
            data: filters,
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    }, [filters]);

    const handleTableChange = (
        pagination: TablePaginationConfig,
        filterTable: Record<string, FilterValue>,
        sorter: SorterResult<TDataRole>
    ) => {
        const sort = sorter.field?.toString();
        let order = "";
        if (sorter.order) {
            order = filters.order == "asc" ? "desc" : "asc";
        }
        setFilters({
            search: queryParams.get("search"),
            sort,
            order,
            page: pagination.current.toString() || "1",
            per_page: pagination.pageSize.toString() || "10",
        });
    };

    const handleBulkDelete = () => {
        // TODO handle bulk Delete
        // ID of selected row can be obtained from selectedRowKeys
        console.log(selectedRowKeys);
    };

    const bulkActionMenu = (
        <Menu
            items={[
                {
                    label: <span onClick={handleBulkDelete}>Delete</span>,
                    key: "0",
                },
            ]}
        />
    );

    return (
        <Main
            title="Roles"
            breadcrumbs={[
                { label: "Home", href: Route.Dashboard },
                { label: "Roles", href: Route.Role },
            ]}
        >
            <DataTable
                columns={columns}
                data={data}
                selectedRowKeys={selectedRowKeys}
                onSelectedRowKeysChange={setSelectedRowKeys}
                filters={{
                    handleSearch,
                }}
                actions={{
                    bulkComponent: (
                        <BulkAction bulkActionMenu={bulkActionMenu} />
                    ),
                    isFilterActive: false,
                    hideFilter: true,
                    createDataLink: Route.CreateRole,
                }}
                handleTableChange={handleTableChange}
            />
        </Main>
    );
};

export default IndexPage;
