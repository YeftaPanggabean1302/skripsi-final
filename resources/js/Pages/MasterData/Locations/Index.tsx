import React, { useState } from "react";
import { TableColumnsType, Menu, Col, Row, Select, Typography, Space, Button } from "antd";
import { Inertia } from "@inertiajs/inertia";
import {
    FilterValue,
    SorterResult,
    TablePaginationConfig,
} from "antd/lib/table/interface";
import { DefaultOptionType } from "antd/lib/select";

import { EndpointRoute, Route } from "../../../Enums/Route";
import { Main } from "../../../Layouts/Main";
import { useDidUpdateEffect } from "../../../Utils/hooks";
import DataTable from "../../../Components/DataTable/DataTable";
import ActionButton from "../../../Components/DataTable/ActionButton";
import BulkAction from "../../../Components/DataTable/BulkAction";

import { TDataLocation, TPropsLocations, TableColumn, DataDummy } from "../../../Modules/Locations/index";

const optionsFilter: DefaultOptionType[]  = [
    {
        label: 'Provinsi',
        value:  'provinsi'
    },
    {
        label: 'Created By',
        value: 'createdby'
    }
]

const IndexPage = (props: TPropsLocations): JSX.Element => {

    const [selectedRowKeys, setSelectedRowKeys] = useState<React.Key[]>([]);

    const queryParams = new URLSearchParams(window.location.search);

    const [filters, setFilters] = useState({
        search: queryParams.get("search"),
        filter: queryParams.get("filter"),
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

    const handleBulkDelete = () => {
        // TODO handle bulk Delete
    };

    const bulkActionMenu = (
        <Menu
            items={[
                {
                    label: <span onClick={handleBulkDelete}>Delete</span>,
                    key: "0",
                },
            ]}
        />
    );

    const handleFilterByRole = (filter: string) => {
        return setFilters({ ...filters, page: "1", filter });
    };

    const handleTableChange = (
        pagination: TablePaginationConfig,
        filterTable: Record<string, FilterValue>,
        sorter: SorterResult<TDataLocation>
    ) => {
        const sort = sorter.field?.toString();
        let order = "";
        if (sorter.order) {
            order = filters.order == "asc" ? "desc" : "asc";
        }
        setFilters({
            search: queryParams.get("search"),
            filter: queryParams.get("filter"),
            sort: sort || null,
            order,
            page: pagination.current?.toString() || "1",
            per_page: pagination.pageSize?.toString() || "10",
        });
    };

    const onDelete = (data: TDataLocation) => {
        Inertia.delete(`${EndpointRoute.DeleteLocation}/${data.id}`);
    };

    const columns: TableColumnsType<TDataLocation> = React.useMemo(()=> TableColumn.map((el) => el.key !== "action" ? el : {
        ...el,
        render: (_, record) => {
            return (
                <ActionButton
                    detailLink={`${Route.Locations}/${record.id}`}
                    updateLink={`${Route.UpdateLocation}/${record.id}`}
                    onDelete={() => onDelete(record)}
                />
            );
        },
    } ), []);

    return (
        <Main
            title="Wilayah"
            breadcrumbs={[
                { label: "Master Data", href: null },
                { label: "Wilayah", href: Route.Locations },
            ]}
        >
            <DataTable
                loading={false}
                columns={columns}
                data={DataDummy}
                selectedRowKeys={selectedRowKeys}
                onSelectedRowKeysChange={setSelectedRowKeys}
                filters={{
                    handleSearch,
                }}
                actions={{
                    bulkComponent: (
                        <BulkAction bulkActionMenu={bulkActionMenu} />
                    ),
                    createDataLink: Route.CreateLocation,
                    createDataText: 'Tambah Wilayah',
                    filterText: 'Filter',
                    onChangeFilter: handleFilterByRole,
                    optionsFilter,
                }}
                handleTableChange={handleTableChange}
            />
        </Main>
    );
};

export default IndexPage;
