import React from "react";
import { DownloadOutlined } from "@ant-design/icons";
import { Button, Select, TableColumnsType, Typography } from "antd";
import { Main } from "@/Layouts/Main";
import { useTableFilter } from "@/Utils/hooks";
import DataTable from "@/Components/DataTable/DataTable";
import {
    IndexTableColumn,
    TDataReportSector,
    TPropsReportSector,
} from "@/Modules/Reports/Sector";
import { Route } from "@/Enums/Route";
import InputDateWrapper from "@/Components/Container/InputDateContainer";
import MainContent from "@/Components/Container/MainContent";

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

    const handleFilterBySubPeriod = (subPeriod: string) => {
        return setQueryParams({
            page: "1",
            sub_period: subPeriod,
        });
    };

    return (
        <Main title="Laporan Tahapan Berdasarkan Sektor">
            <MainContent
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
                                                sub_period: null,
                                            });
                                        }}
                                    />
                                </InputDateWrapper>

                                <InputDateWrapper>
                                    <Select
                                        placeholder="Sub Periode"
                                        allowClear={true}
                                        value={filters.sub_period}
                                        onChange={handleFilterBySubPeriod}
                                        options={props.subPeriodList}
                                        onClear={() => {
                                            setQueryParams({
                                                sub_period: null,
                                            });
                                        }}
                                        disabled={!filters.year}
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

export default IndexPage;
