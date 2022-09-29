import React, { useMemo } from "react";
import { Table, TableProps } from "antd";

interface IHasId {
    key: number;
    [key: string]: any;
}

interface ISelectTableProps<T> extends TableProps<T> {
    onChange?: (value) => void;
    value?: number[] | string[];
    dataSource: readonly T[];
}

const SelectTable = ({
    columns,
    dataSource,
    onChange,
    value,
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
        <Table
            rowSelection={rowSelection}
            columns={columns}
            dataSource={dataSource}
        />
    );
};

export default SelectTable;
