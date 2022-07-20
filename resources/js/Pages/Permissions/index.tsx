import React, { useState } from "react";
import { Typography, Row, TableColumnsType, Col, Select, Menu } from "antd";
import { Inertia } from "@inertiajs/inertia";
import { Main } from "../../Layouts/Main";
import { TDataPermission } from "../../Modules/Permission";
import { useDidUpdateEffect } from "../../Utils/hooks";
import { IPaginateResponse } from "../../Modules/Common";
import {
    FilterValue,
    SorterResult,
    TablePaginationConfig,
} from "antd/lib/table/interface";
import { Route } from "../../Enums/Route";
import DataTable from "../../Components/DataTable/DataTable";
import BulkAction from "../../Components/DataTable/BulkAction";
import ActionButton from "../../Components/DataTable/ActionButton";
import { checkFilterActive } from "../../Utils/utils";

const columns: TableColumnsType<TDataPermission> = [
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
            return (
                <ActionButton
                    showDelete={false}
                    detailLink={`${Route.Permission}/${record.id}`}
                    updateLink={`${Route.UpdatePermission}/${record.id}`}
                />
            );
        },
    },
];

type TPropsPermission = {
    data: IPaginateResponse<TDataPermission>;
    id: string;
    isUpdate: boolean;
};

const IndexPage = (propsPermission: TPropsPermission): JSX.Element => {
    const { data } = propsPermission;
    const queryParams = new URLSearchParams(window.location.search);

    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

    const [filters, setFilters] = useState({
        search: queryParams.get("search"),
        sort: queryParams.get("sort"),
        order: queryParams.get("order") || "asc",
        role_id: queryParams.get("role_id"),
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
        sorter: SorterResult<TDataPermission>
    ) => {
        const sort = sorter.field?.toString();
        let order = "";
        if (sorter.order) {
            order = filters.order == "asc" ? "desc" : "asc";
        }
        setFilters({
            search: queryParams.get("search"),
            role_id: queryParams.get("role_id"),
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

    const filterContent = (
        <Row>
            <Col>
                <Typography.Paragraph strong>Role:</Typography.Paragraph>
                {/* TODO add onChange or handle filter when BE is ready */}
                <Select style={{ width: "210px" }}>
                    <Select.Option value="admin">Admin</Select.Option>
                    <Select.Option value="User">User</Select.Option>
                </Select>
            </Col>
        </Row>
    );

    const isFilterActive = checkFilterActive(filters);

    return (
        <Main
            title="Permissions"
            breadcrumbs={[
                { label: "Home", href: Route.Dashboard },
                { label: "Permissions", href: Route.Permission },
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
                    isFilterActive,
                    content: filterContent,
                }}
                handleTableChange={handleTableChange}
            />
        </Main>
    );
};

export default IndexPage;
