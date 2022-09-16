import DataTable from "@/Components/DataTable/DataTable";
import { Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import {
    TDataTemplateForm,
    TPropsTemplateForms
} from "@/Modules/TemplateForms";
import { useDidUpdateEffect } from "@/Utils/hooks";
import { Inertia } from "@inertiajs/inertia";
import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import { TableColumnsType, TablePaginationConfig, Tag } from "antd";
import { FilterValue, SorterResult } from "antd/lib/table/interface";
import React from "react";

const Index = (props: TPropsTemplateForms): JSX.Element => {
    const { data } = props;
    const queryParams = new URLSearchParams(window.location.search);
    const [loading, setLoading] = React.useState(false);
    const [filters, setFilters] = React.useState({
        search: queryParams.get("search"),
        is_active: queryParams.get("is_active"),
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
            onBefore: () => {
                setLoading(true);
            },
            onFinish: () => {
                setLoading(false);
            },
        });
    }, [filters]);

    const handleSearch = (text: string) => {
        return setFilters({ ...filters, page: "1", search: text });
    };

    const handleTableChange = (
        pagination: TablePaginationConfig,
        filterTable: Record<string, FilterValue>,
        sorter: SorterResult<TDataTemplateForm>
    ) => {
        const sort = sorter.field?.toString();
        let order = "";
        if (sorter.order) {
            order = filters.order == "asc" ? "desc" : "asc";
        }
        setFilters({
            search: queryParams.get("search"),
            is_active: queryParams.get("is_active"),
            sort: sort || null,
            order,
            page: pagination.current?.toString() || "1",
            per_page: pagination.pageSize?.toString() || "10",
        });
    };

    const columns: TableColumnsType<TDataTemplateForm> = React.useMemo(
        () => [
            {
                title: "Nama Template",
                key: "name",
                dataIndex: "name",
                sorter: true,
            },
            {
                title: "Versi",
                key: "revision",
                dataIndex: "revision",
                sorter: false,
            },
            {
                title: "Lampiran",
                key: "last_revision_file",
                dataIndex: "last_revision_file",
                sorter: false,
            },
            {
                title: "Status",
                key: "is_active",
                dataIndex: "is_active",
                sorter: false,
                render: (p, record) => {
                    return (
                        <Tag color={record.is_active ? `green` : `red`}>
                            {record.is_active ? "Aktif" : "Tidak Aktif"}
                        </Tag>
                    );
                },
            },
        ],
        []
    );

    const handleOnSelectRow = (record: TDataTemplateForm) => {
        Inertia.visit(`${Route.TemplateForm}/${record.id}`);
    };

    const statusFilterOptions = React.useMemo<SelectOption[]>(() => {
        return [
            {
                label: 'Aktif',
                value: 'true',
            },
            {
                label: 'Tidak Aktif',
                value: 'false',
            },
        ];
    }, []);

    const handleFilterByStatus = (id: string) => {
        return setFilters({
            ...filters,
            page: "1", 
            is_active: id, 
        });
    };

    return (
        <Main
            title="Template Form"
            breadcrumbs={[
                { label: "Master Data", href: null },
                { label: "Daftar Template Form", href: Route.TemplateForm },
            ]}
        >
            <DataTable
                loading={loading}
                columns={columns}
                data={data}
                enableRowSelection={false}
                filters={{
                    handleSearch,
                }}
                actions={{
                    filterText: "Filter By",
                    optionsFilter: statusFilterOptions,
                    onChangeFilter: handleFilterByStatus,
                    createDataLink: Route.CreateTemplateForm,
                    createDataText: "Tambah Template Form",
                }}
                handleTableChange={handleTableChange}
                onSelectRow={handleOnSelectRow}
            />
        </Main>
    );
};

export default Index;
