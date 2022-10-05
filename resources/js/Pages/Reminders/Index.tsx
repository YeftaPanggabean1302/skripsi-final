import React, {useState} from "react";
import {Main} from "@/Layouts/Main";
import {Route} from "@/Enums/Route";
import DataTable from "@/Components/DataTable/DataTable";
import {TableColumnsType, Tag} from "antd";
import {FilterValue, SorterResult, TablePaginationConfig} from "antd/lib/table/interface";
import {Inertia} from "@inertiajs/inertia";
import {useDidUpdateEffect} from "@/Utils/hooks";
import {IPaginateResponse} from "@/Modules/Common";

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
    const queryParams = new URLSearchParams(window.location.search);

    const [filters, setFilters] = useState({
        search: queryParams.get("search"),
        sort: queryParams.get("sort"),
        order: queryParams.get("order") || "asc",
        page: queryParams.get("page") || "1",
        per_page: queryParams.get("per_page") || "10",
    });

    const handleSearch = (text: string) => {
        return setFilters({ ...filters, page: "1", search: text });
    };

    const handleOnSelectRow = (record: TIndexDataReminder) => {
        Inertia.visit(`${Route.Reminder}/${record.id}`);
    };

    const handleTableChange = (
        pagination: TablePaginationConfig,
        filterTable: Record<string, FilterValue>,
        sorter: SorterResult<TIndexDataReminder>,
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

    const columns: TableColumnsType<TIndexDataReminder> = React.useMemo(() => [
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
                    {record.is_repeat ? 'Aktif' : 'Tidak Aktif'}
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
            title="Daftar Reminder"
            breadcrumbs={[
                { label: "Daftar Reminder", href: null },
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
                handleTableChange={handleTableChange}
            />
        </Main>
    );
};

export default Index;
