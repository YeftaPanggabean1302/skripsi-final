import React, { useState } from "react";
import { Input, Select, TableColumnsType, Typography } from "antd";
import { Inertia } from "@inertiajs/inertia";
import {
    FilterValue,
    SorterResult,
    TablePaginationConfig,
} from "antd/lib/table/interface";

import { Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { useTableFilter } from "@/Utils/hooks";
import DataTable from "@/Components/DataTable/DataTable";

import {
    TDataLocation,
    TPropsLocations,
    TableColumn,
} from "@/Modules/Locations/index";

const IndexPage = (props: TPropsLocations): JSX.Element => {
    const { data } = props;

    const { setQueryParams, implementFilterTable, filters } =
        useTableFilter<TDataLocation>();

    const handleSearch = (text: string) => {
        return setQueryParams({ page: "1", search: text });
    };

    const handleProvinsiSearch = (text: string) => {
        return setQueryParams({ page: "1", provinsi: text });
    };

    const handleOnSelectRow = (record: TDataLocation) => {
        Inertia.visit(`${Route.Locations}/${record.id}`);
    };

    const columns: TableColumnsType<TDataLocation> = React.useMemo(
        () => [
            {
                title: "No",
                key: "no",
                sorter: false,
                render: (text, record, index) => (
                    <Typography.Text>{index + 1}</Typography.Text>
                ),
            },
            ...TableColumn,
        ],
        [],
    );

    return (
        <Main
            title="Daftar Wilayah"
            breadcrumbs={[
                { label: "Master Data", href: null },
                { label: "Daftar Wilayah", href: Route.Locations },
            ]}
        >
            <DataTable
                loading={false}
                columns={columns}
                data={data}
                enableRowSelection={false}
                onSelectRow={handleOnSelectRow}
                filters={{
                    handleSearch,
                }}
                actions={{
                    createDataLink: Route.CreateLocation,
                    createDataText: "Tambah Wilayah",
                    hideFilter: true,
                }}
                handleTableChange={implementFilterTable}
                extra={
                    <>
                        <Select
                            placeholder="Provinsi"
                            style={{ minWidth: "10rem" }}
                            allowClear={true}
                            value={filters.province}
                            onChange={handleProvinsiSearch}
                            options={props.province_options}
                            onClear={() => {
                                setQueryParams({
                                    province: null,
                                });
                            }}
                        />
                    </>
                }
            />
        </Main>
    );
};

export default IndexPage;
