import React, { useState } from "react";
import { Button, Select, Table, TableColumnsType, Typography } from "antd";
import { DownloadOutlined } from "@ant-design/icons";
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
    BudgetRecapTableColumn,
    BudgetTableColumn,
    TDataReportSectorBudget,
    TDataTotalPerSector,
    TPropsReportSectorBudget,
} from "@/Modules/Reports/Sector";
import { IPaginateResponse } from "@/Modules/Common";
import { MoneyFormatter } from "@/Utils/utils";
import { Route } from "@/Enums/Route";
import InputDateWrapper from "@/Components/Container/InputDateContainer";
import MainContent from "@/Components/Container/MainContent";

const BudgetPage = (props: TPropsReportSectorBudget): JSX.Element => {
    const { data } = props;
    const phases = props.total.total_per_sector.map((item) => item.phase);

    const {
        total: { total_per_sector: totalPerSector },
    } = props;

    const recapData: IPaginateResponse<TDataTotalPerSector> = {
        items: totalPerSector.map((item, index) => ({ ...item, id: index })),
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
        year: queryParams.get("year"),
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
            year: queryParams.get("year"),
            sort: sort || null,
            order,
            page: pagination.current?.toString() || "1",
            per_page: pagination.pageSize?.toString() || "10",
        });
    };

    const columns: TableColumnsType<TDataReportSectorBudget> = [
        {
            title: "No",
            key: "no",
            render: (unusedParam, record, index) => (
                <Typography.Text>{index + 1}</Typography.Text>
            ),
        },
        ...BudgetTableColumn(phases),
    ];

    const recapColumns: TableColumnsType<TDataTotalPerSector> = React.useMemo(
        () => [
            {
                title: "No",
                key: "no",
                render: (unusedParam, record, index) => (
                    <Typography.Text>{index + 1}</Typography.Text>
                ),
            },
            ...BudgetRecapTableColumn,
        ],
        [],
    );

    const handleFilterByYear = (year: string) => {
        return setFilters({
            ...filters,
            page: "1",
            year,
        });
    };

    return (
        <Main title="Laporan Anggaran Berdasarkan Sektor">
            <MainContent
                breadcrumbs={[
                    {
                        label: "Laporan",
                        href: null,
                    },
                    {
                        label: "Laporan Anggaran Berdasarkan Sektor",
                        href: Route.ReportSectorBudget,
                    },
                ]}
            >
                <div className="report">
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
                        hideAction
                        handleTableChange={handleTableChange}
                        extra={
                            <>
                                <InputDateWrapper>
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
                                </InputDateWrapper>

                                <Button
                                    type="primary"
                                    icon={<DownloadOutlined />}
                                    href={`${Route.ReportSectorDownload}${location.search}`}
                                    style={{
                                        height: "40px",
                                        lineHeight: "40px",
                                    }}
                                >
                                    Download
                                </Button>
                            </>
                        }
                        summary={() => {
                            let idx = 0;
                            if (data.items.length > 0) {
                                return (
                                    <Table.Summary.Row>
                                        <Table.Summary.Cell
                                            index={idx++}
                                            colSpan={2}
                                        >
                                            <Typography.Paragraph
                                                className="report-highlight"
                                                style={{
                                                    textAlign: "right",
                                                }}
                                            >
                                                Total
                                            </Typography.Paragraph>
                                        </Table.Summary.Cell>
                                        {props.total.total_per_sector.map(
                                            (item) => (
                                                <>
                                                    <Table.Summary.Cell
                                                        index={idx++}
                                                    >
                                                        <Typography.Paragraph className="report-highlight">
                                                            {MoneyFormatter.format(
                                                                item.commitment,
                                                            )}
                                                        </Typography.Paragraph>
                                                    </Table.Summary.Cell>

                                                    <Table.Summary.Cell
                                                        index={idx++}
                                                    >
                                                        <Typography.Paragraph className="report-highlight">
                                                            {MoneyFormatter.format(
                                                                item.realization,
                                                            )}
                                                        </Typography.Paragraph>
                                                    </Table.Summary.Cell>
                                                </>
                                            ),
                                        )}
                                    </Table.Summary.Row>
                                );
                            }
                        }}
                    />

                    <Typography.Text
                        style={{
                            fontWeight: "600",
                            fontSize: "16px",
                            color: "#007AA9",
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
                        hideAction
                        summary={() => (
                            <Table.Summary.Row>
                                <Table.Summary.Cell index={0} colSpan={2}>
                                    <Typography.Paragraph
                                        className="report-highlight"
                                        style={{
                                            textAlign: "right",
                                        }}
                                    >
                                        Total
                                    </Typography.Paragraph>
                                </Table.Summary.Cell>
                                <Table.Summary.Cell index={1}>
                                    <Typography.Paragraph className="report-highlight">
                                        {MoneyFormatter.format(
                                            props.total.commitment_total,
                                        )}
                                    </Typography.Paragraph>
                                </Table.Summary.Cell>
                                <Table.Summary.Cell index={2}>
                                    <Typography.Paragraph className="report-highlight">
                                        {props.total
                                            .commitment_total_percentage %
                                            1 ===
                                        0
                                            ? props.total
                                                  .commitment_total_percentage
                                            : parseFloat(
                                                  props.total.commitment_total_percentage.toString(),
                                              ).toFixed(2)}
                                        %
                                    </Typography.Paragraph>
                                </Table.Summary.Cell>
                                <Table.Summary.Cell index={3}>
                                    <Typography.Paragraph className="report-highlight">
                                        {MoneyFormatter.format(
                                            props.total.realization_total,
                                        )}
                                    </Typography.Paragraph>
                                </Table.Summary.Cell>
                                <Table.Summary.Cell index={4}>
                                    <Typography.Paragraph className="report-highlight">
                                        {props.total
                                            .realization_total_percentage %
                                            1 ===
                                        0
                                            ? props.total
                                                  .realization_total_percentage
                                            : parseFloat(
                                                  props.total.realization_total_percentage.toString(),
                                              ).toFixed(2)}
                                        %
                                    </Typography.Paragraph>
                                </Table.Summary.Cell>
                            </Table.Summary.Row>
                        )}
                    />
                </div>
            </MainContent>
        </Main>
    );
};

export default BudgetPage;
