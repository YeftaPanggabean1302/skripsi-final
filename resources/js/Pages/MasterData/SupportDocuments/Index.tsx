import { Inertia } from "@inertiajs/inertia";
import { TableColumnsType, Tag, Typography } from "antd";
import React from "react";

import DataTable from "@/Components/DataTable/DataTable";
import { Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { useTableFilter } from "@/Utils/hooks";

import {
    TDataSupportDocument,
    TPropsSupportDocuments,
} from "@/Modules/SupportDocument/index";
import { SelectOption } from "@/Components/Form/Inputs/SelectInput";

const SupportDocumentsPage = ({
    data,
    moduleOptions,
}: TPropsSupportDocuments): JSX.Element => {
    const { setQueryParams, implementFilterTable } =
        useTableFilter<TDataSupportDocument>();

    const columns: TableColumnsType<TDataSupportDocument> = React.useMemo(
        () => [
            {
                title: "No",
                key: "no",
                render: (_, record, index) => (
                    <Typography.Text>{index + 1}</Typography.Text>
                ),
            },
            {
                title: "Nama Dokumen Pendukung",
                dataIndex: "name",
                key: "name",
                sorter: true,
            },
            {
                title: "Module",
                dataIndex: "module",
                key: "module",
                sorter: true,
            },
            {
                title: "Tipe Dokumen",
                dataIndex: "document_types",
                key: "document_types",
                sorter: true,
                render: (_, record) => (
                    <Tag color={record.is_active ? "green" : "red"}>
                        {record.is_active ? "Active" : "Not Active"}
                    </Tag>
                ),
            },
            {
                title: "Status",
                dataIndex: "status",
                key: "is_active",
                render: (_, record) => (
                    <Typography.Text>
                        {record.document_types.split(",").join(", ")}
                    </Typography.Text>
                ),
            },
        ],
        [],
    );

    const handleOnSelectRow = (record: TDataSupportDocument) => {
        Inertia.visit(`${Route.SupportDocument}/${record.id}`);
    };

    const moduleFilterOptions = React.useMemo<SelectOption[]>(() => {
        return moduleOptions.map((module) => {
            return {
                label: module,
                value: module,
            };
        });
    }, []);

    const handleSearch = (text: string) => {
        return setQueryParams({ page: "1", search: text });
    };

    const handleFilterByModule = (id: string) => {
        return setQueryParams({ page: "1", module: id });
    };

    return (
        <Main
            title="Daftar Dokumen Pendukung"
            breadcrumbs={[
                { label: "Master Data", href: null },
                {
                    label: "Daftar Dokumen Pendukung",
                    href: Route.SupportDocument,
                },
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
                onSelectRow={handleOnSelectRow}
                actions={{
                    filterText: "Filter By",
                    optionsFilter: moduleFilterOptions,
                    onChangeFilter: handleFilterByModule,
                    createDataLink: Route.CreateSupportDocument,
                    createDataText: "Tambah Dokumen Pendukung",
                }}
                handleTableChange={implementFilterTable}
            />
        </Main>
    );
};

export default SupportDocumentsPage;
