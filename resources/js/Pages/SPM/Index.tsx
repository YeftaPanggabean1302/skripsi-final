import { Inertia } from "@inertiajs/inertia";
import { TableColumnsType, Tag, Typography } from "antd";
import React from "react";
import DataTable from "@/Components/DataTable/DataTable";
import { Main } from "@/Layouts/Main";
import { useTableFilter } from "@/Utils/hooks";

import { Route } from "@/Enums/Route";

import { SPMStatus, TDataSPM, TPropsSPM } from "@/Modules/SPM";
import { checkPermission, MoneyFormatter } from "@/Utils/utils";
import { Permission } from "@/Enums/Permission";

const IndexPage = (props: TPropsSPM): JSX.Element => {
    const { data } = props;
    const { setQueryParams, implementFilterTable } = useTableFilter<TDataSPM>();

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
                            ? `Rp${MoneyFormatter.format(
                                  parseInt(record?.payment_amount),
                              )}`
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

    const handleSearch = (text: string) => {
        return setQueryParams({ page: "1", search: text });
    };

    const handleFilter = (name: string) => {
        return setQueryParams({ page: "1", status: name });
    };

    return (
        <Main
            title="Surat Perintah Membayar"
            breadcrumbs={[{ label: "Daftar SPM", href: Route.SPM }]}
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
                onSelectRow={handleOnSelectRow}
            />
        </Main>
    );
};

export default IndexPage;
