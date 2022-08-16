import { Inertia } from "@inertiajs/inertia";
import { TableColumnsType, Tag, Typography } from "antd";
import { SorterResult, TablePaginationConfig } from "antd/lib/table/interface";
import React, { useState } from "react";

import DataTable from "../../../Components/DataTable/DataTable";
import { Route } from "../../../Enums/Route";
import { Main } from "../../../Layouts/Main";
import { useDidUpdateEffect } from "../../../Utils/hooks";

import HeaderTitle from "../../../Components/Text/HeaderTitle";
import {
    TDataSupportDocument,
    TPropsSupportDocuments,
} from "../../../Modules/SupportDocument/index";

const SupportDocumentsPage = ({
    data,
}: TPropsSupportDocuments): JSX.Element => {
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
        sorter: SorterResult<TDataSupportDocument>,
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
            },
            {
                title: "Status",
                dataIndex: "status",
                key: "is_active",
                sorter: true,
                render: (_, record) => (
                    <Tag color={record.is_active ? "green" : "red"}>
                        {record.is_active ? "Active" : "Not Active"}
                    </Tag>
                ),
            },
        ],
        [],
    );

    const handleOnSelectRow = (record: TDataSupportDocument) => {
        Inertia.visit(`${Route.SupportDocument}/${record.id}`);
    };

    return (
        <Main
            title="Daftar Dokumen Pendukung"
            breadcrumbs={[
                { label: "Home", href: null },
                {
                    label: "Daftar Dokumen Pendukung",
                    href: Route.SupportDocument,
                },
            ]}
        >
            <HeaderTitle title=" Daftar Dokumen Pendukung" />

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
                    createDataLink: Route.CreateSupportDocument,
                    createDataText: "Tambah Dokumen Pendukung",
                    hideFilter: true,
                }}
                handleTableChange={handleTableChange}
            />
        </Main>
    );
};

export default SupportDocumentsPage;
