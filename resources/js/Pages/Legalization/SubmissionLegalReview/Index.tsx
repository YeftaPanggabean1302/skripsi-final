import { Inertia } from "@inertiajs/inertia";
import { TableColumnsType, Tag, Typography, Select } from "antd";
import {
    SorterResult,
    FilterValue,
    TablePaginationConfig,
} from "antd/lib/table/interface";
import React, { useState } from "react";
import DataTable from "@/Components/DataTable/DataTable";
import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import { Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { useDidUpdateEffect } from "@/Utils/hooks";
import {
    ESubmissionLegalReviewStatus,
    TDataLegalReview,
    TDataSubmissionLegalReview,
    TPropsSubmissionLegalReview,
} from "@/Modules/LegalReview";

const SubmissionLegalReview = (
    props: TPropsSubmissionLegalReview,
): JSX.Element => {
    const { data } = props;
    const queryParams = new URLSearchParams(window.location.search);
    const [filters, setFilters] = useState({
        search: queryParams.get("search"),
        status: queryParams.get("status"),
        year: queryParams.get("year"),
        sort: queryParams.get("sort"),
        order: queryParams.get("order") || "asc",
        page: queryParams.get("page") || "1",
        per_page: queryParams.get("per_page") || "10",
    });

    const handleOnSelectRow = (record: TDataSubmissionLegalReview) => {
        Inertia.visit(`${Route.SubmissionLegalReview}/${record.id}`);
    };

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
        filterTable: Record<string, FilterValue>,
        sorter: SorterResult<TDataLegalReview>,
    ) => {
        const sort = sorter.field?.toString();
        let order = "";
        if (sorter.order) {
            order = filters.order == "asc" ? "desc" : "asc";
        }
        setFilters({
            search: queryParams.get("search"),
            status: queryParams.get("status"),
            year: queryParams.get("year"),
            sort: sort || null,
            order,
            page: pagination.current?.toString() || "1",
            per_page: pagination.pageSize?.toString() || "10",
        });
    };

    const getSubmissionLegalReviewStatusColor = (status: string) => {
        switch (status) {
            case ESubmissionLegalReviewStatus.Draft:
                return "red";
            case ESubmissionLegalReviewStatus.Approval:
                return "green";
            default:
                return undefined;
        }
    };

    const columns: TableColumnsType<TDataSubmissionLegalReview> = React.useMemo(
        () => [
            {
                title: "Nomor Pengajuan LR",
                key: "submission_legal_review_number",
                dataIndex: "submission_legal_review_number",
                render: (_, record) => (
                    <Typography.Text>
                        {record.submission_legal_review_number || "-"}
                    </Typography.Text>
                ),
            },
            {
                title: "Perihal",
                key: "about",
                dataIndex: "about",
                render: (_, record) => (
                    <Typography.Text>{record.about || "-"}</Typography.Text>
                ),
            },
            {
                title: "Jumlah",
                key: "total",
                dataIndex: "total",
            },
            {
                title: "Lampiran Pengajuan LR",
                key: "attachment",
                dataIndex: "attachment",
                render: (_, record) => (
                    <Typography.Text
                        italic
                        style={{
                            color: "#01058A",
                        }}
                    >
                        {record.attachment || "-"}
                    </Typography.Text>
                ),
            },
            {
                title: "Status",
                key: "status",
                dataIndex: "status",
                sorter: true,
                render: (_, record) => (
                    <Tag
                        color={getSubmissionLegalReviewStatusColor(
                            record.status,
                        )}
                    >
                        {record.status}
                    </Tag>
                ),
            },
        ],
        [],
    );

    const filterOptions = React.useMemo<SelectOption[]>(() => {
        // TODO get from backend
        return [];
    }, []);

    const handleFilter = (status: string) => {
        return setFilters({
            ...filters,
            page: "1",
            status,
        });
    };

    return (
        <Main
            title="Pengajuan Legal Review"
            breadcrumbs={[
                { label: "Dashboard", href: Route.Dashboard },
                {
                    label: "Pengajuan Legal Review",
                    href: Route.SubmissionLegalReview,
                },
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
                    optionsFilter: filterOptions,
                    onChangeFilter: handleFilter,
                    createDataLink: Route.CreateSubmissionLegalReview,
                    createDataText: "Tambah Pengajuan Legal Review",
                }}
                onSelectRow={handleOnSelectRow}
                handleTableChange={handleTableChange}
            />
        </Main>
    );
};

export default SubmissionLegalReview;
