import DataTable from "@/Components/DataTable/DataTable";
import { Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { PKSStatus, TDataPKS, TPropsPKS } from "@/Modules/PKS";
import { useDidUpdateEffect } from "@/Utils/hooks";
import { Inertia } from "@inertiajs/inertia";
import { TableColumnsType, Tag, Typography } from "antd";
import { SorterResult, TablePaginationConfig } from "antd/lib/table/interface";
import React, { useState } from "react";

const PKS = (props: TPropsPKS): JSX.Element => {
    const { data } = props;
    const queryParams = new URLSearchParams(window.location.search);
    const [filters, setFilters] = useState({
        search: queryParams.get("search"),
        sort: queryParams.get("sort"),
        order: queryParams.get("order") || "asc",
        page: queryParams.get("page") || "1",
        per_page: queryParams.get("per_page") || "10",
    });

    const handleOnSelectRow = (record: TDataPKS) => {
        Inertia.visit(`${Route.PKS}/${record.id}`);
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
        return setFilters({ ...filters, page: "1", search: text });
    };

    const handleTableChange = (
        pagination: TablePaginationConfig,
        sorter: SorterResult<TDataPKS>,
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

    const getStatusFPKKColor = (status: string) => {
        switch (status) {
            case PKSStatus.DraftPKS:
                return "red";
            case PKSStatus.ApprovePKS ||
                PKSStatus.DraftLRPKS ||
                PKSStatus.LRApprovePKS:
                return "green";
            case PKSStatus.FeedbackPKS:
                return "yellow";
            default:
                return undefined;
        }
    };

    const columns: TableColumnsType<TDataPKS> = React.useMemo(
        () => [
            {
                title: "Nomor PKS",
                key: "pks_number",
                dataIndex: "pks_number",
                sorter: true,
                render: (_, record) => (
                    <Typography.Text>
                        {record.pks_number || "-"}
                    </Typography.Text>
                ),
            },
            {
                title: "Judul Proposal",
                key: "title",
                dataIndex: "title",
                sorter: true,
            },
            {
                title: "Penerima Bantuan",
                key: "beneficiary",
                dataIndex: "beneficiary",
                sorter: true,
            },
            {
                title: "Lampiran PKS",
                key: "attachment",
                dataIndex: "attachment",
                sorter: true,
                render: (_, record) => (
                    <Typography.Text
                        italic
                        style={{
                            color: "#01058A",
                        }}
                    >
                        {record.attachment || "-"}
                    </Typography.Text>
                ),
            },
            {
                title: "Status",
                key: "status",
                dataIndex: "status",
                sorter: false,
                render: (_, record) => (
                    <Tag color={getStatusFPKKColor(record.status)}>
                        {record.status}
                    </Tag>
                ),
            },
        ],
        [],
    );

    return (
        <Main
            title="Daftar Perjanjian Kerjasama (PKS)"
            breadcrumbs={[
                { label: "Daftar Perjanjian Kerjasama (PKS)", href: Route.PKS },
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
                    filterText: "Filter By",
                    createDataLink: Route.CreatePKS,
                    createDataText: "Tambah FPKK",
                }}
                onSelectRow={handleOnSelectRow}
                handleTableChange={handleTableChange}
            />
        </Main>
    );
};

export default PKS;
