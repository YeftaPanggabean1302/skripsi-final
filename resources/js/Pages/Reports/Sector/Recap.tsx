import React, { useState } from "react";
import { Button, Select, TableColumnsType, Typography } from "antd";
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
    RecapTableColumn,
    TDataReportSectorRecap,
    TPropsReportSectorRecap,
} from "@/Modules/Reports/Sector";
import { Route } from "@/Enums/Route";
import InputDateWrapper from "@/Components/Container/InputDateContainer";
import MainContent from "@/Components/Container/MainContent";

const BudgetPage = (props: TPropsReportSectorRecap): JSX.Element => {
    const { data } = props;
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
        sorter: SorterResult<TDataReportSectorRecap>,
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

    const columns: TableColumnsType<TDataReportSectorRecap> = React.useMemo(
        () => [
            {
                title: "No",
                key: "no",
                render: (unusedParam, record, index) => (
                    <Typography.Text>{index + 1}</Typography.Text>
                ),
            },
            ...RecapTableColumn,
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
        <Main title="Alokasi - Komitmen - Realisasi Berdasarkan Sektor">
            <MainContent
                breadcrumbs={[
                    {
                        label: "Laporan",
                        href: null,
                    },
                    {
                        label: "Laporan Alokasi - Komitmen - Realisasi Berdasarkan Sektor",
                        href: Route.ReportSectorRecap,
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
                    />
                </div>
            </MainContent>
        </Main>
    );
};

export default BudgetPage;
