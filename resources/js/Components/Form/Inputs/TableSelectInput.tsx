import { Select, Table, TablePaginationConfig, TableProps } from "antd";
import { FilterValue, SorterResult } from "antd/lib/table/interface";
import React, { useState } from "react";

interface IHasId {
    id: number;

    [key: string]: any;
}

interface ITableSelectInputProps<T> extends TableProps<T> {
    onTableChange?: (
        pagination: TablePaginationConfig,
        filterTable: Record<string, FilterValue>,
        sorter: SorterResult<T>,
    ) => void;
    onChange?: (value) => void;
    options: any[];
    value?: any[];
    dataSource: readonly T[];
}

const TableSelectInput = ({
    onChange,
    value: valueProps,
    options,
    columns: columnsProps,
    dataSource,
    ...rest
}: ITableSelectInputProps<IHasId>) => {
    const [state, setState] = useState(valueProps || []);

    const handleOnChange = (value, row) => {
        setState((prev) => {
            let newState = prev.filter((e) => e.id !== row.id);
            if (value) {
                newState = [...newState, { value, id: row.id }];
            }
            onChange(newState);
            return newState;
        });
    };

    const columns = [
        ...columnsProps,
        {
            title: "Aksi",
            render: (record) => (
                <Select
                    key={record.key}
                    allowClear
                    onChange={(value) => handleOnChange(value, record)}
                    value={state.find((e) => e.id === record.id)?.value}
                    options={options}
                    style={{ width: `${8 * options.length + 100}px` }}
                />
            ),
        },
    ];

    return (
        <Table
            columns={columns}
            dataSource={dataSource.map((row) => ({ ...row, key: row.id }))}
            {...rest}
        />
    );
};

export default TableSelectInput;
