import React, { useState } from "react";
import { TableColumnsType, Tag } from "antd";
import { Inertia } from "@inertiajs/inertia";
import { SorterResult, TablePaginationConfig } from "antd/lib/table/interface";
import { Main } from "../../Layouts/Main";
import { useDidUpdateEffect } from "../../Utils/hooks";
import DataTable from "../../Components/DataTable/DataTable";

import {
    TDataProposal,
    TPropsProposals,
    TableColumn,
    TDataFormProposal,
    TDataProposalForm,
} from "../../Modules/Proposals/index";
import { Route } from "@/Enums/Route";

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

    const columns: TableColumnsType<TDataProposal> = React.useMemo(
        () =>
            TableColumn.map((el) =>
                el.key !== "status"
                    ? el
                    : {
                          ...el,
                          render: (p, record) => {
                              return (
                                  <Tag
                                      color={
                                          record.status == "Survey"
                                              ? `green`
                                              : "purple"
                                      }
                                  >
                                      {record.status}
                                  </Tag>
                              );
                          },
                      },
            ),
        [],
    );

    const handleOnSelectRow = (record: TDataProposal) => {
        Inertia.visit(`${Route.Proposals}/${record.id}`);
    };

    return (
        <Main
            title="Proposal"
            breadcrumbs={[{ label: "Daftar Proposal", href: null }]}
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
                    filterText: "Status",
                    createDataLink: Route.CreateProposal,
                    createDataText: "Tambah Proposal",
                    hideFilter: true,
                }}
                handleTableChange={handleTableChange}
                onSelectRow={handleOnSelectRow}
            />
        </Main>
    );
};

export default IndexPage;
