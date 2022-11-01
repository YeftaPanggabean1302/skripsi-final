import DataTable from "@/Components/DataTable/DataTable";
import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import { Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { IPaginateResponse } from "@/Modules/Common";
import { useTableFilter } from "@/Utils/hooks";
import { Inertia } from "@inertiajs/inertia";
import { TableColumnsType, Tag } from "antd";
import React from "react";

type TIndexNotificationSetting = {
    id: number;
    module: string;
    trigger: string;
    subject: string;
    is_whatsapp: boolean;
    is_email: boolean;
    is_active: boolean;
};

type IProps = {
    data: IPaginateResponse<TIndexNotificationSetting>;
    filter_options: SelectOption[];
};

const Index = (props: IProps): JSX.Element => {
    // eslint-disable-next-line @typescript-eslint/naming-convention
    const { data, filter_options } = props;
    const { setQueryParams, implementFilterTable } =
        useTableFilter<TIndexNotificationSetting>();

    const handleSearch = (text: string) => {
        return setQueryParams({ page: "1", search: text });
    };

    const handleOnSelectRow = (record: TIndexNotificationSetting) => {
        Inertia.visit(`${Route.Notification}/${record.id}`);
    };

    const columns: TableColumnsType<TIndexNotificationSetting> = React.useMemo(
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

    return (
        <Main
            title="Daftar Notifikasi"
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
                    createDataLink: Route.CreateNotification,
                    createDataText: "Tambah Notifikasi",
                }}
                onSelectRow={handleOnSelectRow}
                handleTableChange={implementFilterTable}
            />
        </Main>
    );
};

export default Index;
