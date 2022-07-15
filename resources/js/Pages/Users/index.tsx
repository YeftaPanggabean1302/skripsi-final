import React, { useRef, useState } from "react";
import { Button, Typography, TableColumnsType, Space } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { Inertia } from "@inertiajs/inertia";
import { Main } from "../../Layouts/Main";
import { TDataUser } from "../../Modules/User";
import { useDidUpdateEffect } from "../../Utils/hooks";
import { SuccessType, IPaginateResponse } from "../../Modules/Common";
import {
    FilterValue,
    SorterResult,
    TablePaginationConfig,
} from "antd/lib/table/interface";
import { EndpointRoute, Route } from "../../Enums/Route";
import { Link, usePage } from "@inertiajs/inertia-react";
import { confirmDelete, notifySuccess } from "../../Utils/utils";
import DataTable from "../../Components/DataTable/DataTable";

const { Title } = Typography;

const columns: TableColumnsType<TDataUser> = [
    {
        title: "Name",
        dataIndex: "name",
        key: "name",
        sorter: true,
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
        render: (_, record) => (
            <Space>
                {true && (
                    <Button type="ghost" size="small">
                        <Link href={`${Route.User}/${record.id}`}>Detail</Link>
                    </Button>
                )}
                {true && (
                    <Button type="ghost" size="small">
                        <Link href={`${Route.UpdateUser}/${record.id}`}>
                            Update
                        </Link>
                    </Button>
                )}
                {true && (
                    <Button
                        onClick={() => {
                            if (confirmDelete()) {
                                Inertia.post(
                                    `${EndpointRoute.DeleteUser}/${record.id}`
                                );
                            }
                        }}
                        type="ghost"
                        size="small"
                    >
                        Delete
                    </Button>
                )}
            </Space>
        ),
    },
];

type TPropsUser = {
    data: IPaginateResponse<TDataUser>;
    id: string;
    isUpdate: boolean;
};

const IndexPage = (propsUser: TPropsUser): JSX.Element => {
    const { success } = usePage().props;

    if (success) {
        const message = (success as SuccessType)?.message;
        notifySuccess(message);
    }

    const { data } = propsUser;

    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

    const queryParams = new URLSearchParams(window.location.search);

    const [filters, setFilters] = useState({
        search: queryParams.get("search"),
        sort: queryParams.get("sort"),
        order: queryParams.get("order") || "asc",
        page: queryParams.get("page") || "1",
        per_page: queryParams.get("per_page") || "10",
    });

    const handleSearch = (text: string) => {
        return setFilters({ ...filters, search: text });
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

    return (
        <Main
            title="Users"
            breadcrumbs={[{ label: "Users", href: `${Route.User}` }]}
        >
            <Title level={2} className="brand-heading-style-1">
                Users List
            </Title>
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
                        <Button type="primary" onClick={handleBulkDelete}>
                            Hapus
                        </Button>
                    ),
                    createDataLink: Route.CreateUser,
                }}
                handleTableChange={handleTableChange}
            />
        </Main>
    );
};

export default IndexPage;
