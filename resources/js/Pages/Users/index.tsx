import React, { useState } from "react";
import { TableColumnsType, Typography, Space } from "antd";
import { Inertia } from "@inertiajs/inertia";
import { Main } from "@/Layouts/Main";
import { TDataUser } from "@/Modules/User";
import { useDidUpdateEffect } from "@/Utils/hooks";
import { IPaginateResponse, TSelectOption } from "@/Modules/Common";
import {
    FilterValue,
    SorterResult,
    TablePaginationConfig,
} from "antd/lib/table/interface";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Link } from "@inertiajs/inertia-react";
import DataTable from "../../Components/DataTable/DataTable";

type TDataUserTable = TDataUser & {
    role_id: number;
    is_active: boolean;
};

type TPropsUser = {
    data: IPaginateResponse<TDataUserTable>;
    role_options: TSelectOption[];
    id: string;
    isUpdate: boolean;
};

const IndexPage = (propsUser: TPropsUser): JSX.Element => {
    const { data, role_options } = propsUser;
    const [loading, setLoading] = useState(false);

    const queryParams = new URLSearchParams(window.location.search);

    const [filters, setFilters] = useState({
        search: queryParams.get("search"),
        role_id: queryParams.get("role_id"),
        sort: queryParams.get("sort"),
        order: queryParams.get("order") || "asc",
        page: queryParams.get("page") || "1",
        per_page: queryParams.get("per_page") || "10",
    });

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
        sorter: SorterResult<TDataUser>,
    ) => {
        const sort = sorter.field?.toString();
        let order = "";
        if (sorter.order) {
            order = filters.order == "asc" ? "desc" : "asc";
        }
        setFilters({
            ...filters,
            search: queryParams.get("search"),
            sort: sort || null,
            order,
            page: pagination.current.toString() || "1",
            per_page: pagination.pageSize.toString() || "10",
        });
    };

    const handleFilterByRole = (id: string) => {
        return setFilters({ ...filters, page: "1", role_id: id });
    };

    const syncDataHandler = () => {
        setLoading(true);
        return Inertia.post(
            EndpointRoute.SyncUsers,
            {},
            {
                onError: (err) => console.log(err),
                onFinish: () => setLoading(false),
            },
        );
    };

    const columns: TableColumnsType<TDataUserTable> = React.useMemo(
        () => [
            {
                title: "Nama",
                key: "name",
                sorter: true,
                render: (_, record) => (
                    <Space direction="vertical" size={0}>
                        <Link href={`${Route.User}/${record.id}`}>
                            {record.name}
                        </Link>
                        <Typography.Text style={{ color: "gray" }}>
                            {record.username}
                        </Typography.Text>
                    </Space>
                ),
            },
            {
                title: "Divisi",
                dataIndex: "division",
                key: "division",
                sorter: true,
            },
            {
                title: "Email",
                dataIndex: "email",
                key: "email",
                sorter: true,
            },
            {
                title: "Peran",
                dataIndex: "role_id",
                key: "role_id",
                sorter: true,
                render: (_, record) => (
                    <Typography.Text style={{ color: "gray" }}>
                        {
                            role_options.find(
                                (role) =>
                                    role.value ===
                                    parseInt(record.role_id.toString()),
                            )?.label
                        }
                    </Typography.Text>
                ),
            },
            {
                title: "Status",
                dataIndex: "is_active",
                key: "is_active",
                sorter: true,
                render: (_, record) => (
                    <Typography.Text style={{ color: "gray" }}>
                        {record.is_active ? "Aktif" : "Tidak Aktif"}
                    </Typography.Text>
                ),
            },
        ],
        [],
    );

    const handleOnSelectRow = (record: TDataUser) => {
        Inertia.visit(`${Route.User}/${record.id}`);
    };

    return (
        <Main
            title="Pengguna"
            breadcrumbs={[
                { label: "Data Pengguna", href: null },
                { label: "Pengguna", href: Route.User },
            ]}
        >
            <DataTable
                loading={loading}
                columns={columns}
                data={data}
                enableRowSelection={false}
                onSelectRow={handleOnSelectRow}
                filters={{
                    handleSearch,
                }}
                handleTableChange={handleTableChange}
                actions={{
                    filterText: "Peran",
                    optionsFilter: role_options,
                    createDataLink: Route.CreateUser,
                    onChangeFilter: handleFilterByRole,
                    sync: true,
                    syncHandler: syncDataHandler,
                    createDataText: "Tambah Pengguna",
                }}
            />
        </Main>
    );
};

export default IndexPage;
