import React, { useState } from "react";
import { TableColumnsType, Tag } from "antd";
import { Inertia } from "@inertiajs/inertia";
import {
    SorterResult,
    FilterValue,
    TablePaginationConfig,
} from "antd/lib/table/interface";

import { EndpointRoute, Route } from "../../../Enums/Route";
import { Main } from "../../../Layouts/Main";
import { useDidUpdateEffect } from "../../../Utils/hooks";
import DataTable from "../../../Components/DataTable/DataTable";
import ActionButton from "../../../Components/DataTable/ActionButton";

import { TPropsSectors, TDataSector, TableColumn } from "../../../Modules/Sectors";
import { MoneyFormatter } from "@/Utils/utils";

const DummyYears = [
    {
        label: 2020,
        value: 2020,
    },
    {
        label: 2021,
        value: 2021,
    },
    {
        label: 2022,
        value: 2022,
    },
]

const IndexPage = (props: TPropsSectors): JSX.Element => {
    const {data} = props;
    const [loading, setLoading] = React.useState(false);
    const queryParams = new URLSearchParams(window.location.search);
    const [filters, setFilters] = useState({
        search: queryParams.get("search"),
        sort: queryParams.get("sort"),
        year: queryParams.get("year") || new Date().getFullYear(),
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
            onBefore: () => {
                setLoading(true);
            },
            onFinish: () => {
                setLoading(false);
            },
        });
    }, [filters]);

    const handleSearch = (text: string) => {
        return setFilters({ ...filters, page: "1", search: text });
    };

    const handleTableChange = (
        pagination: TablePaginationConfig,
        filterTable: Record<string, FilterValue>,
        sorter: SorterResult<TDataSector>,
    ) => {
        const sort = sorter.field?.toString();
        let order = "";
        if (sorter.order) {
            order = filters.order === "asc" ? "desc" : "asc";
        }
        setFilters({
            search: queryParams.get("search"),
            sort: sort || null,
            order,
            page: pagination.current?.toString() || "1",
            per_page: pagination.pageSize?.toString() || "10", 
            year: queryParams.get("year") || new Date().getFullYear(),
        });
    };

    const onDelete = (data: TDataSector) => {
        Inertia.delete(`${EndpointRoute.DeleteSector}/${data.id}`);
    };

    const columns: TableColumnsType<TDataSector> = React.useMemo(()=> TableColumn.map((el) => {
        if (el.key === "action") {
            return {
                ...el,
                render: (_, record) => {
                    return (
                        <ActionButton
                            detailLink={`${Route.Sectors}/${record.id}`}
                            updateLink={`${Route.UpdateSector}/${record.id}`}
                            onDelete={() => onDelete(record)}
                        />
                    );
                },
            };
        }

        if (el.key === "budget_amount") {
            return {
                ...el,
                render: (p, record) => {
                    return MoneyFormatter.format(record.budget_amount);
                },
            };
        }

        if (el.key === "is_active") {
            return {
                ...el,
                render: (p, record) => {
                    return (
                        <Tag color={record.is_active ? `green` : `red`}>
                            {record.is_active ? "Aktif" : "Tidak Aktif"}
                        </Tag>
                    );
                },
            };
        }

        return el;
    }), []);

    const handleFilterByYear = (year: string) => {
        return setFilters({ ...filters, page: "1", year  });
    };

    return (
        <Main
            title="Sektor"
            breadcrumbs={[
                { label: "Master Data", href: null },
                { label: "Sektor", href: Route.Sectors },
            ]}
        >
            <DataTable
                loading={loading}
                columns={columns}
                data={data}
                enableRowSelection={false}
                filters={{
                    handleSearch,
                }}
                actions={{
                    filterText: 'Tahun',
                    optionsFilter: DummyYears,
                    onChangeFilter: handleFilterByYear,
                    createDataLink: Route.CreateSector,
                    createDataText: 'Tambah Sektor',
                    hideFilter: false
                }}
                handleTableChange={handleTableChange}
            />
        </Main>
    );
};

export default IndexPage;
