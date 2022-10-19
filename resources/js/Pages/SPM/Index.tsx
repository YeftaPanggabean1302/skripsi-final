import { Inertia } from "@inertiajs/inertia";
import { TableColumnsType, Tag, Typography } from "antd";
import { SorterResult, TablePaginationConfig } from "antd/lib/table/interface";
import React, { useState } from "react";
import DataTable from "@/Components/DataTable/DataTable";
import { Main } from "@/Layouts/Main";
import { useDidUpdateEffect } from "@/Utils/hooks";

import { Route } from "@/Enums/Route";

import { SPMStatus, TDataSPM, TPropsSPM } from "@/Modules/SPM";
import { checkPermission, formatCurrency } from "@/Utils/utils";
import { Permission } from "@/Enums/Permission";

const IndexPage = (props: TPropsSPM): JSX.Element => {
    const { data } = props;
    const queryParams = new URLSearchParams(window.location.search);
    const [filters, setFilters] = useState({
        search: queryParams.get("search"),
        sort: queryParams.get("sort"),
        order: queryParams.get("order") || "asc",
        page: queryParams.get("page") || "1",
        per_page: queryParams.get("per_page") || "10",
        status: queryParams.get("status"),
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
            status: queryParams.get("status"),
            sort: sort || null,
            order,
            page: pagination.current?.toString() || "1",
            per_page: pagination.pageSize?.toString() || "10",
        });
    };

    const getStatusSPMColor = (status: string) => {
        switch (status) {
            case SPMStatus.Draft:
                return "red";
            case SPMStatus.Feedback:
                return "yellow";
            case SPMStatus.Process:
                return "orange";
            case SPMStatus.Approval:
            case SPMStatus.UploadFinal:
            case SPMStatus.Done:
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
                sorter: false,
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
                sorter: false,
                render: (_, record) => (
                    <Typography.Text>
                        {record?.beneficiary_name || "-"}
                    </Typography.Text>
                ),
            },
            {
                title: "Jumlah Bantuan",
                key: "payment_amount",
                dataIndex: "payment_amount",
                sorter: false,
                render: (_, record) => (
                    <Typography.Text>
                        {record?.payment_amount
                            ? formatCurrency(+record?.payment_amount)
                            : "-"}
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
                sorter: false,
                render: (_, record) => (
                    <Tag color={getStatusSPMColor(record.status)}>
                        {record.status} SPM
                    </Tag>
                ),
            },
        ],
        [],
    );

    const handleOnSelectRow = (record: TDataSPM) => {
        Inertia.visit(`${Route.SPM}/${record.id}`);
    };

    const isHasPermissionCreateSpm = checkPermission(
        props.user.info.role.permissions,
        Permission.tambahSpmpum,
    );

    const filterOptions = React.useMemo(() => {
        return props?.spmStatuses?.map((status) => {
            return {
                label: status,
                value: status,
            };
        });
    }, []);

    const handleFilter = (name: string) => {
        return setFilters({ ...filters, page: "1", status: name });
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
                data={data}
                enableRowSelection={false}
                filters={{
                    handleSearch,
                }}
                actions={{
                    filterText: "Filter",
                    optionsFilter: filterOptions,
                    onChangeFilter: handleFilter,
                    ...(isHasPermissionCreateSpm && {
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
