import { Table } from "antd";
import { ColumnsType, TablePaginationConfig, TableProps } from "antd/lib/table";
import { FilterValue, SorterResult } from "antd/lib/table/interface";
import React from "react";
import { IPaginateResponse } from "resources/js/Modules/Common";
import DataTableMenu, { DataTableMenuProps } from "./DataTableMenu";

interface IDataTableProps<T> extends TableProps<T> {
    loading?: boolean;
    columns: ColumnsType<T>;
    data: IPaginateResponse<T>;
    filters?: Pick<DataTableMenuProps, "handleSearch">;
    actions: Omit<DataTableMenuProps, "handleSearch" | "totalSelectedItems">;
    handleTableChange?: (
        pagination: TablePaginationConfig,
        filterTable: Record<string, FilterValue>,
        sorter: SorterResult<T>,
    ) => void;
    enableRowSelection?: boolean;
    selectedRowKeys?: Array<React.Key>;
    onSelectRow?: (record: T) => void;
    onSelectedRowKeysChange?: React.Dispatch<React.SetStateAction<React.Key[]>>;
    extra?: React.ReactNode;
    hideMenu?: boolean;
    hidePagination?: boolean;
}

const DataTable = <T extends { id: number }>({
    loading,
    columns,
    data,
    filters,
    actions,
    handleTableChange,
    selectedRowKeys,
    onSelectedRowKeysChange,
    enableRowSelection = true,
    onSelectRow,
    extra,
    summary,
    hideMenu = false,
    hidePagination = false,
}: IDataTableProps<T>): JSX.Element => {
    const onSelectChange = (newSelectedRowKeys: React.Key[]) => {
        onSelectedRowKeysChange(newSelectedRowKeys);
    };

    const showTotal = (total: number, range: [number, number]) =>
        `${range[0]}-${range[1]} of ${total} items`;

    return (
        <div>
            {!hideMenu && (
                <DataTableMenu
                    {...filters}
                    {...actions}
                    {...(enableRowSelection
                        ? {
                            totalSelectedItems: selectedRowKeys.length,
                        }
                        : {})}
                    extra={extra}
                />
            )}
            <Table
                loading={loading}
                scroll={{ x: 400 }}
                {...(enableRowSelection
                    ? {
                          rowSelection: {
                              selectedRowKeys,
                              onChange: onSelectChange,
                          },
                      }
                    : {})}
                columns={columns}
                onRow={(record) => {
                    return {
                        onClick: () => onSelectRow && onSelectRow(record), // click row
                    };
                }}
                {...(summary) && {
                    summary,
                }}
                rowKey={(record) => record.id.toString()}
                dataSource={data?.items || []}
                size="large"
                style={{ marginTop: 24 }}
                onChange={handleTableChange}
                {...(!hidePagination) && {
                    pagination: {
                        current: data?.meta?.page,
                        pageSize: data?.meta?.perPage,
                        total: data?.meta?.total,
                        pageSizeOptions: [10, 20, 50],
                        showSizeChanger: true,
                        showTotal,
                    }
                }}
                {...(hidePagination) && {
                    pagination: false,
                }}
            />
        </div>
    );
};

export default DataTable;
