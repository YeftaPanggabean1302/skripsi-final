import DataTable from "@/Components/DataTable/DataTable";
import { Permission } from "@/Enums/Permission";
import { Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import {
    DraftPKSStatus,
    TDataDraftPKS,
    TPropsDraftPKS,
} from "@/Modules/DraftPKS";
import { useTableFilter } from "@/Utils/hooks";
import { checkPermission } from "@/Utils/utils";
import { Inertia } from "@inertiajs/inertia";
import { TableColumnsType, Tag, Typography } from "antd";
import React from "react";

const DraftPKS = (props: TPropsDraftPKS): JSX.Element => {
    // eslint-disable-next-line @typescript-eslint/naming-convention
    const { data, draft_pks_status_options } = props;

    const { setQueryParams, implementFilterTable } =
        useTableFilter<TDataDraftPKS>();

    const handleOnSelectRow = (record: TDataDraftPKS) => {
        Inertia.visit(`${Route.DraftPKS}/${record.id}`);
    };

    const getStatusPKSColor = (status: string) => {
        switch (status) {
            case DraftPKSStatus.LEGAL_REVIEW_REQUEST:
                return "green";
            default:
                return undefined;
        }
    };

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
                            color: "#01058A",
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
                    <Tag color={getStatusPKSColor(record.status)}>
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
        Permission.tambahPks,
    );

    return (
        <Main
            title="Daftar Draft Perjanjian Kerjasama (PKS)"
            breadcrumbs={[
                {
                    label: "PKS",
                    href: null,
                },
                {
                    label: "Daftar Draft Perjanjian Kerjasama (PKS)",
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
                onSelectRow={handleOnSelectRow}
                handleTableChange={implementFilterTable}
            />
        </Main>
    );
};

export default DraftPKS;
