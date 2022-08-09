import React from "react";
import { EndpointRoute, Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import {
    TDataTemplateForm,
    TPropsTemplateForms,
} from "@/Modules/TemplateForms";
import DataTable from "@/Components/DataTable/DataTable";
import { TableColumnsType, TablePaginationConfig, Tag } from "antd";
import ActionButton from "@/Components/DataTable/ActionButton";
import { Inertia } from "@inertiajs/inertia";
import { FilterValue, SorterResult } from "antd/lib/table/interface";
import { useDidUpdateEffect } from "@/Utils/hooks";

const Index = (props: TPropsTemplateForms): JSX.Element => {
    const { data } = props;
    const queryParams = new URLSearchParams(window.location.search);
    const [loading, setLoading] = React.useState(false);
    const [filters, setFilters] = React.useState({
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
        sorter: SorterResult<TDataTemplateForm>,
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
            {
                title: "Aksi",
                key: "action",
                render: (p, record) => {
                    return (
                        <ActionButton
                            detailLink={`${Route.Locations}/${record.id}`}
                            updateLink={`${Route.UpdateLocation}/${record.id}`}
                            onDelete={() => onDelete(record)}
                        />
                    );
                },
            },
        ],
        [],
    );

    const onDelete = (data: TDataTemplateForm) => {
        Inertia.delete(`${EndpointRoute.DeleteTemplateForm}/${data.id}`);
    };

    return (
        <Main
            title="Template Form"
            breadcrumbs={[
                { label: "Master Data", href: null },
                { label: "Template Form", href: Route.TemplateForm },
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
                    createDataLink: Route.CreateTemplateForm,
                    createDataText: "Tambah Template Form",
                    hideFilter: true,
                }}
                handleTableChange={handleTableChange}
            />
        </Main>
    );
};

export default Index;
