import React, { useState } from "react";
import { Table, TableColumnsType, Select, Typography } from "antd";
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
    BudgetTableColumn,
    TDataReportSectorBudget,
    TPropsReportSectorBudget,
} from "@/Modules/Reports/Sector";

const BudgetPage = (props: TPropsReportSectorBudget): JSX.Element => {
    const { data } = props;
    const queryParams = new URLSearchParams(window.location.search);
    const [filters, setFilters] = useState({
        search: queryParams.get("search"),
        year : queryParams.get("year"),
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
        sorter: SorterResult<TDataReportSectorBudget>,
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
            sort: sort || null,
            order,
            page: pagination.current?.toString() || "1",
            per_page: pagination.pageSize?.toString() || "10",
        });
    };

    const columns: TableColumnsType<TDataReportSectorBudget> = React.useMemo(
        () => ([
            {
                title: "No",
                key: "no",
                render: (unusedParam, record, index) => (
                    <Typography.Text>{index + 1}</Typography.Text>
                ),
            },
            ...BudgetTableColumn,
        ]), [],
    );

    const handleFilterByYear = (year: string) => {
        return setFilters({
            ...filters,
            page: "1", 
            year, 
        });
    };

    return (
        <Main
            title="Laporan Anggaran Berdasarkan Stakeholder"
            breadcrumbs={[
                { label: "Dashboard", href: null },
                { label: "Laporan Anggaran Berdasarkan Stakeholder", href: null },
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
                }
                summary={() => (
                    <Table.Summary.Row>
                        <Table.Summary.Cell index={0} colSpan={2}>
                            <Typography.Paragraph>Total</Typography.Paragraph>
                        </Table.Summary.Cell>
                        <Table.Summary.Cell index={1}>
                            <Typography.Paragraph>0</Typography.Paragraph>
                        </Table.Summary.Cell>
                        <Table.Summary.Cell index={2}>
                            <Typography.Paragraph>0</Typography.Paragraph>
                        </Table.Summary.Cell>
                        <Table.Summary.Cell index={3}>
                            <Typography.Paragraph>0</Typography.Paragraph>
                        </Table.Summary.Cell>
                        <Table.Summary.Cell index={4}>
                            <Typography.Paragraph>0</Typography.Paragraph>
                        </Table.Summary.Cell>
                        <Table.Summary.Cell index={5}>
                            <Typography.Paragraph>0</Typography.Paragraph>
                        </Table.Summary.Cell>
                        <Table.Summary.Cell index={6}>
                            <Typography.Paragraph>0</Typography.Paragraph>
                        </Table.Summary.Cell>
                    </Table.Summary.Row>
                )}
            />

            <Typography.Text
                style={{
                    fontWeight: "600",
                    fontSize: "24px",
                    color: "#25233A",
                }}
            >
                Laporan Anggaran Berdasarkan Stakeholder
            </Typography.Text>
        </Main>
    );
};

export default BudgetPage;
