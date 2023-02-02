import React from "react";
import { TableColumnsType } from "antd";
import { Inertia } from "@inertiajs/inertia";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { useTableFilter } from "@/Utils/hooks";
import DataTable from "@/Components/DataTable/DataTable";
import {
    TableColumn,
    TDataStakeholder,
    TPropsStakeholders,
} from "@/Modules/Stakeholders";
import SelectFilter from "@/Components/Form/Inputs/SelectFilter";
import MainContent from "@/Components/Container/MainContent";
import { checkPermission } from "@/Utils/utils";
import { Permission } from "@/Enums/Permission";

const IndexPage = (props: TPropsStakeholders): JSX.Element => {
    const { data } = props;

    const { setQueryParams, implementFilterTable, filters } =
        useTableFilter<TDataStakeholder>();

    const handleSearch = (text: string) => {
        return setQueryParams({ page: "1", search: text });
    };

    const columns: TableColumnsType<TDataStakeholder> = React.useMemo(
        () => TableColumn,
        [],
    );

    const handleSyncToSherma = async () => {
        Inertia.post(`${EndpointRoute.SyncStakeholder}`);
    };

    const handleFilterByDepartment = (department: string) => {
        return setQueryParams({
            page: "1",
            department,
        });
    };

    const handleFilterByDirectorate = (directorate: string) => {
        return setQueryParams({
            page: "1",
            directorate,
        });
    };

    const handleFilterBySCRDivision = (scrDivision: string) => {
        return setQueryParams({
            page: "1",
            scr_division: scrDivision,
        });
    };

    const isHasPermissionCreateStakeholder = checkPermission(
        props.user.info.role.permissions,
        Permission.tambahStakeholder,
    );

    return (
        <Main title="Daftar Stakeholder">
            <MainContent
                breadcrumbs={[
                    { label: "Master Data", href: null },
                    { label: "Daftar Stakeholder", href: Route.Stakeholders },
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
                        ...(isHasPermissionCreateStakeholder && {
                            createDataLink: Route.CreateStakeholder,
                            createDataText: "Tambah Stakeholder",
                        }),
                        hideFilter: true,
                        sync: true,
                        syncText: "Sync ke Sherma",
                        syncHandler: handleSyncToSherma,
                    }}
                    handleTableChange={implementFilterTable}
                    extra={
                        <>
                            <SelectFilter
                                filterText="Jabatan"
                                allowClear={true}
                                value={filters.department}
                                onChange={handleFilterByDepartment}
                                options={props.departmentList}
                                onClear={() => {
                                    setQueryParams({ department: null });
                                }}
                            />

                            <SelectFilter
                                filterText="Direktorat"
                                allowClear={true}
                                value={filters.directorate}
                                onChange={handleFilterByDirectorate}
                                options={props.directorateList}
                                onClear={() => {
                                    setQueryParams({ directorate: null });
                                }}
                            />

                            <SelectFilter
                                filterText="Divisi SCR"
                                allowClear={true}
                                value={filters.scr_division}
                                onChange={handleFilterBySCRDivision}
                                options={props.scrDivisionList}
                                onClear={() => {
                                    setQueryParams({ scr_division: null });
                                }}
                            />
                        </>
                    }
                />
            </MainContent>
        </Main>
    );
};

export default IndexPage;
