import { Inertia } from "@inertiajs/inertia";
import { TableColumnsType, Tag, Typography } from "antd";
import React from "react";

import DataTable from "@/Components/DataTable/DataTable";

import { Main } from "@/Layouts/Main";

import { EBastStatus, TDataBAST, TPropsBAST } from "@/Modules/BAST";

import { useTableFilter } from "@/Utils/hooks";
import { checkPermission } from "@/Utils/utils";

import { Route } from "@/Enums/Route";
import { Permission } from "@/Enums/Permission";

const IndexPage = (props: TPropsBAST): JSX.Element => {
    const { setQueryParams, implementFilterTable } =
        useTableFilter<TDataBAST>();

    const getStatusBastColor = (status: string) => {
        switch (status) {
            case EBastStatus.Draft:
                return "red";
            case EBastStatus.Feedback:
                return "yellow";
            case EBastStatus.Process:
                return "orange";
            case EBastStatus.Approval:
            case EBastStatus.UploadFinal:
            case EBastStatus.Done:
                return "green";
            default:
                return undefined;
        }
    };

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
                            color: "#01058A",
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
                    <Tag color={getStatusBastColor(record.status)}>
                        {record.status} BAST
                    </Tag>
                ),
            },
        ],
        [],
    );

    const handleOnSelectRow = (record: TDataBAST) => {
        Inertia.visit(`${Route.BAST}/${record.id}`);
    };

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
        <Main
            title="Daftar Berita Acara Serah Terima"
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
                onSelectRow={handleOnSelectRow}
            />
        </Main>
    );
};

export default IndexPage;
