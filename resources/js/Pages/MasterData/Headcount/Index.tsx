import React, { useState } from "react";
import { TableColumnsType } from "antd";
import { Inertia } from "@inertiajs/inertia";
import { SorterResult, TablePaginationConfig } from "antd/lib/table/interface";
import { Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { useDidUpdateEffect } from "@/Utils/hooks";
import DataTable from "../../../Components/DataTable/DataTable";
import {
    TPropsHeadcounts,
    TDataHeadcountDisplay,
    TableColumn,
} from "@/Modules/Headcount";
import { MoneyFormatter } from "@/Utils/utils";

const IndexPage = (props: TPropsHeadcounts): JSX.Element => {
    const { data } = props;
    const queryParams = new URLSearchParams(window.location.search);
    const [filters, setFilters] = useState({
        search: queryParams.get("search"),
        sort: queryParams.get("sort"),
        year: queryParams.get("year"),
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
        sorter: SorterResult<TDataHeadcountDisplay>,
    ) => {
        const sort = sorter.field?.toString();
        let order = "";
        if (sorter.order) {
            order = filters.order === "asc" ? "desc" : "asc";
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

    const columns: TableColumnsType<TDataHeadcountDisplay> = React.useMemo(
        () =>
            TableColumn.map((el) => {
                if (el.key === "budget") {
                    return {
                        ...el,
                        render: (p, record) => {
                            return MoneyFormatter.format(record.budget);
                        },
                    };
                }

                if (el.key === "status") {
                    return {
                        ...el,
                        render: (p, record) => {
                            return +record.year === new Date().getFullYear()
                                ? "Active"
                                : "Expired";
                        },
                    };
                }

                return el;
            }),
        [],
    );

    const handleOnSelectRow = (record: TDataHeadcountDisplay) => {
        Inertia.visit(`${Route.Headcounts}/${record.id}`);
    };

    return (
        <Main
            title="Headcount"
            breadcrumbs={[
                { label: "Dashboard", href: Route.Dashboard },
                { label: "Daftar Headcount", href: null },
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
                handleTableChange={handleTableChange}
                actions={{
                    createDataLink: Route.CreateHeadcount,
                    createDataText: "Tambah Headcount",
                    hideFilter: true,
                }}
            />
        </Main>
    );
};

export default IndexPage;
