import React, { useState } from "react";
import { message, TableColumnsType, Tag, Typography } from "antd";
import { Inertia } from "@inertiajs/inertia";
import {
    FilterValue,
    SorterResult,
    TablePaginationConfig,
} from "antd/lib/table/interface";
import { Main } from "../../../Layouts/Main";
import { useDidUpdateEffect } from "../../../Utils/hooks";
import DataTable from "../../../Components/DataTable/DataTable";

import {
    TDataLegalReviewSubmission,
    TPropsLegalReviewSubmission,
    TableColumn,
} from "../../../Modules/LegalReviewSubmission/index";
import { Route } from "@/Enums/Route";
import { checkPermission } from "@/Utils/utils";
import { Permission } from "@/Enums/Permission";

const IndexPage = (props: TPropsLegalReviewSubmission): JSX.Element => {
    // eslint-disable-next-line @typescript-eslint/naming-convention
    const { data, status_options } = props;
    const { permissions } = props.user.info.role;
    const queryParams = new URLSearchParams(window.location.search);
    const [filters, setFilters] = useState({
        search: queryParams.get("search"),
        sort: queryParams.get("sort"),
        order: queryParams.get("order"),
        page: queryParams.get("page") || "1",
        per_page: queryParams.get("per_page") || "10",
    });
    const [isAuthorized, setIsAuthorized] = useState(
        checkPermission(permissions, Permission.tambahPengajuanLegalReview),
    );

    useDidUpdateEffect(() => {
        Inertia.visit(window.location.pathname, {
            data: filters,
            preserveState: true,
            preserveScroll: true,
            replace: true,
            onSuccess: (res: any) => {
                if (res.props.error) {
                    message.error(res.props.error?.errors.search);
                }
            },
        });
    }, [filters]);

    const handleSearch = (text: string) => {
        return setFilters({ ...filters, page: "1", search: text });
    };

    const handleTableChange = (
        pagination: TablePaginationConfig,
        filterTable: Record<string, FilterValue>,
        sorter: SorterResult<TDataLegalReviewSubmission>,
    ) => {
        const sort = sorter.field?.toString();
        let order = "";
        if (sorter.order) {
            order = filters.order == "asc" ? "desc" : "asc";
        }
        setFilters({
            search: queryParams.get("search"),
            sort: sort || null,
            order,
            page: pagination.current?.toString() || "1",
            per_page: pagination.pageSize?.toString() || "10",
        });
    };

    const columns: TableColumnsType<TDataLegalReviewSubmission> = React.useMemo(
        () =>
            TableColumn.map((el) => {
                switch (el.key) {
                    case "status":
                        return {
                            ...el,
                            render: (p, record) => {
                                return <Tag>{record.status}</Tag>;
                            },
                        };
                    case "attachment_sheet":
                        return {
                            ...el,
                            render: (p, record) => {
                                return (
                                    <Typography.Text
                                        italic
                                        style={{
                                            color: "#01058A",
                                        }}
                                    >
                                        {record.attachment_sheet.upload_file}
                                    </Typography.Text>
                                );
                            },
                        };
                    default:
                        return el;
                }
            }),
        [],
    );

    const handleOnSelectRow = (record: TDataLegalReviewSubmission) => {
        Inertia.visit(`${Route.LegalReviewSubmission}/${record.id}`);
    };

    const handleStatusFilter = (text: string) => {
        return setFilters((oldFilter) => ({
            ...oldFilter,
            page: "1",
            status: text,
        }));
    };

    return (
        <Main
            title="Pengajuan Legal Review"
            breadcrumbs={[{ label: "Dashboard", href: Route.Dashboard }]}
        >
            <DataTable
                loading={false}
                columns={columns}
                data={data}
                enableRowSelection={false}
                filters={{
                    handleSearch,
                }}
                actions={{
                    filterText: "Filter By Status",
                    optionsFilter: status_options,
                    onChangeFilter: handleStatusFilter,
                    createDataLink:
                        isAuthorized && Route.LegalReviewSubmissionCreate,
                    createDataText:
                        isAuthorized && "Tambah Pengajuan Legal Review",
                }}
                handleTableChange={handleTableChange}
                onSelectRow={handleOnSelectRow}
            />
        </Main>
    );
};

export default IndexPage;
