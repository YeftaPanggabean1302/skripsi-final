import DataTable from "@/Components/DataTable/DataTable";
import { Main } from "@/Layouts/Main";
import { useTableFilter } from "@/Utils/hooks";
import { Inertia } from "@inertiajs/inertia";
import { TableColumnsType, Typography } from "antd";
import React from "react";

import { Route } from "@/Enums/Route";

import { Permission } from "@/Enums/Permission";
import {
    TDataProgramMonitoring,
    TPropsProgramMonitoring,
} from "@/Modules/ProgramMonitoring";
import { checkPermission } from "@/Utils/utils";

const IndexPage = (props: TPropsProgramMonitoring): JSX.Element => {
    const { data } = props;
    const { setQueryParams, implementFilterTable } =
        useTableFilter<TDataProgramMonitoring>();

    const handleSearch = (text: string) => {
        return setQueryParams({ page: "1", search: text });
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
                    hideFilter: true,
                }}
                handleTableChange={implementFilterTable}
                onSelectRow={handleOnSelectRow}
            />
        </Main>
    );
};

export default IndexPage;
