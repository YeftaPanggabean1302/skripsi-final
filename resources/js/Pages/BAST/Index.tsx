import React, { useState } from "react";
import { Input, Select, TableColumnsType, Tag } from "antd";
import { Inertia } from "@inertiajs/inertia";
import { SorterResult, TablePaginationConfig } from "antd/lib/table/interface";
import { Main } from "../../Layouts/Main";
import { useDidUpdateEffect } from "../../Utils/hooks";
import DataTable from "../../Components/DataTable/DataTable";

import {
    TDataLegalReview,
    TPropsLegalReview,
    TableColumn,
} from "../../Modules/LegalReview/index";
import { Route } from "@/Enums/Route";

const IndexPage = (props: TPropsLegalReview): JSX.Element => {
    // const { data } = props;
    const queryParams = new URLSearchParams(window.location.search);
    const [filters, setFilters] = useState({
        search: queryParams.get("search"),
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

    const handleTableChange = (
        pagination: TablePaginationConfig,
        sorter: SorterResult<TDataLegalReview>,
    ) => {
        const sort = sorter.field?.toString();
        let order = "";
        if (sorter.order) {
            order = filters.order == "asc" ? "desc" : "asc";
        }
        setFilters({
            search: queryParams.get("search"),
            sort: sort || null,
            order,
            page: pagination.current?.toString() || "1",
            per_page: pagination.pageSize?.toString() || "10",
        });
    };

    const columns: TableColumnsType<TDataLegalReview> = React.useMemo(
        () =>
            TableColumn.map((el) =>
                el.key !== "status"
                    ? el
                    : {
                          ...el,
                          render: (p, record) => {
                              return <Tag>{record.status}</Tag>;
                          },
                      },
            ),
        [],
    );

    const handleOnSelectRow = (record: TDataLegalReview) => {
        Inertia.visit(`${Route.Proposals}/${record.id}`);
    };

    return (
        <Main
            title="Daftar Berita Acara Serah Terima"
            breadcrumbs={[
                { label: "Dashboard", href: Route.Dashboard },
                { label: "Daftar BAST", href: null },
            ]}
        >
            <DataTable
                loading={false}
                columns={columns}
                // TODO: need to replace with real data
                // data={data}
                data={{
                    items: [],
                    meta: { totalPage: 0, page: 0, perPage: 0, total: 0 },
                }}
                enableRowSelection={false}
                filters={{
                    handleSearch,
                }}
                actions={{
                    filterText: "Filter",
                    optionsFilter: [],
                    onChangeFilter: () => null,
                    // TODO: need handle permission
                    ...(true && {
                        createDataText: "Tambah BAST",
                        createDataLink: Route.CreateBAST,
                    }),
                }}
                handleTableChange={handleTableChange}
                onSelectRow={handleOnSelectRow}
            />
        </Main>
    );
};

export default IndexPage;
