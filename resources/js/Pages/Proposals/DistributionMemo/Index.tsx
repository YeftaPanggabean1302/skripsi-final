import React, { useState } from "react";
import { Route } from "../../../Enums/Route";
import { Main } from "../../../Layouts/Main";
import { Inertia } from "@inertiajs/inertia";
import { TableColumnsType, Tag } from "antd";
import { SorterResult, TablePaginationConfig } from "antd/lib/table/interface";
import DataTable from '../../../Components/DataTable/DataTable';
import { useDidUpdateEffect } from "../../../Utils/hooks";
import {
    TableColumn,
    TDataMemo,
    TPropsMemo
} from "../../../Modules/DistributionMemo/index"

const DistributionMemo = (props: TPropsMemo): JSX.Element => {
    const { data } = props;
    const queryParams = new URLSearchParams(window.location.search);
    const [filters, setFilters] = useState({
        search: queryParams.get("search"),
        sort: queryParams.get("sort"),
        order: queryParams.get("order") || "asc",
        page: queryParams.get("page") || "1",
        per_page: queryParams.get("per_page") || "10",
    });

    const handleOnSelectRow = (record: TDataMemo) => {
        Inertia.visit(`${Route.DistributionMemo}/${record.id}`);
    };
    useDidUpdateEffect(() => {
        Inertia.visit(window.location.pathname, {
            data: filters,
            preserveState: true,
            preserveScroll: true,
            replace: true,
        });
    }, [filters]);

    const handleSearch = (text: string) => {
        return setFilters({ ...filters, page: "1", search: text });
    };

    const handleTableChange = (
        pagination: TablePaginationConfig,
        sorter: SorterResult<TDataMemo>,
    ) => {
        const sort = sorter.field?.toString();
        let order = "";
        if (sorter.order) {
            order = filters.order == "asc" ? "desc" : "asc";
        }
        setFilters({
            search: queryParams.get("search"),
            sort: sort || null,
            order,
            page: pagination.current?.toString() || "1",
            per_page: pagination.pageSize?.toString() || "10",
        });
    };

    const columns: TableColumnsType<TDataMemo> = React.useMemo(
        () =>
            TableColumn.map((el) =>
                el.key !== "status"
                    ? el
                    : {
                        ...el,
                        render: (p, record) => {
                            return <Tag color={`green`}>{record.status}</Tag>;
                        },
                    },
            ),
        [],
    );

    return (
        <Main
            title="Memo Penyaluran"
            breadcrumbs={[
                { label: "Memo Penyaluran", href: Route.DistributionMemo },
            ]}>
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
                    createDataLink: Route.CreateDistributionMemo,
                    createDataText: "Tambah Memo Penyaluran",
                    hideFilter: true,
                }}
                onSelectRow={handleOnSelectRow}
                handleTableChange={handleTableChange}
            />
        </Main>
    );
};

export default DistributionMemo;
