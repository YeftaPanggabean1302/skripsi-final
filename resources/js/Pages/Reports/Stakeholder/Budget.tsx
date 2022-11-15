import React from "react";
import { CalendarOutlined, DownloadOutlined } from "@ant-design/icons";
import { TableColumnsType, Select, Typography, Button, Tag } from "antd";
import { Main } from "@/Layouts/Main";
import { useTableFilter } from "@/Utils/hooks";
import DataTable from "@/Components/DataTable/DataTable";
import {
    BudgetTableColumn,
    TDataReportStakeholderBudget,
    TPropsReportStakeholderBudget,
} from "@/Modules/Reports/Stakeholder";
import { Route } from "@/Enums/Route";
import SelectFilter from "@/Components/Form/Inputs/SelectFilter";

const BudgetPage = (props: TPropsReportStakeholderBudget): JSX.Element => {
    const { data } = props;
    const { setQueryParams, implementFilterTable, filters } =
        useTableFilter<TDataReportStakeholderBudget>();

    const columns: TableColumnsType<TDataReportStakeholderBudget> =
        React.useMemo(
            () => [
                {
                    title: "No",
                    key: "no",
                    render: (unusedParam, record, index) => (
                        <Typography.Text>{index + 1}</Typography.Text>
                    ),
                },
                ...BudgetTableColumn,
                {
                    title: "Status",
                    key: "proposal_status",
                    dataIndex: "proposal_status",
                    render: (text, record) => (
                        <Tag color={record.is_rejected ? "red" : "blue"}>
                            {record.is_rejected && "Ditolak"} {text}
                        </Tag>
                    ),
                },
            ],
            [],
        );

    const handleSearch = (text: string) => {
        return setQueryParams({ page: "1", search: text });
    };

    const handleFilterByYear = (year: string) => {
        return setQueryParams({
            page: "1",
            year,
        });
    };

    const handleFilterByBatch = (batch: string) => {
        return setQueryParams({
            page: "1",
            batch,
        });
    };

    return (
        <Main
            title="Laporan Anggaran Berdasarkan Stakeholder"
            breadcrumbs={[
                {
                    label: "Laporan",
                    href: null,
                },
                {
                    label: "Laporan Anggaran Berdasarkan Stakeholder",
                    href: Route.ReportStakeholderBudget,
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
                    hideFilter: true,
                }}
                hideAction
                handleTableChange={implementFilterTable}
                extra={
                    <>
                        <SelectFilter
                            filterText="Tahap"
                            allowClear={true}
                            value={filters.batch}
                            onChange={handleFilterByBatch}
                            options={props.batchList}
                            onClear={() => {
                                setQueryParams({
                                    batch: null,
                                });
                            }}
                        />
                        <SelectFilter
                            filterText="Tahun"
                            allowClear={true}
                            value={filters.year}
                            onChange={handleFilterByYear}
                            icon={
                                <CalendarOutlined
                                    style={{ color: "#01048A" }}
                                />
                            }
                            options={props.yearList}
                            onClear={() => {
                                setQueryParams({
                                    year: null,
                                });
                            }}
                        />
                    </>
                }
            />
        </Main>
    );
};

export default BudgetPage;
