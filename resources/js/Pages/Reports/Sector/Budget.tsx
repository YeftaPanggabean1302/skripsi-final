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
    BudgetRecapTableColumn,
    TDataReportSectorBudget,
    TDataTotalPerSector,
    TPropsReportSectorBudget,
} from "@/Modules/Reports/Sector";
import { IPaginateResponse } from "@/Modules/Common";
import { MoneyFormatter } from "@/Utils/utils";

const BudgetPage = (props: TPropsReportSectorBudget): JSX.Element => {
    const { data } = props;
    
    const { total: { total_per_sector: totalPerSector } } = props;

    const recapData: IPaginateResponse<TDataTotalPerSector> = {
        items: totalPerSector.map((item, index) => ( {...item, id: index, } )),
        meta: {
            page: 1,
            perPage: totalPerSector.length,
            total: totalPerSector.length,
            totalPage: 1,
        },
    };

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

    const recapColumns: TableColumnsType<TDataTotalPerSector> = React.useMemo(
        () => ([
            {
                title: "No",
                key: "no",
                render: (unusedParam, record, index) => (
                    <Typography.Text>{index + 1}</Typography.Text>
                ),
            },
            ...BudgetRecapTableColumn,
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
            title="Laporan Anggaran Berdasarkan Sektor"
            breadcrumbs={[
                { label: "Dashboard", href: null },
                { label: "Laporan Anggaran Berdasarkan Sektor", href: null },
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
                summary={() => data.items.length > 0 && (
                    <Table.Summary.Row>
                        <Table.Summary.Cell index={0} colSpan={2}>
                            <Typography.Paragraph>Total</Typography.Paragraph>
                        </Table.Summary.Cell>
                        <Table.Summary.Cell index={1}>
                            <Typography.Paragraph>
                                {MoneyFormatter.format(
                                    parseInt(
                                        // @ts-ignore
                                        data.items.reduce((prev, curr, idx) => {
                                            if (idx === 1) {
                                                return prev.batch_1.commitment + curr.batch_1.commitment;
                                            }
        
                                            // @ts-ignore
                                            return prev + curr.batch_1.commitment;
                                        })
                                    )
                                )}
                            </Typography.Paragraph>
                        </Table.Summary.Cell>
                        <Table.Summary.Cell index={2}>
                            <Typography.Paragraph>
                                {MoneyFormatter.format(
                                    parseInt(
                                        // @ts-ignore
                                        data.items.reduce((prev, curr, idx) => {
                                            if (idx === 1) {
                                                return prev.batch_1.realization + curr.batch_1.realization;
                                            }
        
                                            // @ts-ignore
                                            return prev + curr.batch_1.realization;
                                        })
                                    )
                                )}
                            </Typography.Paragraph>
                        </Table.Summary.Cell>
                        <Table.Summary.Cell index={3}>
                            <Typography.Paragraph>
                                {MoneyFormatter.format(
                                    parseInt(
                                        // @ts-ignore
                                        data.items.reduce((prev, curr, idx) => {
                                            if (idx === 1) {
                                                return prev.batch_2.commitment + curr.batch_2.commitment;
                                            }
        
                                            // @ts-ignore
                                            return prev + curr.batch_2.commitment;
                                        })
                                    )
                                )}
                            </Typography.Paragraph>
                        </Table.Summary.Cell>
                        <Table.Summary.Cell index={4}>
                            <Typography.Paragraph>
                                {MoneyFormatter.format(
                                    parseInt(
                                        // @ts-ignore
                                        data.items.reduce((prev, curr, idx) => {
                                            if (idx === 1) {
                                                return prev.batch_2.realization + curr.batch_2.realization;
                                            }
        
                                            // @ts-ignore
                                            return prev + curr.batch_2.realization;
                                        })
                                    )
                                )}
                            </Typography.Paragraph>
                        </Table.Summary.Cell>
                        <Table.Summary.Cell index={5}>
                            <Typography.Paragraph>
                                {MoneyFormatter.format(
                                    parseInt(
                                        // @ts-ignore
                                        data.items.reduce((prev, curr, idx) => {
                                            if (idx === 1) {
                                                return prev.batch_3.commitment + curr.batch_3.commitment;
                                            }
        
                                            // @ts-ignore
                                            return prev + curr.batch_3.commitment;
                                        })
                                    )
                                )}
                            </Typography.Paragraph>
                        </Table.Summary.Cell>
                        <Table.Summary.Cell index={6}>
                            <Typography.Paragraph>
                                {MoneyFormatter.format(
                                    parseInt(
                                        // @ts-ignore
                                        data.items.reduce((prev, curr, idx) => {
                                            if (idx === 1) {
                                                return prev.batch_3.realization + curr.batch_3.realization;
                                            }
        
                                            // @ts-ignore
                                            return prev + curr.batch_3.realization;
                                        })
                                    )
                                )}
                            </Typography.Paragraph>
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
                Rekapitulasi tiap Tahapan
            </Typography.Text>

            <DataTable
                loading={false}
                columns={recapColumns}
                data={recapData}
                enableRowSelection={false}
                hideMenu={true}
                hidePagination={true}
                actions={{
                    hideFilter: true,
                }}
                summary={() => (
                    <Table.Summary.Row>
                        <Table.Summary.Cell index={0} colSpan={2}>
                            <Typography.Paragraph>Total</Typography.Paragraph>
                        </Table.Summary.Cell>
                        <Table.Summary.Cell index={1}>
                            <Typography.Paragraph>{MoneyFormatter.format(props.total.commitment_total)}</Typography.Paragraph>
                        </Table.Summary.Cell>
                        <Table.Summary.Cell index={2}>
                            <Typography.Paragraph>
                                {props.total.commitment_total_percentage % 1 === 0
                                    ? props.total.commitment_total_percentage 
                                    : parseFloat(props.total.commitment_total_percentage.toString()).toFixed(2)
                                }%
                            </Typography.Paragraph>
                        </Table.Summary.Cell>
                        <Table.Summary.Cell index={3}>
                            <Typography.Paragraph>{MoneyFormatter.format(props.total.realization_total)}</Typography.Paragraph>
                        </Table.Summary.Cell>
                        <Table.Summary.Cell index={4}>
                            <Typography.Paragraph>
                                {props.total.realization_total_percentage % 1 === 0
                                    ? props.total.realization_total_percentage 
                                    : parseFloat(props.total.realization_total_percentage.toString()).toFixed(2)
                                }%
                            </Typography.Paragraph>
                        </Table.Summary.Cell>
                    </Table.Summary.Row>
                )}
            />
        </Main>
    );
};

export default BudgetPage;
