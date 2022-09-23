import React, { useState } from "react";
import { Input, Select, TableColumnsType, Typography } from "antd";
import { Inertia } from "@inertiajs/inertia";
import {
    FilterValue,
    SorterResult,
    TablePaginationConfig,
} from "antd/lib/table/interface";

import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { useDidUpdateEffect } from "@/Utils/hooks";
import DataTable from "@/Components/DataTable/DataTable";

import {
    TDataLocation,
    TPropsLocations,
    TableColumn,
} from "@/Modules/Locations/index";

const IndexPage = (props: TPropsLocations): JSX.Element => {
    const { data } = props;
    const queryParams = new URLSearchParams(window.location.search);
    const [filters, setFilters] = useState({
        search: queryParams.get("search"),
        sort: queryParams.get("sort"),
        order: queryParams.get("order") || "asc",
        page: queryParams.get("page") || "1",
        per_page: queryParams.get("per_page") || "10",
        provinsi: queryParams.get("provinsi"),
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

    const handleProvinsiSearch = (text: string) => {
        return setFilters({ ...filters, page: "1", provinsi: text });
    };

    const handleTableChange = (
        pagination: TablePaginationConfig,
        filterTable: Record<string, FilterValue>,
        sorter: SorterResult<TDataLocation>,
    ) => {
        const sort = sorter.field?.toString();
        let order = "";
        if (sorter.order) {
            order = filters.order == "asc" ? "desc" : "asc";
        }
        setFilters({
            ...filters,
            search: queryParams.get("search"),
            sort: sort || null,
            order,
            page: pagination.current?.toString() || "1",
            per_page: pagination.pageSize?.toString() || "10",
        });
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
                    <Typography.Text>
                        {index + 1}
                    </Typography.Text>
                ),
            },
            ...TableColumn,
        ], []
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
                handleTableChange={handleTableChange}
                extra={
                    <>
                        <Select
                            placeholder="Provinsi"
                            style={{ minWidth: "10rem" }}
                            allowClear={true}
                            value={filters.provinsi}
                            onChange={handleProvinsiSearch}
                            options={props.province_options}
                            onClear={() => {
                                setFilters((oldFilter) => ({
                                    ...oldFilter,
                                    provinsi: null,
                                }));
                            }}
                        />
                    </>
                }
            />
        </Main>
    );
};

export default IndexPage;
