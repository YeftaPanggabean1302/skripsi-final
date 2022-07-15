import { Table } from "antd";
import { ColumnsType, TablePaginationConfig } from "antd/lib/table";
import { FilterValue, SorterResult } from "antd/lib/table/interface";
import React from "react";
import { IPaginateResponse } from "resources/js/Modules/Common";
import DataTableMenu, { DataTableMenuProps } from "./DataTableMenu";

interface DataTableProps<T> {
    columns: ColumnsType<T>;
    data: IPaginateResponse<T>;
    filters: Pick<DataTableMenuProps, "handleSearch">;
    actions: Omit<DataTableMenuProps, "handleSearch" | "hasSelected">;
    handleTableChange: (
        pagination: TablePaginationConfig,
        filterTable: Record<string, FilterValue>,
        sorter: SorterResult<T>
    ) => void;
    selectedRowKeys: Array<React.Key>;
    onSelectedRowKeysChange: React.Dispatch<React.SetStateAction<React.Key[]>>;
}

const DataTable = <T extends { id: number }>({
    columns,
    data,
    filters,
    actions,
    handleTableChange,
    selectedRowKeys,
    onSelectedRowKeysChange,
}: DataTableProps<T>): JSX.Element => {
    const onSelectChange = (newSelectedRowKeys: React.Key[]) => {
        onSelectedRowKeysChange(newSelectedRowKeys);
    };

    const rowSelection = {
        selectedRowKeys,
        onChange: onSelectChange,
    };

    const hasSelected = selectedRowKeys.length > 0;

    return (
        <div>
            <DataTableMenu
                {...filters}
                {...actions}
                hasSelected={hasSelected}
            />
            <Table
                rowSelection={rowSelection}
                columns={columns}
                rowKey={(record) => record.id.toString()}
                dataSource={data.items}
                size="large"
                style={{ marginTop: 24 }}
                onChange={handleTableChange}
                pagination={{
                    current: data.meta.page,
                    pageSize: data.meta.perPage,
                    total: data.meta.total,
                }}
            />
        </div>
    );
};

export default DataTable;
