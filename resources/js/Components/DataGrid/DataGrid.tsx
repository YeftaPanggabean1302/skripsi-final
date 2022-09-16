import React from "react";
import type { PaginationProps } from 'antd';
import { Pagination } from 'antd';
import { IPaginateResponse } from "resources/js/Modules/Common";
import DataGridMenu, { DataTableMenuProps } from "./DataGridMenu";

interface IDataGridProps<T> {
    data: IPaginateResponse<T>;
    filters: Pick<DataTableMenuProps, "handleSearch">;
    handlePageChange: PaginationProps["onChange"];
    actions: Omit<DataTableMenuProps, "handleSearch" | "totalSelectedItems">;
    renderItem: (item: any) => React.ReactNode;
    style?: React.CSSProperties;
}

const DataGrid = <T extends { id: number }>({
    filters,
    handlePageChange,
    data,
    actions,
    renderItem,
    style,
}: IDataGridProps<T>): JSX.Element => {
    return (
        <div style={style}>
            <DataGridMenu {...filters} {...actions} totalSelectedItems={0} />
            <div className="roles-grid" style={{ marginTop: "2rem" }}>
                {data?.items?.map((item) => renderItem(item))}
            </div>
            <Pagination 
                showSizeChanger
                onChange={handlePageChange}
                current={data.meta.page}
                pageSize={data.meta.perPage}
                total={data.meta.total}
                pageSizeOptions={[10, 20, 50]}
                showTotal={(total: number, range: [number, number]) =>
                    `${range[0]}-${range[1]} of ${total} items`
                }
                style={{
                    margin: "1rem 0",
                    display: "flex",
                    justifyContent: "flex-end"
                }}
            />
        </div>
    );
};

export default DataGrid;
