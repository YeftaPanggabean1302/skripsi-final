import React, { useState } from "react";
import { Input, Select, TableColumnsType, Tag } from "antd";
import { Inertia } from "@inertiajs/inertia";
import {FilterValue, SorterResult, TablePaginationConfig} from "antd/lib/table/interface";
import { Main } from "@/Layouts/Main";
import { useDidUpdateEffect } from "@/Utils/hooks";
import DataTable from "../../Components/DataTable/DataTable";

import {
    TDataProposal,
    TPropsProposals,
    TableColumn,
} from "@/Modules/Proposals";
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
        filterTable: Record<string, FilterValue>,
        sorter: SorterResult<TDataProposal>,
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
                                          record.is_rejected ? "red" : "blue"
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
                extra={
                    <>
                        <Input
                            placeholder="Stakeholder"
                            style={{ minWidth: "10rem" }}
                            allowClear={true}
                            onChange={() => null}
                        />
                        <Input
                            placeholder="Pengusul"
                            style={{ minWidth: "10rem" }}
                            allowClear={true}
                            onChange={() => null}
                        />
                        <Input
                            placeholder="Wilayah"
                            style={{ minWidth: "10rem" }}
                            allowClear={true}
                            onChange={() => null}
                        />
                        <Select
                            placeholder="Status"
                            style={{ minWidth: "10rem" }}
                            allowClear={true}
                            onChange={() => null}
                            options={[]}
                        />
                    </>
                }
            />
        </Main>
    );
};

export default IndexPage;
