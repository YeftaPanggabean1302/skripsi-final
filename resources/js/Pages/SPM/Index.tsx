/* eslint-disable @typescript-eslint/naming-convention */
import { TableColumnsType, Tag, Typography } from "antd";
import React from "react";
import DataTable from "@/Components/DataTable/DataTable";
import { Main } from "@/Layouts/Main";
import { useTableFilter } from "@/Utils/hooks";

import { Route } from "@/Enums/Route";

import { TDataSPM, TPropsSPM } from "@/Modules/SPM";
import { checkPermission, toCurrency } from "@/Utils/utils";
import { Permission } from "@/Enums/Permission";
import { statusSPMColors } from "@/Modules/SPM/Data/Status";
import MainContent from "@/Components/Container/MainContent";

const IndexPage = (props: TPropsSPM): JSX.Element => {
    const { data } = props;
    const { setQueryParams, implementFilterTable } = useTableFilter<TDataSPM>();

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
                render: (value) => (
                    <Typography.Text>{toCurrency(value)}</Typography.Text>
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
                            color: "#007AA9",
                        }}
                    >
                        {record.attachment.upload_file || "-"}
                    </Typography.Text>
                ),
            },
            {
                title: "Status",
                key: "status",
                dataIndex: "status",
                sorter: false,
                render: (_, record) => (
                    <Tag color={statusSPMColors[record.status]}>
                        {record.status} SPM
                    </Tag>
                ),
            },
        ],
        [],
    );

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

    const handleSearch = (text: string) => {
        return setQueryParams({ page: "1", search: text });
    };

    const handleFilter = (name: string) => {
        return setQueryParams({ page: "1", status: name });
    };

    return (
        <Main title="Surat Perintah Membayar">
            <MainContent
                breadcrumbs={[
                    { label: "Dashboard", href: Route.Dashboard },
                    { label: "Daftar SPM", href: null },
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
                    handleTableChange={implementFilterTable}
                />
            </MainContent>
        </Main>
    );
};

export default IndexPage;
