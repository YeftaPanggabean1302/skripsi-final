import React from "react";
import { Main } from "@/Layouts/Main";
import { Route } from "@/Enums/Route";
import DataTable from "@/Components/DataTable/DataTable";
import { TableColumnsType, Tag } from "antd";
import { useTableFilter } from "@/Utils/hooks";
import { IPaginateResponse } from "@/Modules/Common";
import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import MainContent from "@/Components/Container/MainContent";
import { TUserInfo } from "@/Modules/User";
import { checkPermission } from "@/Utils/utils";
import { Permission } from "@/Enums/Permission";

type TIndexDataReminder = {
    id: number;
    name: string;
    duration_day: number;
    remind_day: number;
    every: string;
    is_repeat: boolean;
    is_active: boolean;
};

type TPropsIndexDataReminder = {
    data: IPaginateResponse<TIndexDataReminder>;
    user: TUserInfo;
};

const Index = (props: TPropsIndexDataReminder): JSX.Element => {
    const { data } = props;

    const { setQueryParams, implementFilterTable } =
        useTableFilter<TIndexDataReminder>();

    const handleSearch = (text: string) => {
        return setQueryParams({ page: "1", search: text });
    };

    const handleFilterByStatus = (id: string) => {
        return setQueryParams({
            page: "1",
            is_active: id,
        });
    };

    const statusFilterOptions = React.useMemo<SelectOption[]>(() => {
        return [
            {
                label: "Aktif",
                value: "true",
            },
            {
                label: "Tidak Aktif",
                value: "false",
            },
        ];
    }, []);

    const columns: TableColumnsType<TIndexDataReminder> = React.useMemo(
        () => [
            {
                title: "Nama Reminder",
                key: "name",
                dataIndex: "name",
                sorter: true,
            },
            {
                title: "Durasi (Hari)",
                key: "duration_day",
                dataIndex: "duration_day",
                sorter: true,
            },
            {
                title: "Reminder (Hari)",
                key: "remind_day",
                dataIndex: "remind_day",
                sorter: true,
            },
            {
                title: "Repeat",
                key: "is_repeat",
                dataIndex: "is_repeat",
                sorter: true,
                render: (t, record) => (
                    <Tag color={getStatusColor(record.is_repeat)}>
                        {record.is_repeat ? "Aktif" : "Tidak Aktif"}
                    </Tag>
                ),
            },
            {
                title: "Every",
                key: "every",
                dataIndex: "every",
                sorter: true,
            },
            {
                title: "Status",
                key: "is_active",
                dataIndex: "is_active",
                sorter: true,
                render: (t, record) => (
                    <Tag color={getStatusColor(record.is_active)}>
                        {record.is_active ? "Aktif" : "Tidak Aktif"}
                    </Tag>
                ),
            },
        ],
        [],
    );

    const getStatusColor = (status: boolean) => {
        switch (status) {
            case true:
                return "green";
            default:
                return "red";
        }
    };

    const isHasPermissionCreateReminder = checkPermission(
        props.user.info.role.permissions,
        Permission.tambahReminder,
    );

    return (
        <Main title="Daftar Reminder">
            <MainContent
                breadcrumbs={[
                    { label: "Master Data", href: null },
                    { label: "Daftar Reminder", href: Route.Reminder },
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
                        filterText: "Status",
                        optionsFilter: statusFilterOptions,
                        onChangeFilter: handleFilterByStatus,
                        ...(isHasPermissionCreateReminder && {
                            createDataLink: Route.CreateReminder,
                            createDataText: "Tambah Reminder",
                        }),
                    }}
                    handleTableChange={implementFilterTable}
                />
            </MainContent>
        </Main>
    );
};

export default Index;
