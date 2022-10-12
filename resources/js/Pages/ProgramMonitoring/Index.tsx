import DataTable from "@/Components/DataTable/DataTable";
import { Main } from "@/Layouts/Main";
import { useDidUpdateEffect } from "@/Utils/hooks";
import { Inertia } from "@inertiajs/inertia";
import { TableColumnsType, Tag, Typography } from "antd";
import { SorterResult, TablePaginationConfig } from "antd/lib/table/interface";
import React, { useState } from "react";

import { Route } from "@/Enums/Route";

import { Permission } from "@/Enums/Permission";
import {
    TDataProgramMonitoring,
    TPropsProgramMonitoring,
} from "@/Modules/ProgramMonitoring";
import { SPMStatus, TDataSPM } from "@/Modules/SPM";
import { checkPermission } from "@/Utils/utils";

const IndexPage = (props: TPropsProgramMonitoring): JSX.Element => {
    const { data } = props;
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
        sorter: SorterResult<TDataProgramMonitoring>,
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

    const columns: TableColumnsType<TDataProgramMonitoring> = React.useMemo(
        () => [
            {
                title: "Nomor Proposal",
                key: "proposal_number",
                dataIndex: "proposal_number",
            },
            {
                title: "Judul Proposal",
                key: "proposal_title",
                dataIndex: "proposal_title",
            },
            {
                title: "Penerima Bantuan",
                key: "company_name",
                dataIndex: "company_name",
            },
            {
                title: "Pembuatan Laporan",
                key: "user_name",
                dataIndex: "user_name",
            },
            {
                title: "Lampiran Laporan",
                key: "attachment",
                dataIndex: "attachment",
                render: (_, record) => (
                    <Typography.Text
                        italic
                        style={{
                            color: "#01058A",
                            wordBreak: "break-all",
                        }}
                    >
                        {record?.attachments_upload_file?.upload_file || "-"}
                    </Typography.Text>
                ),
            },
            {
                title: "% Realisasi",
                key: "realization",
                dataIndex: "realization",
                width: 150,
                render: (_, record) => (
                    <Typography.Text
                        style={{
                            textAlign: "right",
                            display: "block",
                        }}
                    >
                        {record?.progress} %
                    </Typography.Text>
                ),
            },
        ],
        [],
    );

    const handleOnSelectRow = (record: TDataProgramMonitoring) => {
        Inertia.visit(`${Route.ProgramMonitoring}/${record.id}`);
    };

    const isHasPermissionCreateProgramMonitoring = checkPermission(
        props.user.info.role.permissions,
        Permission.tambahPemantauanProgram,
    );

    // const filterOptions = React.useMemo(() => {
    //     return props?.spmStatuses?.map((status) => {
    //         return {
    //             label: status,
    //             value: status,
    //         };
    //     });
    // }, []);

    // const handleFilter = (name: string) => {
    //     return setFilters({ ...filters, page: "1", status: name });
    // };

    return (
        <Main
            title="Pemantauan Program"
            breadcrumbs={[
                { label: "Dashboard", href: Route.Dashboard },
                { label: "Daftar Pemantauan Program TJSL", href: null },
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
                    ...(isHasPermissionCreateProgramMonitoring && {
                        createDataText: "Tambah Pemantauan Program",
                        createDataLink: Route.CreateProgramMonitoring,
                    }),
                }}
                handleTableChange={handleTableChange}
                onSelectRow={handleOnSelectRow}
            />
        </Main>
    );
};

export default IndexPage;
