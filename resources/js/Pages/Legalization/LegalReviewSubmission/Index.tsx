import React, { useState } from "react";
import { Input, Select, TableColumnsType, Tag, Typography } from "antd";
import { Inertia } from "@inertiajs/inertia";
import { SorterResult, TablePaginationConfig } from "antd/lib/table/interface";
import { Main } from "../../../Layouts/Main";
import { useDidUpdateEffect } from "../../../Utils/hooks";
import DataTable from "../../../Components/DataTable/DataTable";

import {
    TDataLegalReviewSubmission,
    TPropsLegalReviewSubmission,
    TableColumn,
} from "../../../Modules/LegalReviewSubmission/index";
import { Route } from "@/Enums/Route";

const IndexPage = (props: TPropsLegalReviewSubmission): JSX.Element => {
    const { data } = props;
    const queryParams = new URLSearchParams(window.location.search);
    const [filters, setFilters] = useState({
        search: queryParams.get("search"),
        sort: queryParams.get("sort"),
        order: queryParams.get("order") || "asc",
        page: queryParams.get("page") || "1",
        per_page: queryParams.get("per_page") || "10",
    });

    useDidUpdateEffect(() => {
        Inertia.visit(window.location.pathname, {
            data: filters,
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    }, [filters]);

    const handleSearch = (text: string) => {
        return setFilters({ ...filters, page: "1", search: text });
    };

    const handleTableChange = (
        pagination: TablePaginationConfig,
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

    return (
        <Main
            title="Legal Review"
            breadcrumbs={[
                { label: "Dashboard", href: Route.Dashboard },
                { label: "Pengajuan Legal Review", href: null },
            ]}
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
                    filterText: "Filter",
                    optionsFilter: [],
                    onChangeFilter: () => null,
                    createDataLink: Route.LegalReviewSubmissionCreate,
                    createDataText: "Tambah Pengajuan Legal Review",
                }}
                handleTableChange={handleTableChange}
                onSelectRow={handleOnSelectRow}
            />
        </Main>
    );
};

export default IndexPage;
