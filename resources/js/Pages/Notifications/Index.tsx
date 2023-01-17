import MainContent from "@/Components/Container/MainContent";
import DataTable from "@/Components/DataTable/DataTable";
import { Permission } from "@/Enums/Permission";
import { Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import {
    TDataNotificationSetting,
    TPropsNotificationSettings,
} from "@/Modules/Notifications";
import { useTableFilter } from "@/Utils/hooks";
import { checkPermission } from "@/Utils/utils";
import { TableColumnsType, Tag } from "antd";
import React from "react";

const Index = (props: TPropsNotificationSettings): JSX.Element => {
    // eslint-disable-next-line @typescript-eslint/naming-convention
    const { data, filter_options } = props;
    const { setQueryParams, implementFilterTable } =
        useTableFilter<TDataNotificationSetting>();

    const handleSearch = (text: string) => {
        return setQueryParams({ page: "1", search: text });
    };

    const columns: TableColumnsType<TDataNotificationSetting> = React.useMemo(
        () => [
            {
                title: "Modul",
                key: "module",
                dataIndex: "module",
                sorter: true,
            },
            {
                title: "Trigger",
                key: "trigger",
                dataIndex: "trigger",
                sorter: true,
            },
            {
                title: "To",
                key: "to",
                dataIndex: "to",
                sorter: true,
            },
            {
                title: "Whatsapp",
                key: "is_whatsapp",
                dataIndex: "is_whatsapp",
                sorter: true,
                render: (t, record) => (
                    <Tag color={getStatusColor(record.is_whatsapp)}>
                        {record.is_whatsapp ? "Aktif" : "Tidak Aktif"}
                    </Tag>
                ),
            },
            {
                title: "Email",
                key: "is_email",
                dataIndex: "is_email",
                sorter: true,
                render: (t, record) => (
                    <Tag color={getStatusColor(record.is_email)}>
                        {record.is_email ? "Aktif" : "Tidak Aktif"}
                    </Tag>
                ),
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

    const handleFilter = (filter: string) => {
        return setQueryParams({ page: "1", filter });
    };

    const isHasPermissionCreateNotification = checkPermission(
        props.user.info.role.permissions,
        Permission.tambahTemplateNotifikasi,
    );

    return (
        <Main title="Daftar Notifikasi">
            <MainContent
                breadcrumbs={[
                    { label: "Master Data", href: null },
                    { label: "Daftar Notifikasi", href: Route.Notification },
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
                        filterText: "Filter By",
                        optionsFilter: filter_options,
                        onChangeFilter: handleFilter,
                        ...(isHasPermissionCreateNotification && {
                            createDataLink: Route.CreateNotification,
                            createDataText: "Tambah Notifikasi",
                        }),
                    }}
                    handleTableChange={implementFilterTable}
                />
            </MainContent>
        </Main>
    );
};

export default Index;
