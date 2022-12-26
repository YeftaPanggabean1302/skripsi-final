import React from "react";
import { Button, Select, TableColumnsType, Tag, Typography } from "antd";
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
import { usePage } from "@inertiajs/inertia-react";
import InputDateWrapper from "@/Components/Container/InputDateContainer";
import MainContent from "@/Components/Container/MainContent";
import { DownloadOutlined } from "@ant-design/icons";

const BudgetPage = (props: TPropsReportStakeholderBudget): JSX.Element => {
    const { data } = props;
    const { setQueryParams, implementFilterTable, filters } =
        useTableFilter<TDataReportStakeholderBudget>();

    const page = usePage();

    const columns: TableColumnsType<TDataReportStakeholderBudget> =
        React.useMemo(
            () => [
                {
                    title: "No",
                    key: "id",
                    render: (unusedParam, record, index) => (
                        <Typography.Text>
                            {(Number(filters.page || 1) - 1) *
                                Number(filters.per_page || 0) +
                                index +
                                1}
                        </Typography.Text>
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
            [page.url],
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
        <Main title="Laporan Anggaran Berdasarkan Stakeholder">
            <MainContent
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
                                <InputDateWrapper>
                                    <Select
                                        placeholder="Tahun"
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
                                </InputDateWrapper>
                                <Button
                                    type="primary"
                                    icon={<DownloadOutlined />}
                                    href={`${Route.ReportStakeholderDownload}${location.search}`}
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
