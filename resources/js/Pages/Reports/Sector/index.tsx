import React from "react";
import { DownloadOutlined } from "@ant-design/icons";
import { TableColumnsType, Select, Typography, Button } from "antd";
import { Main } from "@/Layouts/Main";
import { useTableFilter } from "@/Utils/hooks";
import DataTable from "@/Components/DataTable/DataTable";
import {
    IndexTableColumn,
    TDataReportSector,
    TPropsReportSector,
} from "@/Modules/Reports/Sector";
import { Route } from "@/Enums/Route";

const IndexPage = (props: TPropsReportSector): JSX.Element => {
    const { data } = props;

    const { setQueryParams, implementFilterTable, filters } =
        useTableFilter<TDataReportSector>();

    const columns: TableColumnsType<TDataReportSector> = React.useMemo(
        () => [
            {
                title: "No",
                key: "no",
                render: (unusedParam, record, index) => (
                    <Typography.Text>{index + 1}</Typography.Text>
                ),
            },
            ...IndexTableColumn,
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

    const handleFilterBySubBatch = (subBatch: string) => {
        return setQueryParams({
            page: "1",
            sub_batch: subBatch,
        });
    };

    return (
        <Main
            title="Laporan Tahapan Berdasarkan Sektor"
            breadcrumbs={[
                {
                    label: "Laporan",
                    href: null,
                },
                {
                    label: "Laporan Tahapan Berdasarkan Sektor",
                    href: Route.ReportSector,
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
                                    batch: null,
                                    sub_batch: null,
                                });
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
                                setQueryParams({
                                    batch: null,
                                    sub_batch: null,
                                });
                            }}
                            disabled={!filters.year}
                        />

                        <Select
                            placeholder="Sub Periode"
                            style={{ minWidth: "10rem" }}
                            allowClear={true}
                            value={filters.sub_batch}
                            onChange={handleFilterBySubBatch}
                            options={
                                filters.batch === "Semester"
                                    ? props.subBatchSemesterList
                                    : props.subBatchTriwulanList
                            }
                            onClear={() => {
                                setQueryParams({
                                    sub_batch: null,
                                });
                            }}
                            disabled={!filters.batch}
                        />

                        <Button
                            type="primary"
                            icon={<DownloadOutlined />}
                            href={`${Route.ReportDownload}${location.search}`}
                        >
                            Download
                        </Button>
                    </>
                }
            />
        </Main>
    );
};

export default IndexPage;
