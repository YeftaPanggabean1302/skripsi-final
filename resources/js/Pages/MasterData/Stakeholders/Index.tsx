import React, { useState } from "react";
import { TableColumnsType } from "antd";
import { Inertia } from "@inertiajs/inertia";
import {
    FilterValue,
    SorterResult,
    TablePaginationConfig,
} from "antd/lib/table/interface";
import {EndpointRoute, Route} from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { useDidUpdateEffect } from "@/Utils/hooks";
import DataTable from "../../../Components/DataTable/DataTable";
import {
    TableColumn,
    TDataStakeholder,
    TPropsStakeholders,
} from "@/Modules/Stakeholders";

const IndexPage = ({ data }: TPropsStakeholders): JSX.Element => {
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

    return (
        <Main
            title="Stakeholder"
            breadcrumbs={[
                { label: "Master Data", href: null },
                { label: "Stakeholder", href: Route.Stakeholders },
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
            />
        </Main>
    );
};

export default IndexPage;
