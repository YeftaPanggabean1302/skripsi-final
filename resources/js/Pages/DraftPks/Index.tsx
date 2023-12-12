/* eslint-disable @typescript-eslint/naming-convention */
import MainContent from "@/Components/Container/MainContent";
import DataTable from "@/Components/DataTable/DataTable";
import { Permission } from "@/Enums/Permission";
import { Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import {
    statusDraftPKSColors,
    TDataDraftPKS,
    TPropsDraftPKS,
} from "@/Modules/DraftPKS";
import { useTableFilter } from "@/Utils/hooks";
import { checkPermission } from "@/Utils/utils";
import { TableColumnsType, Tag, Typography } from "antd";
import React from "react";

const DraftPKS = (props: TPropsDraftPKS): JSX.Element => {
    const { data, draft_pks_status_options } = props;

    const { setQueryParams, implementFilterTable } =
        useTableFilter<TDataDraftPKS>();

    const columns: TableColumnsType<TDataDraftPKS> = React.useMemo(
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
                key: "proposal_title",
                dataIndex: "proposal_title",
                sorter: true,
            },
            {
                title: "Penerima Bantuan",
                key: "beneficiary_company_name",
                dataIndex: "beneficiary_company_name",
                sorter: true,
            },
            {
                title: "Lampiran PKS",
                render: (_, record) => (
                    <Typography.Text
                        italic
                        style={{
                            color: "#007AA9",
                        }}
                    >
                        {record?.attachment_final
                            ? record?.attachment_final?.upload_file
                            : record?.attachment_sheet?.upload_file}
                    </Typography.Text>
                ),
            },
            {
                title: "Status",
                key: "status",
                dataIndex: "status",
                sorter: true,
                render: (_, record) => (
                    <Tag color={statusDraftPKSColors[record.status]}>
                        {record.status}
                    </Tag>
                ),
            },
        ],
        [],
    );

    const handleSearch = (text: string) => {
        return setQueryParams({ page: "1", search: text });
    };

    const handleFilterByStatus = (status: string) => {
        return setQueryParams({ page: "1", status });
    };

    const isHasPermissionCreateDraftPKS = checkPermission(
        props.user.info.role.permissions,
        Permission.tambahDraftPks,
    );

    return (
        <Main title="Draft Perjanjian Kerja Sama (PKS)">
            <MainContent
                breadcrumbs={[
                    {
                        label: "Dashboard",
                        href: Route.Dashboard,
                    },
                    {
                        label: "Daftar Draft Perjanjian Kerja Sama (PKS)",
                        href: Route.DraftPKS,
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
                    actions={{
                        filterText: "Filter By Status",
                        optionsFilter: draft_pks_status_options,
                        onChangeFilter: handleFilterByStatus,
                        ...(isHasPermissionCreateDraftPKS && {
                            createDataText: "Tambah Draft PKS",
                            createDataLink: Route.CreateDraftPKS,
                        }),
                    }}
                    handleTableChange={implementFilterTable}
                />
            </MainContent>
        </Main>
    );
};

export default DraftPKS;
