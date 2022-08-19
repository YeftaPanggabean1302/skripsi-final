import React, { useState } from "react";
import { TableColumnsType } from "antd";
import { Inertia } from "@inertiajs/inertia";
import { SorterResult, TablePaginationConfig } from "antd/lib/table/interface";

import { EndpointRoute, Route } from "../../Enums/Route";
import { Main } from "../../Layouts/Main";
import { useDidUpdateEffect } from "../../Utils/hooks";
import DataTable from "../../Components/DataTable/DataTable";
import ActionButton from "../../Components/DataTable/ActionButton";

import {
    TDataProposal,
    TPropsProposals,
    TableColumn,
} from "../../Modules/Proposals/index";

const IndexPage = (props: TPropsProposals): JSX.Element => {
    const { data } = props;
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
        sorter: SorterResult<TDataProposal>,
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

    const onDelete = (data: TDataProposal) => {
        Inertia.delete(`${EndpointRoute.DeleteLocation}/${data.id}`);
    };

    const columns: TableColumnsType<TDataProposal> = React.useMemo(
        () =>
            TableColumn.map((el) =>
                el.key !== "action"
                    ? el
                    : {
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
                      },
            ),
        [],
    );

    return (
        <Main
            title="Proposal"
            breadcrumbs={[
                { label: "Daftar Proposal", href: null },
                // { label: "Wilayah", href: Route.Locations },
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
                    createDataLink: Route.CreateLocation,
                    createDataText: "Tambah Proposal",
                    hideFilter: true,
                }}
                handleTableChange={handleTableChange}
            />
        </Main>
    );
};

export default IndexPage;
