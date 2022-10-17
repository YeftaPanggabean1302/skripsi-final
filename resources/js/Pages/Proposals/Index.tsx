import React, { useMemo, useState } from "react";
import { Input, Select, TableColumnsType, Tag } from "antd";
import { Inertia } from "@inertiajs/inertia";
import {
    FilterValue,
    SorterResult,
    TablePaginationConfig,
} from "antd/lib/table/interface";
import { Main } from "@/Layouts/Main";
import { useDidUpdateEffect } from "@/Utils/hooks";
import DataTable from "@/Components/DataTable/DataTable";

import {
    TDataProposal,
    TPropsProposals,
    TableColumn,
    EProposalPhaseType,
} from "@/Modules/Proposals";
import { Route } from "@/Enums/Route";
import { toCapitalCase } from "@/Utils/string";
import { Permission } from "@/Enums/Permission";
import { checkPermission } from "@/Utils/utils";

const IndexPage = (props: TPropsProposals): JSX.Element => {
    const { data, proposal_phase_options, proposal_status_options } = props;
    const { permissions } = props.user.info.role;

    const isHasPermissionCreate = checkPermission(
        permissions,
        Permission.tambahProposal,
    );

    const queryParams = new URLSearchParams(window.location.search);
    const [filters, setFilters] = useState({
        search: queryParams.get("search"),
        sort: queryParams.get("sort"),
        order: queryParams.get("order") || "asc",
        page: queryParams.get("page") || "1",
        per_page: queryParams.get("per_page") || "10",
        phase: queryParams.get("phase"),
        status: queryParams.get("status"),
    });

    const getStatusByPhase = (record: TDataProposal) => {
        let status = "";
        if (record.phase === EProposalPhaseType.FSA) status = record.status_fsa;
        if (record.phase === EProposalPhaseType.SURVEY)
            status = record.status_survey;
        if (record.phase === EProposalPhaseType.ASSESSMENT)
            status = record.status_assessment;
        if (status === null && !record.is_draft) status = "Proses";
        if (status === null && record.is_draft) status = "Draft";
        // remove capitalize case phase except FSA
        const phase =
            record.phase === EProposalPhaseType.FSA
                ? record.phase
                : toCapitalCase(record.phase);
        return `${status}${status === undefined ? "" : " "}${
            !record.is_draft ? phase : ""
        }`;
    };

    const proposalStatusOptions = useMemo(() => {
        if (!filters.phase) return [];
        if (filters.phase !== "ASSESSMENT") {
            return proposal_status_options.filter(
                (status) => status.value !== "Masukan",
            );
        }
        return proposal_status_options;
    }, [filters.phase]);

    useDidUpdateEffect(() => {
        Inertia.visit(window.location.pathname, {
            data: filters,
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    }, [filters]);

    const handleSearch = (text: string) => {
        return setFilters((oldFilter) => ({
            ...oldFilter,
            page: "1",
            search: text,
        }));
    };

    const handleStatusFilter = (text: string) => {
        return setFilters((oldFilter) => ({
            ...oldFilter,
            page: "1",
            status: text,
        }));
    };

    const handlePhaseFilter = (text: string) => {
        return setFilters((oldFilter) => ({
            ...oldFilter,
            page: "1",
            phase: text,
        }));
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
                                      {getStatusByPhase(record)}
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
                    ...(isHasPermissionCreate
                        ? {
                              createDataLink: Route.CreateProposal,
                              createDataText: "Tambah Proposal",
                          }
                        : {}),
                    hideFilter: true,
                }}
                handleTableChange={handleTableChange}
                onSelectRow={handleOnSelectRow}
                extra={
                    <>
                        <Select
                            placeholder="Tahap"
                            style={{ minWidth: "10rem" }}
                            allowClear={true}
                            value={filters.phase}
                            onChange={handlePhaseFilter}
                            options={proposal_phase_options}
                            onClear={() => {
                                setFilters((oldFilter) => ({
                                    ...oldFilter,
                                    status: "",
                                }));
                            }}
                        />

                        <Select
                            placeholder="Status"
                            disabled={!filters.phase}
                            value={filters.status}
                            style={{ minWidth: "10rem" }}
                            allowClear={true}
                            onChange={handleStatusFilter}
                            options={proposalStatusOptions}
                        />
                    </>
                }
            />
        </Main>
    );
};

export default IndexPage;
