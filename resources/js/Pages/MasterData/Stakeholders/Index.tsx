import React, { useState } from "react";
import { TableColumnsType, Select } from "antd";
import { Inertia } from "@inertiajs/inertia";
import {
    FilterValue,
    SorterResult,
    TablePaginationConfig,
} from "antd/lib/table/interface";
import {EndpointRoute, Route} from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { useDidUpdateEffect } from "@/Utils/hooks";
import DataTable from "@/Components/DataTable/DataTable";
import {
    TableColumn,
    TDataStakeholder,
    TPropsStakeholders,
} from "@/Modules/Stakeholders";

const IndexPage = (props: TPropsStakeholders): JSX.Element => {
    console.log(props);
    const { data } = props;
    const queryParams = new URLSearchParams(window.location.search);
    const [filters, setFilters] = useState({
        search: queryParams.get("search"),
        department : queryParams.get("department"),
        directorate : queryParams.get("directorate"),
        scr_division : queryParams.get("scr_division"),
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
        sorter: SorterResult<TDataStakeholder>,
    ) => {
        const sort = sorter.field?.toString();
        let order = "";
        if (sorter.order) {
            order = filters.order == "asc" ? "desc" : "asc";
        }
        setFilters({
            ...filters,
            search: queryParams.get("search"),
            department : queryParams.get("department"),
            directorate : queryParams.get("directorate"),
            scr_division : queryParams.get("scr_division"),
            sort: sort || null,
            order,
            page: pagination.current?.toString() || "1",
            per_page: pagination.pageSize?.toString() || "10",
        });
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
        return setFilters({
            ...filters,
            page: "1", 
            department, 
        });
    };

    const handleFilterByDirectorate = (directorate: string) => {
        return setFilters({
            ...filters,
            page: "1", 
            directorate, 
        });
    };

    const handleFilterBySCRDivision = (scrDivision: string) => {
        return setFilters({
            ...filters,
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
                handleTableChange={handleTableChange}
                extra={
                    <>
                        <Select
                            placeholder="Jabatan"
                            style={{ minWidth: "10rem" }}
                            allowClear={true}
                            value={filters.department}
                            onChange={handleFilterByDepartment}
                            // options={props.departmentList}
                            onClear={() => {
                                setFilters((oldFilter) => ({
                                    ...oldFilter,
                                    department: "",
                                }));
                            }}
                        />

                        <Select
                            placeholder="Direktorat"
                            style={{ minWidth: "10rem" }}
                            allowClear={true}
                            value={filters.directorate}
                            onChange={handleFilterByDirectorate}
                            // options={props.directorateList}
                            onClear={() => {
                                setFilters((oldFilter) => ({
                                    ...oldFilter,
                                    directorate: "",
                                }));
                            }}
                        />

                        <Select
                            placeholder="Divisi SCR"
                            style={{ minWidth: "10rem" }}
                            allowClear={true}
                            value={filters.scr_division}
                            onChange={handleFilterBySCRDivision}
                            // options={props.scrDivisionList}
                            onClear={() => {
                                setFilters((oldFilter) => ({
                                    ...oldFilter,
                                    scr_division: "",
                                }));
                            }}
                        />
                    </>
                }
            />
        </Main>
    );
};

export default IndexPage;
