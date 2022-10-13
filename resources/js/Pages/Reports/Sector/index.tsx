import React, { useState } from "react";
import { DownloadOutlined } from '@ant-design/icons';
import { TableColumnsType, Select, Typography, Button } from "antd";
import { Inertia } from "@inertiajs/inertia";
import {
    FilterValue,
    SorterResult,
    TablePaginationConfig,
} from "antd/lib/table/interface";
import { Main } from "@/Layouts/Main";
import { useDidUpdateEffect } from "@/Utils/hooks";
import DataTable from "@/Components/DataTable/DataTable";
import {
    IndexTableColumn,
    TDataReportSector,
    TPropsReportSector,
} from "@/Modules/Reports/Sector";

const IndexPage = (props: TPropsReportSector): JSX.Element => {
    const { data } = props;
    const queryParams = new URLSearchParams(window.location.search);
    const [filters, setFilters] = useState({
        search: queryParams.get("search"),
        year : queryParams.get("year"),
        batch : queryParams.get("batch"),
        sub_batch : queryParams.get("sub_batch"),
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
        filterTable: Record<string, FilterValue>,
        sorter: SorterResult<TDataReportSector>,
    ) => {
        const sort = sorter.field?.toString();
        let order = "";
        if (sorter.order) {
            order = filters.order == "asc" ? "desc" : "asc";
        }
        setFilters({
            ...filters,
            search: queryParams.get("search"),
            year : queryParams.get("year"),
            batch : queryParams.get("batch"),
            sub_batch : queryParams.get("sub_batch"),
            sort: sort || null,
            order,
            page: pagination.current?.toString() || "1",
            per_page: pagination.pageSize?.toString() || "10",
        });
    };

    const columns: TableColumnsType<TDataReportSector> = React.useMemo(
        () => ([
            {
                title: "No",
                key: "no",
                render: (unusedParam, record, index) => (
                    <Typography.Text>{index + 1}</Typography.Text>
                ),
            },
            ...IndexTableColumn
        ]), [],
    );

    const handleFilterByYear = (year: string) => {
        return setFilters({
            ...filters,
            page: "1", 
            year, 
        });
    };

    const handleFilterByBatch = (batch: string) => {
        return setFilters({
            ...filters,
            page: "1", 
            batch, 
        });
    };

    const handleFilterBySubBatch = (subBatch: string) => {
        return setFilters({
            ...filters,
            page: "1", 
            sub_batch: subBatch, 
        });
    };

    return (
        <Main
            title="Laporan Tahapan Berdasarkan Sektor"
            breadcrumbs={[
                { label: "Dashboard", href: null },
                { label: "Laporan Tahapan Berdasarkan Sektor", href: null },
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
                }}
                handleTableChange={handleTableChange}
                extra={
                    <>
                        <Select
                            placeholder="Tahun"
                            style={{ minWidth: "10rem" }}
                            allowClear={true}
                            value={filters.year}
                            onChange={handleFilterByYear}
                            options={props.yearList}
                            onClear={() => {
                                setFilters((oldFilter) => ({
                                    ...oldFilter,
                                    year: null,
                                }));
                            }}
                        />

                        <Select
                            placeholder="Periode"
                            style={{ minWidth: "10rem" }}
                            allowClear={true}
                            value={filters.batch}
                            onChange={handleFilterByBatch}
                            options={props.batchList}
                            onClear={() => {
                                setFilters((oldFilter) => ({
                                    ...oldFilter,
                                    batch: null,
                                }));
                            }}
                        />

                        <Select
                            placeholder="Sub Periode"
                            style={{ minWidth: "10rem" }}
                            allowClear={true}
                            value={filters.sub_batch}
                            onChange={handleFilterBySubBatch}
                            options={props.subBatchList}
                            onClear={() => {
                                setFilters((oldFilter) => ({
                                    ...oldFilter,
                                    sub_batch: null,
                                }));
                            }}
                        />

                        <Button type="primary" icon={<DownloadOutlined />} href={`${location.href}/download`}>
                            Download
                        </Button>
                    </>
                }
            />
        </Main>
    );
};

export default IndexPage;
