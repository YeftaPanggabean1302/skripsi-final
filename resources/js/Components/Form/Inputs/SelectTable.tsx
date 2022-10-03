import React, { useMemo } from "react";
import { Table, TablePaginationConfig, TableProps } from "antd";
import { FilterValue, SorterResult } from "antd/lib/table/interface";

interface IHasId {
    key: number;
    [key: string]: any;
}

interface ISelectTableProps<T> extends TableProps<T> {
    onTableChange?: (
        pagination: TablePaginationConfig,
        filterTable: Record<string, FilterValue>,
        sorter: SorterResult<T>,
    ) => void;
    onChange?: (value) => void;
    value?: number[] | string[];
    dataSource: readonly T[];
}

const SelectTable = ({
    onChange,
    onTableChange,
    value,
    ...rest
}: ISelectTableProps<IHasId>) => {
    const rowSelection = {
        selectedRowKeys: value,
        onChange: onChange,
        getCheckboxProps: (record) => ({
            name: record.name,
            value: record.id,
        }),
    };

    return (
        <Table rowSelection={rowSelection} onChange={onTableChange} {...rest} />
    );
};

export default SelectTable;
