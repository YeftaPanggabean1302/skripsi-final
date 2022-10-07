import DataTable from "@/Components/DataTable/DataTable";
import { Route } from "@/Enums/Route";
import { Main } from "@/Layouts/Main";
import { IPaginateResponse } from "@/Modules/Common";
import { useDidUpdateEffect } from "@/Utils/hooks";
import { Inertia } from "@inertiajs/inertia";
import { TableColumnsType, TablePaginationConfig, Tag } from "antd";
import { FilterValue, SorterResult } from "antd/lib/table/interface";
import React from "react";

type TIndexNotificationSetting = {
    id: number;
    module: string;
    sub_module: string;
    trigger_status: string;
    subject: string;
    reminder_name: string;
    is_whatsapp: boolean;
    is_email: boolean;
    is_active: boolean;
};

type IProps = {
    data: IPaginateResponse<TIndexNotificationSetting>;
};

const Index = (props: IProps): JSX.Element => {
    const {data} = props;
    const queryParams = new URLSearchParams(window.location.search);

    const [filters, setFilters] = React.useState({
        search: queryParams.get("search"),
        sort: queryParams.get("sort"),
        order: queryParams.get("order") || "asc",
        page: queryParams.get("page") || "1",
        per_page: queryParams.get("per_page") || "10",
    });

    const handleSearch = (text: string) => {
        return setFilters({ ...filters, page: "1", search: text });
    };

    const handleOnSelectRow = (record: TIndexNotificationSetting) => {
        Inertia.visit(`${Route.Notification}/${record.id}`);
    };

    const handleTableChange = (
        pagination: TablePaginationConfig,
        filterTable: Record<string, FilterValue>,
        sorter: SorterResult<TIndexNotificationSetting>,
    ) => {
        const sort = sorter.field?.toString();
        let order = "";
        if (sorter.order) {
            order = filters.order == "asc" ? "desc" : "asc";
        }

        setFilters({
            ...filters,
            search: queryParams.get("search"),
            sort: sort || null,
            order,
            page: pagination.current?.toString() || "1",
            per_page: pagination.pageSize?.toString() || "10",
        });
    };

    useDidUpdateEffect(() => {
        Inertia.visit(window.location.pathname, {
            data: filters,
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    }, [filters]);

    const columns: TableColumnsType<TIndexNotificationSetting> = React.useMemo(() => [
        {
            title: "Modul",
            key: "module",
            dataIndex: "module",
            sorter: true,
        },
        {
            title: "Sub Modul",
            key: "sub_module",
            dataIndex: "sub_module",
            sorter: true,
        },
        {
            title: "Trigger Status",
            key: "trigger_status",
            dataIndex: "trigger_status",
            sorter: true,
        },
        {
            title: "Subject",
            key: "subject",
            dataIndex: "subject",
            sorter: true,
        },
        {
            title: "Nama Reminder",
            key: "reminder_name",
            dataIndex: "reminder_name",
            sorter: true,
        },
        {
            title: "Whatsapp",
            key: "is_whatsapp",
            dataIndex: "is_whatsapp",
            sorter: true,
            render: (t, record) => (
                <Tag color={getStatusColor(record.is_whatsapp)}>
                    {record.is_whatsapp ? 'Aktif' : 'Tidak Aktif'}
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
                    {record.is_email ? 'Aktif' : 'Tidak Aktif'}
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
                    {record.is_active ? 'Aktif' : 'Tidak Aktif'}
                </Tag>
            ),
        },
    ], []);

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
            title="Daftar Notifikasi"
            breadcrumbs={[{ label: "Daftar Notifikasi", href: null }]}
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
                    createDataLink: Route.CreateNotification,
                    createDataText: "Tambah Notifikasi",
                }}
                onSelectRow={handleOnSelectRow}
                handleTableChange={handleTableChange}
            />
        </Main>
    );
};

export default Index;
