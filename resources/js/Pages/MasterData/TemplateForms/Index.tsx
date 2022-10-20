import DataTable from "@/Components/DataTable/DataTable";
import { Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import {
    TDataTemplateForm,
    TPropsTemplateForms
} from "@/Modules/TemplateForms";
import { useTableFilter } from "@/Utils/hooks";
import { Inertia } from "@inertiajs/inertia";
import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import { TableColumnsType, Tag } from "antd";
import React from "react";

const Index = (props: TPropsTemplateForms): JSX.Element => {
    const { data } = props;
    const { setQueryParams, implementFilterTable, status } =
        useTableFilter<TDataTemplateForm>();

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

    const handleSearch = (text: string) => {
        return setQueryParams({ page: "1", search: text });
    };

    const handleFilterByStatus = (id: string) => {
        return setQueryParams({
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
                loading={status.isFetching}
                columns={columns}
                data={data}
                enableRowSelection={false}
                filters={{
                    handleSearch,
                }}
                actions={{
                    filterText: "Status",
                    optionsFilter: statusFilterOptions,
                    onChangeFilter: handleFilterByStatus,
                    createDataLink: Route.CreateTemplateForm,
                    createDataText: "Tambah Template Form",
                }}
                handleTableChange={implementFilterTable}
                onSelectRow={handleOnSelectRow}
            />
        </Main>
    );
};

export default Index;
