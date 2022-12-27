import React, { useMemo } from "react";
import { TableColumnsType, Tag } from "antd";
import { Inertia } from "@inertiajs/inertia";
import { Main } from "@/Layouts/Main";
import { useDidUpdateEffect, useTableFilter } from "@/Utils/hooks";
import DataTable from "@/Components/DataTable/DataTable";

import {
    TDataProposal,
    TPropsProposals,
    TableColumn,
    EProposalPhaseType,
    EProposalStatus,
    filterStatusOptions,
    filterPhaseOptions,
} from "@/Modules/Proposals";
import { Route } from "@/Enums/Route";
import { toCapitalCase } from "@/Utils/string";
import { Permission } from "@/Enums/Permission";
import { checkPermission } from "@/Utils/utils";
import SelectFilter from "@/Components/Form/Inputs/SelectFilter";
import { statusProposalColors } from "@/Modules/Proposals/Data/Status";
import MainContent from "@/Components/Container/MainContent";

const IndexPage = (props: TPropsProposals): JSX.Element => {
    const { data } = props;
    const { permissions } = props.user.info.role;

    const { setQueryParams, implementFilterTable, filters } =
        useTableFilter<TDataProposal>();

    const isHasPermissionCreate = checkPermission(
        permissions,
        Permission.tambahProposal,
    );

    const getStatus = (record: TDataProposal): EProposalStatus => {
        let status = undefined;
        if (record.phase === EProposalPhaseType.FSA) status = record.status_fsa;
        if (record.phase === EProposalPhaseType.SURVEY)
            status = record.status_survey;
        if (record.phase === EProposalPhaseType.ASSESSMENT)
            status = record.status_assessment;
        if (record.phase === EProposalPhaseType.DONE)
            status = EProposalStatus.Done;
        if (status === null && !record.is_draft) status = "Proses";
        if (status === null && record.is_draft) status = "Draft";
        return status;
    };

    const getPhase = (record: TDataProposal) => {
        const phase =
            record.phase === EProposalPhaseType.FSA
                ? record.phase
                : toCapitalCase(record.phase);

        if (record.phase === EProposalPhaseType.DONE) return "";
        return !record.is_draft ? phase : "";
    };

    const proposalStatusOptions = useMemo(() => {
        if (!filters.phase) return [];
        if (filters.phase !== "ASSESSMENT") {
            return filterStatusOptions.filter(
                (status) => status.value !== "Masukan",
            );
        }
        return filterStatusOptions;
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
        return setQueryParams({
            page: "1",
            search: text,
        });
    };

    const handleStatusFilter = (text: string) => {
        return setQueryParams({
            page: "1",
            status: text,
        });
    };

    const handlePhaseFilter = (text: string) => {
        return setQueryParams({
            page: "1",
            phase: text,
            ...(text ? {} : { status: undefined }),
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
                                          statusProposalColors[
                                              getStatus(record)
                                          ]
                                      }
                                  >
                                      {getStatus(record)} {getPhase(record)}
                                  </Tag>
                              );
                          },
                      },
            ),
        [],
    );

    return (
        <Main title="Proposal">
            <MainContent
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
                    handleTableChange={implementFilterTable}
                    extra={
                        <>
                            <SelectFilter
                                filterText="Tahap"
                                allowClear={true}
                                value={filters.phase}
                                onChange={handlePhaseFilter}
                                options={filterPhaseOptions}
                            />

                            <SelectFilter
                                filterText="Status"
                                disabled={!filters.phase}
                                value={filters.status}
                                allowClear={true}
                                onChange={handleStatusFilter}
                                options={proposalStatusOptions}
                            />
                        </>
                    }
                />
            </MainContent>
        </Main>
    );
};

export default IndexPage;
