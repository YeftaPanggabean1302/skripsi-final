import { featureFlagConfigs } from "@/Modules/FeatureFlags";
import { EFFNavigationType } from "@/Modules/FeatureFlags/Entity/Flags";
import { RightOutlined } from "@ant-design/icons";
import { Inertia } from "@inertiajs/inertia";
import { InertiaLink } from "@inertiajs/inertia-react";
import { Table, Typography } from "antd";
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
    hideAction?: boolean;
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
    hideAction = false,
}: IDataTableProps<T>): JSX.Element => {
    const onSelectChange = (newSelectedRowKeys: React.Key[]) => {
        onSelectedRowKeysChange(newSelectedRowKeys);
    };

    const showTotal = (total: number, range: [number, number]) =>
        `${range[0]}-${range[1]} of ${total} items`;

    const tableClassName =
        (featureFlagConfigs["ffTableNavigateToDetail"] ===
            EFFNavigationType.Button &&
            "table-nav-button") ||
        (featureFlagConfigs["ffTableNavigateToDetail"] ===
            EFFNavigationType.Link &&
            "table-nav-link") ||
        "";

    const handleOnSelectRow = (record) => {
        if (
            featureFlagConfigs["ffTableNavigateToDetail"] ===
            EFFNavigationType.Button
        ) {
            Inertia.visit(`${window.location.pathname}/${record.id}`);
        }
    };

    const columnAction =
        !hideAction &&
        featureFlagConfigs["ffTableNavigateToDetail"] === EFFNavigationType.Link
            ? [
                  {
                      title: "Aksi",
                      render: (record) => (
                          <InertiaLink
                              href={`${window.location.pathname}/${record.id}`}
                          >
                              <Typography.Text
                                  style={{ padding: "3px", fontSize: "18px" }}
                                  type="secondary"
                              >
                                  <RightOutlined />
                              </Typography.Text>
                          </InertiaLink>
                      ),
                  },
              ]
            : [];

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
                className={tableClassName}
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
                columns={[...columns, ...columnAction]}
                onRow={(record) => {
                    return {
                        onClick: () =>
                            onSelectRow
                                ? onSelectRow(record)
                                : handleOnSelectRow(record), // click row
                    };
                }}
                {...(summary && {
                    summary,
                })}
                rowKey={(record) => record.id.toString()}
                dataSource={data?.items || []}
                size="large"
                style={{ marginTop: 16 }}
                onChange={handleTableChange}
                {...(!hidePagination && {
                    pagination: {
                        current: data?.meta?.page,
                        pageSize: data?.meta?.perPage,
                        total: data?.meta?.total,
                        pageSizeOptions: [10, 20, 50],
                        showSizeChanger: true,
                        showTotal,
                    },
                })}
                {...(hidePagination && {
                    pagination: false,
                })}
                showSorterTooltip={false}
            />
        </div>
    );
};

export default DataTable;
