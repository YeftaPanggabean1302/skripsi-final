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
import {
    MemoStatus,
    TDataMemo,
    TPropsMemo,
} from "@/Modules/DistributionMemo/index";
import { useDidUpdateEffect } from "@/Utils/hooks";

const DistributionMemo = (props: TPropsMemo): JSX.Element => {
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

    const handleOnSelectRow = (record: TDataMemo) => {
        Inertia.visit(`${Route.DistributionMemo}/${record.id}`);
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
        sorter: SorterResult<TDataMemo>,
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

    const getStatusMemoColor = (status: string) => {
        switch (status) {
            case MemoStatus.DraftMemo:
                return "red";
            case MemoStatus.NeedApproval:
                return "orange";
            case MemoStatus.ApproveMemo:
                return "green";
            default:
                return undefined;
        }
    };

    const columns: TableColumnsType<TDataMemo> = React.useMemo(
        () => [
            {
                title: "Nomor Memo",
                key: "memo_number",
                dataIndex: "memo_number",
                sorter: true,
                render: (_, record) => (
                    <Typography.Text>
                        {record.memo_number || "-"}
                    </Typography.Text>
                ),
            },
            {
                title: "Tahap",
                key: "batch",
                dataIndex: "batch",
                sorter: true,
                render: (_, record) => (
                    <Typography.Text>
                        {`${record.batch} - ${record.year}` || "-"}
                    </Typography.Text>
                ),
            },
            {
                title: "Jumlah Proposal",
                key: "total_proposal",
                dataIndex: "total_proposal",
                sorter: true,
            },
            {
                title: "Lampiran Memo Penyaluran",
                key: "attachment",
                dataIndex: "attachment",
                sorter: true,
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
                sorter: false,
                render: (_, record) => (
                    <Tag color={getStatusMemoColor(record.status)}>
                        {record.status}
                    </Tag>
                ),
            },
        ],
        [],
    );

    const statusFilterOptions = React.useMemo<SelectOption[]>(() => {
        return [
            {
                label: MemoStatus.DraftMemo,
                value: MemoStatus.DraftMemo,
            },
            {
                label: MemoStatus.NeedApproval,
                value: MemoStatus.NeedApproval,
            },
            {
                label: MemoStatus.ApproveMemo,
                value: MemoStatus.ApproveMemo,
            },
        ];
    }, []);

    const handleFilterByStatus = (status: string) => {
        return setFilters({
            ...filters,
            page: "1", 
            status, 
        });
    };

    const statusFilterYearOptions = React.useMemo<SelectOption[]>(() => {
        return [
            {
                label: '2019',
                value: '2019',
            },
            {
                label: '2020',
                value: '2020',
            },
            {
                label: '2021',
                value: '2021',
            },
            {
                label: '2022',
                value: '2022',
            },
        ];
    }, []);

    const handleFilterByYear = (year: string) => {
        return setFilters({
            ...filters,
            page: "1", 
            year, 
        });
    };

    return (
        <Main
            title="Memo Penyaluran"
            breadcrumbs={[
                { label: "Memo Penyaluran", href: Route.DistributionMemo },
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
                    hideFilter: true,
                    createDataLink: Route.CreateDistributionMemo,
                    createDataText: "Tambah Memo Penyaluran",
                }}
                onSelectRow={handleOnSelectRow}
                handleTableChange={handleTableChange}
                extra={
                    <>
                        <Select
                            placeholder="Tahun"
                            style={{ minWidth: "10rem" }}
                            allowClear={true}
                            value={filters.year}
                            onChange={handleFilterByYear}
                            options={statusFilterYearOptions}
                            onClear={() => {
                                setFilters((oldFilter) => ({
                                    ...oldFilter,
                                    year: "",
                                }));
                            }}
                        />

                        <Select
                            placeholder="Status"
                            style={{ minWidth: "10rem" }}
                            allowClear={true}
                            value={filters.status}
                            onChange={handleFilterByStatus}
                            options={statusFilterOptions}
                            onClear={() => {
                                setFilters((oldFilter) => ({
                                    ...oldFilter,
                                    status: "",
                                }));
                            }}
                        />
                    </>
                }
            />
        </Main>
    );
};

export default DistributionMemo;
