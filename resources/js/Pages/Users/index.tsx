import React, { useState } from "react";
import { TableColumnsType, Menu, Col, Row, Select, Typography } from "antd";
import { Inertia } from "@inertiajs/inertia";
import { Main } from "../../Layouts/Main";
import { TDataUser } from "../../Modules/User";
import { useDidUpdateEffect } from "../../Utils/hooks";
import { IPaginateResponse, TSelectOption } from "../../Modules/Common";
import {
    FilterValue,
    SorterResult,
    TablePaginationConfig,
} from "antd/lib/table/interface";
import { EndpointRoute, Route } from "../../Enums/Route";
import { Link } from "@inertiajs/inertia-react";
import DataTable from "../../Components/DataTable/DataTable";
import ActionButton from "../../Components/DataTable/ActionButton";
import BulkAction from "../../Components/DataTable/BulkAction";
import { checkFilterActive } from "../../Utils/utils";
import { TDataRole } from "resources/js/Modules/Role";
import CreateModal from "./CreateModal";

const columns: TableColumnsType<TDataUser> = [
    {
        title: "Name",
        key: "name",
        sorter: true,
        render: (_, record) => (
            <Link href={`${Route.User}/${record.id}`}>{record.name}</Link>
        ),
    },
    {
        title: "Email",
        dataIndex: "email",
        key: "email",
        sorter: true,
    },
    {
        title: "Action",
        key: "action",
        render: (_, record) => {
            const onDelete = () => {
                Inertia.post(`${EndpointRoute.DeleteUser}/${record.id}`);
            };
            return (
                <ActionButton
                    detailLink={`${Route.User}/${record.id}`}
                    updateLink={`${Route.UpdateUser}/${record.id}`}
                    onDelete={onDelete}
                />
            );
        },
    },
];

type TPropsUser = {
    data: IPaginateResponse<TDataUser>;
    roles: TDataRole[];
    role_options: TSelectOption[];
    id: string;
    isUpdate: boolean;
};

const IndexPage = (propsUser: TPropsUser): JSX.Element => {
    const { data, roles, role_options } = propsUser;

    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

    const queryParams = new URLSearchParams(window.location.search);

    const [filters, setFilters] = useState({
        search: queryParams.get("search"),
        role_id: queryParams.get("role_id"),
        sort: queryParams.get("sort"),
        order: queryParams.get("order") || "asc",
        page: queryParams.get("page") || "1",
        per_page: queryParams.get("per_page") || "10",
    });

    const isFilterActive = checkFilterActive(filters);

    const handleSearch = (text: string) => {
        return setFilters({ ...filters, page: "1", search: text });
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
        sorter: SorterResult<TDataUser>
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

    const handleFilterByRole = (id: string) => {
        return setFilters({ ...filters, page: "1", role_id: id });
    };

    const filterContent = (
        <Row>
            <Col>
                <Typography.Paragraph strong>Role:</Typography.Paragraph>
                <Select
                    style={{ width: "210px" }}
                    onChange={handleFilterByRole}
                    allowClear={true}
                    options={role_options}
                ></Select>
            </Col>
        </Row>
    );

    return (
        <Main
            title="Users List"
            breadcrumbs={[
                { label: "Home", href: Route.Dashboard },
                { label: "Users", href: Route.User },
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
                    content: filterContent,
                    isFilterActive,
                    // createDataLink: Route.CreateUser,
                    isModalCreate: true,
                    modalCreateComponent: (<CreateModal roles={roles} />)
                }}
                handleTableChange={handleTableChange}
            />
        </Main>
    );
};

export default IndexPage;
