/* eslint-disable @typescript-eslint/naming-convention */
import { TableColumnsType, Tag, Typography } from "antd";
import React from "react";

import DataTable from "@/Components/DataTable/DataTable";

import { Main } from "@/Layouts/Main";

import { TDataBAST, TPropsBAST } from "@/Modules/BAST";

import { useTableFilter } from "@/Utils/hooks";
import { checkPermission } from "@/Utils/utils";

import { Route } from "@/Enums/Route";
import { Permission } from "@/Enums/Permission";
import { statusBASTColors } from "@/Modules/BAST/Data/Status";
import MainContent from "@/Components/Container/MainContent";

const IndexPage = (props: TPropsBAST): JSX.Element => {
    const { setQueryParams, implementFilterTable } =
        useTableFilter<TDataBAST>();

    const columns: TableColumnsType<TDataBAST> = React.useMemo(
        () => [
            {
                title: "Nomor BAST",
                key: "bast_number",
                dataIndex: "bast_number",
            },
            {
                title: "Penerima Bantuan",
                key: "company_name",
                dataIndex: "company_name",
            },
            {
                title: "Pihak Kedua",
                key: "secondary_party",
                dataIndex: "secondary_party",
            },
            {
                title: "Lampiran BAST",
                key: "attachment",
                dataIndex: "attachment",
                render: (_, record) => (
                    <Typography.Text
                        italic
                        style={{
                            color: "#007AA9",
                        }}
                    >
                        {record?.attachment?.upload_file || "-"}
                    </Typography.Text>
                ),
            },
            {
                title: "Status",
                key: "status",
                dataIndex: "status",
                render: (_, record) => (
                    <Tag color={statusBASTColors[record.status]}>
                        {record.status} BAST
                    </Tag>
                ),
            },
        ],
        [],
    );

    const isHasPermissionCreateBast = checkPermission(
        props.user.info.role.permissions,
        Permission.tambahBast,
    );

    const filterOptions = React.useMemo(() => {
        return props?.statusList.map((status) => {
            return {
                label: status,
                value: status,
            };
        });
    }, []);

    const handleSearch = (text: string) => {
        return setQueryParams({ page: "1", search: text });
    };

    const handleFilter = (name: string) => {
        return setQueryParams({ page: "1", status: name });
    };

    return (
        <Main title="Daftar Berita Acara Serah Terima">
            <MainContent
                breadcrumbs={[
                    { label: "Dashboard", href: Route.Dashboard },
                    { label: "Daftar BAST", href: null },
                ]}
            >
                <DataTable
                    loading={false}
                    columns={columns}
                    data={props.data}
                    enableRowSelection={false}
                    filters={{
                        handleSearch,
                    }}
                    actions={{
                        filterText: "Filter",
                        optionsFilter: filterOptions,
                        onChangeFilter: handleFilter,
                        ...(isHasPermissionCreateBast && {
                            createDataText: "Tambah BAST",
                            createDataLink: Route.CreateBAST,
                        }),
                    }}
                    handleTableChange={implementFilterTable}
                />
            </MainContent>
        </Main>
    );
};

export default IndexPage;
