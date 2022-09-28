import React, { useMemo } from "react";
import { Checkbox, Table, TableProps } from "antd";

interface IHasId {
    id: number;
    [key: string]: any;
}

interface ISelectTableProps<T> extends TableProps<T> {
    onChange?: (value) => void;
    value?: number[] | string[];
    dataSource: readonly T[];
}

const SelectTable = ({
    columns: columnsProps,
    dataSource,
    onChange,
    value,
}: ISelectTableProps<IHasId>) => {
    const columns = useMemo(
        () => [
            ...columnsProps,
            {
                title: "Action",
                render: (v, record) => <Checkbox value={record.id} />,
            },
        ],
        [columnsProps],
    );

    return (
        <Checkbox.Group
            style={{ width: "100%" }}
            value={value}
            onChange={onChange}
        >
            <Table columns={columns} dataSource={dataSource} />
        </Checkbox.Group>
    );
};

export default SelectTable;
