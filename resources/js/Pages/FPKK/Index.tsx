import { Inertia } from "@inertiajs/inertia";
import { TableColumnsType, Tag, Typography } from "antd";
import React from "react";

import DataTable from "@/Components/DataTable/DataTable";
import { Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { useTableFilter } from "@/Utils/hooks";

import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import { TDataFPKK, TPropsFPKKs } from "@/Modules/FPKK";
import { getStatusProposal } from "@/Modules/Proposals/Data/Utils";
import { checkPermission } from "@/Utils/utils";
import { Permission } from "@/Enums/Permission";

const FPKKPage = ({ data, fpkkStatuses, user }: TPropsFPKKs): JSX.Element => {
    const { setQueryParams, implementFilterTable } =
        useTableFilter<TDataFPKK>();

    const handleSearch = (text: string) => {
        return setQueryParams({ page: "1", search: text });
    };

    const handleFilter = (name: string) => {
        return setQueryParams({ page: "1", status: name });
    };

    const columns: TableColumnsType<TDataFPKK> = React.useMemo(
        () => [
            {
                title: "No",
                key: "no",
                render: (_, record, index) => (
                    <Typography.Text>{index + 1}</Typography.Text>
                ),
            },
            {
                title: "Nomor FPKK",
                dataIndex: "fpkk_number",
                key: "fpkk_number",
                sorter: true,
            },
            {
                title: "Nama Kegiatan",
                dataIndex: "activity_name",
                key: "activity_name",
                sorter: true,
            },
            {
                title: "Lampiran FPKK",
                dataIndex: "attachment",
                key: "attachment",
                render: (_, record) => (
                    <Typography.Text
                        italic
                        style={{
                            color: "#01058A",
                        }}
                    >
                        {record.attachment?.upload_file}
                    </Typography.Text>
                ),
            },
            {
                title: "Status",
                dataIndex: "status",
                key: "status",
                render: (_, record) => (
                    <Tag color={getStatusProposal(record.status)}>
                        {record.status}
                    </Tag>
                ),
            },
        ],
        [],
    );

    const handleOnSelectRow = (record: TDataFPKK) => {
        Inertia.visit(`${Route.FPKK}/${record.id}`);
    };

    const fpkkStatusesFilterOptions = React.useMemo<SelectOption[]>(() => {
        return fpkkStatuses?.map((module) => {
            return {
                label: module,
                value: module,
            };
        });
    }, []);

    const isHasPermissionCreateFPKK = checkPermission(
        user.info.role.permissions,
        Permission.tambahFpkk,
    );
    return (
        <Main
            title="Daftar Formulir Persetujan Kegiatan Kesekretariatan"
            breadcrumbs={[
                { label: "Dashboard", href: Route.Dashboard },
                {
                    label: "Daftar FPKK",
                    href: Route.FPKK,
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
                onSelectRow={handleOnSelectRow}
                actions={{
                    filterText: "Filter By",
                    optionsFilter: fpkkStatusesFilterOptions,
                    onChangeFilter: handleFilter,
                    ...(isHasPermissionCreateFPKK && {
                        createDataText: "Tambah FPKK",
                        createDataLink: Route.CreateFPKK,
                    }),
                }}
                handleTableChange={implementFilterTable}
            />
        </Main>
    );
};

export default FPKKPage;
