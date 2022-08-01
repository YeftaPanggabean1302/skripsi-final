import React from "react";
import { IPaginateResponse } from "resources/js/Modules/Common";
import DataGridMenu, { DataTableMenuProps } from "./DataGridMenu";

interface DataTableProps<T> {
    data: IPaginateResponse<T>;
    filters: Pick<DataTableMenuProps, "handleSearch">;
    actions: Omit<DataTableMenuProps, "handleSearch" | "totalSelectedItems">;
    renderItem: (item: any) => React.ReactNode,
    style?: React.CSSProperties,
}

const DataTable = <T extends { id: number }>({
    filters,
    data,
    actions,
    renderItem,
    style,
}: DataTableProps<T>): JSX.Element => {
    return (
        <div style={style}>
            <DataGridMenu
                {...filters}
                {...actions}
                totalSelectedItems={0}
            />
            <div className="roles-grid" style={{marginTop: '2rem'}}>
                {data?.items?.map((item) => renderItem(item) )}
            </div>
        </div>
    );
};

export default DataTable;
