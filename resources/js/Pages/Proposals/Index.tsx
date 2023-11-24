import React from "react";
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

    const getStatus = (record: TDataProposal): string => {
        if (record.is_draft) {
            return "Draft";
        }

        switch (record.phase) {
            case EProposalPhaseType.FSA:
                return record.status_fsa ?? "Proses";

            case EProposalPhaseType.SURVEY:
                return record.status_survey ?? "Proses";

            case EProposalPhaseType.ASSESSMENT:
                return record.status_assessment ?? "Proses";

            case EProposalPhaseType.DONE:
                return EProposalStatus.Done;

            default:
                return "Draft";
        }
    };

    const getPhase = (record: TDataProposal) => {
        if (record.is_draft) {
            return "Proposal";
        }

        if (record.phase) {
            if (record.phase === EProposalPhaseType.FSA) {
                return record.phase;
            } else if (record.phase === EProposalPhaseType.DONE) {
                return "";
            } else {
                return !record.is_draft ? toCapitalCase(record.phase) : "";
            }
        }
    };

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
                        </>
                    }
                />
            </MainContent>
        </Main>
    );
};

export default IndexPage;
