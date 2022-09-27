import { Inertia } from "@inertiajs/inertia";
import { TableColumnsType, Tag, Typography } from "antd";
import { SorterResult, TablePaginationConfig } from "antd/lib/table/interface";
import React, { useState } from "react";
import DataTable from "@/Components/DataTable/DataTable";
import { Main } from "@/Layouts/Main";
import { useDidUpdateEffect } from "@/Utils/hooks";

import { Route } from "@/Enums/Route";

import { SPMStatus, TDataSPM, TPropsSPM } from "@/Modules/SPM";

const IndexPage = (props: TPropsSPM): JSX.Element => {
    // const { data } = props;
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
        sorter: SorterResult<TDataSPM>,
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

    const getStatusSPMColor = (status: string) => {
        switch (status) {
            case SPMStatus.DraftSPM:
                return "red";
            case SPMStatus.FeedbackSPM:
                return "orange";
            case SPMStatus.ApproveSPM:
                return "green";
            default:
                return undefined;
        }
    };

    const columns: TableColumnsType<TDataSPM> = React.useMemo(
        () => [
            {
                title: "Nomor SPM",
                key: "spm_number",
                dataIndex: "spm_number",
                sorter: true,
                render: (_, record) => (
                    <Typography.Text>
                        {record.spm_number || "-"}
                    </Typography.Text>
                ),
            },
            {
                title: "Penerima Bantuan",
                key: "beneficiary_name",
                dataIndex: "beneficiary_name",
                sorter: true,
                render: (_, record) => (
                    <Typography.Text>
                        {record?.beneficiary_name}
                    </Typography.Text>
                ),
            },
            {
                title: "Jumlah Bantuan",
                key: "beneficiary_total",
                dataIndex: "beneficiary_total",
                sorter: true,
                render: (_, record) => (
                    <Typography.Text>
                        {record?.beneficiary_total}
                    </Typography.Text>
                ),
            },
            {
                title: "Lampiran SPM",
                key: "attachment",
                dataIndex: "attachment",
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
                sorter: true,
                render: (_, record) => (
                    <Tag color={getStatusSPMColor(record.status)}>
                        {record.status}
                    </Tag>
                ),
            },
        ],
        [],
    );

    const handleOnSelectRow = (record: TDataSPM) => {
        Inertia.visit(`${Route.SPM}/${record.id}`);
    };

    return (
        <Main
            title="Surat Perintah Membayar"
            breadcrumbs={[
                { label: "Dashboard", href: Route.Dashboard },
                { label: "SPM", href: null },
            ]}
        >
            <DataTable
                loading={false}
                columns={columns}
                // TODO: need to replace with real data
                // data={data}
                data={{
                    items: [],
                    meta: { totalPage: 0, page: 0, perPage: 0, total: 0 },
                }}
                enableRowSelection={false}
                filters={{
                    handleSearch,
                }}
                actions={{
                    filterText: "Filter",
                    optionsFilter: [],
                    onChangeFilter: () => null,
                    // TODO: need handle permission
                    ...(true && {
                        createDataText: "Tambah SPM",
                        createDataLink: Route.CreateSPM,
                    }),
                }}
                handleTableChange={handleTableChange}
                onSelectRow={handleOnSelectRow}
            />
        </Main>
    );
};

export default IndexPage;
