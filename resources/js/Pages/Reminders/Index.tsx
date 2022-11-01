import React from "react";
import { Main } from "@/Layouts/Main";
import { Route } from "@/Enums/Route";
import DataTable from "@/Components/DataTable/DataTable";
import { TableColumnsType, Tag } from "antd";
import { Inertia } from "@inertiajs/inertia";
import { useTableFilter } from "@/Utils/hooks";
import { IPaginateResponse } from "@/Modules/Common";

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
};

const Index = (props: TPropsIndexDataReminder): JSX.Element => {
    const { data } = props;

    const { setQueryParams, implementFilterTable } =
        useTableFilter<TIndexDataReminder>();

    const handleSearch = (text: string) => {
        return setQueryParams({ page: "1", search: text });
    };

    const handleOnSelectRow = (record: TIndexDataReminder) => {
        Inertia.visit(`${Route.Reminder}/${record.id}`);
    };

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

    return (
        <Main
            title="Daftar Reminder"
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
                    filterText: "Filter By",
                    createDataLink: Route.CreateReminder,
                    createDataText: "Tambah Reminder",
                }}
                onSelectRow={handleOnSelectRow}
                handleTableChange={implementFilterTable}
            />
        </Main>
    );
};

export default Index;
