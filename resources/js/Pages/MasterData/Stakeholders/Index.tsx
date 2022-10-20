import React, { useState } from "react";
import { TableColumnsType, Select } from "antd";
import { Inertia } from "@inertiajs/inertia";
import {
    FilterValue,
    SorterResult,
    TablePaginationConfig,
} from "antd/lib/table/interface";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { useDidUpdateEffect, useTableFilter } from "@/Utils/hooks";
import DataTable from "@/Components/DataTable/DataTable";
import {
    TableColumn,
    TDataStakeholder,
    TPropsStakeholders,
} from "@/Modules/Stakeholders";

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

    const handleOnSelectRow = (record: TDataStakeholder) => {
        Inertia.visit(`${Route.Stakeholders}/${record.id}`);
    };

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

    return (
        <Main
            title="Daftar Stakeholder"
            breadcrumbs={[
                { label: "Master Data", href: null },
                { label: "Daftar Stakeholder", href: null },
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
                actions={{
                    createDataLink: Route.CreateStakeholder,
                    createDataText: "Tambah Stakeholder",
                    hideFilter: true,
                    sync: true,
                    syncText: "Sync ke Sherma",
                    syncHandler: handleSyncToSherma,
                }}
                handleTableChange={implementFilterTable}
                extra={
                    <>
                        <Select
                            placeholder="Jabatan"
                            style={{ minWidth: "10rem" }}
                            allowClear={true}
                            value={filters.department}
                            onChange={handleFilterByDepartment}
                            options={props.departmentList}
                            onClear={() => {
                                setQueryParams({ department: null });
                            }}
                        />

                        <Select
                            placeholder="Direktorat"
                            style={{ minWidth: "10rem" }}
                            allowClear={true}
                            value={filters.directorate}
                            onChange={handleFilterByDirectorate}
                            options={props.directorateList}
                            onClear={() => {
                                setQueryParams({ directorate: null });
                            }}
                        />

                        <Select
                            placeholder="Divisi SCR"
                            style={{ minWidth: "10rem" }}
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
        </Main>
    );
};

export default IndexPage;
