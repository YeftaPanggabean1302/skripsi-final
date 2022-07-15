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
import { TDataPermission } from "../../Modules/Permission";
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
        render: (_, record) => (
            <Space>
                {true && (
                    <Button type="ghost" size="small">
                        <Link href={`${Route.Permission}/${record.id}`}>
                            Detail
                        </Link>
                    </Button>
                )}
                {true && (
                    <Button type="ghost" size="small">
                        <Link href={`${Route.UpdatePermission}/${record.id}`}>
                            Update
                        </Link>
                    </Button>
                )}
            </Space>
        ),
    },
];

type TPropsPermission = {
    data: IPaginateResponse<TDataPermission>;
    id: string;
    isUpdate: boolean;
};

const IndexPage = (propsPermission: TPropsPermission): JSX.Element => {
    const { success } = usePage().props;
    if (success) {
        const message = (success as SuccessType)?.message;
        notifySuccess(message);
    }

    const { data } = propsPermission;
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
        sorter: SorterResult<TDataPermission>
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
            title="Permissions"
            breadcrumbs={[
                { label: "Permissions", href: `${Route.Permission}` },
            ]}
        >
            <Title level={2} className="brand-heading-style-1">
                Permissions List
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
