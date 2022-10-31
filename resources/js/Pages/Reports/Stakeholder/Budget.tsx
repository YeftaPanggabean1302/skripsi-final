import React from "react";
import { DownloadOutlined } from "@ant-design/icons";
import { TableColumnsType, Select, Typography, Button, Tag } from "antd";
import { Main } from "@/Layouts/Main";
import { useTableFilter } from "@/Utils/hooks";
import DataTable from "@/Components/DataTable/DataTable";
import {
    BudgetTableColumn,
    TDataReportStakeholderBudget,
    TPropsReportStakeholderBudget,
} from "@/Modules/Reports/Stakeholder";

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
                        <>
                            <Tag color="blue">{text}</Tag>

                            <Tag color={record.is_rejected ? "red" : "green"}>
                                {record.is_rejected ? "Ditolak" : "Diterima"}
                            </Tag>
                        </>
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
                { label: "Dashboard", href: null },
                {
                    label: "Laporan Anggaran Berdasarkan Stakeholder",
                    href: null,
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
                handleTableChange={implementFilterTable}
                extra={
                    <>
                        <Select
                            placeholder="Tahap"
                            style={{ minWidth: "10rem" }}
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
                        <Select
                            placeholder="Tahun"
                            style={{ minWidth: "10rem" }}
                            allowClear={true}
                            value={filters.year}
                            onChange={handleFilterByYear}
                            options={props.yearList}
                            onClear={() => {
                                setQueryParams({
                                    year: null,
                                });
                            }}
                        />

                        <Button
                            type="primary"
                            icon={<DownloadOutlined />}
                            href={`${location.pathname}/download${location.search}`}
                        >
                            Download
                        </Button>
                    </>
                }
            />
        </Main>
    );
};

export default BudgetPage;
