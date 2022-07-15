import React, { useRef, useState } from "react";
import {
    Button,
    Typography,
    Table,
    Input,
    Row,
    TableColumnsType,
    Col,
    Space,
    Pagination,
} from "antd";
import { PlusOutlined } from "@ant-design/icons";
import { Inertia } from "@inertiajs/inertia";
import { Main } from "../../Layouts/Main";
import { TDataRole } from "../../Modules/Role";
import { useDidUpdateEffect } from "../../Utils/hooks";
const { Title } = Typography;
import {
    IPaginationMeta,
    SuccessType,
    IPaginateResponse,
} from "../../Modules/Common";
import { SorterResult } from "antd/lib/table/interface";
import { EndpointRoute, Route } from "../../Enums/Route";
import { Link, usePage } from "@inertiajs/inertia-react";
import { notifySuccess } from "../../Utils/utils";

const columns: TableColumnsType<TDataRole> = [
    {
        title: "Name",
        dataIndex: "name",
        key: "name",
        sorter: true,
    }, 
    {
        title: "Have Permission",
        render: (_, record) => (
            record.permissions.length
        ),
    },
    {
        title: "Action",
        key: "action",
        render: (_, record) => (
            <Space>
                {true && (
                    <Button type="ghost" size="small">
                        <Link href={`${Route.RolePermission}/${record.id}`}>Detail</Link>
                    </Button>
                )}
                {true && (
                    <Button type="ghost" size="small">
                        <Link href={`${Route.UpdateRolePermission}/${record.id}`}>
                            Update
                        </Link>
                    </Button>
                )}
                {true && (
                    <Button
                        onClick={() => {
                            alert("Yakn untukk delete");
                            Inertia.post(
                                `${EndpointRoute.DeleteRolePermission}/${record.id}`
                            );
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

type TPropsRole = {
    data: IPaginateResponse<TDataRole>;
    id: string;
    isUpdate: boolean;
};

const IndexPage = (propsRole: TPropsRole): JSX.Element => {
    const { success } = usePage().props;
    if (success) {
        const message = (success as SuccessType)?.message;
        notifySuccess(message);
    }

    const { data } = propsRole;
    const queryParams = new URLSearchParams(window.location.search);

    const [filters, setFilters] = useState({
        search: queryParams.get("search"),
        sort: queryParams.get("sort"),
        order: queryParams.get("order") || "asc",
        page: queryParams.get("page") || "1",
        per_page: queryParams.get("per_page") || "10",
    });

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        return setFilters({ ...filters, search: e.target.value });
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
        paginatioin,
        filterTable,
        sorter: SorterResult<TDataRole>
    ) => {
        const sort = sorter.field?.toString();
        var order = "";
        if (sorter.order) {
            order = filters.order == "asc" ? "desc" : "asc";
        }

        setFilters({
            search: queryParams.get("search"),
            sort,
            order,
            page: queryParams.get("page") || "1",
            per_page: queryParams.get("per_page") || "10",
        });
    };

    const handlePageClick = (page: number, pageSize: number) => {
        setFilters({
            search: queryParams.get("search"),
            sort: queryParams.get("sort"),
            order: queryParams.get("order") || "asc",
            page: page.toString(),
            per_page: pageSize.toString(),
        });
    };

    return (
        <Main
            title="Role Permission"
            breadcrumbs={[{ label: "Role Permission", href: `${Route.Role}` }]}
        >
            <Title level={2} className="brand-heading-style-1">
                Roles List
            </Title>
            <Row
                justify="space-between"
                style={{ marginTop: 24 }}
                gutter={[8, 8]}
            >
                <Col>
                    <Input.Search
                        onChange={handleSearch}
                        placeholder="Search"
                        size="large"
                    />
                </Col>
                <Col>
                    <Button type="primary">
                        <Link href={`${Route.CreateRolePermission}`}>
                            <PlusOutlined />
                            Tambah Data
                        </Link>
                    </Button>
                </Col>
            </Row>
            <br />
            {data.items.length !== 0 && (
                <Pagination
                    showSizeChanger={true}
                    onChange={handlePageClick}
                    total={data.meta.total}
                    pageSize={data.meta.perPage}
                    current={data.meta.page}
                />
            )}
            <Table
                size="large"
                columns={columns}
                dataSource={data.items}
                style={{ marginTop: 24 }}
                pagination={false}
                onChange={handleTableChange}
            />
        </Main>
    );
};

export default IndexPage;
