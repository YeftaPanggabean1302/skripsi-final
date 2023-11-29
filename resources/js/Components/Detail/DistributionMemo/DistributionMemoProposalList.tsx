import { IPaginateResponse } from "@/Modules/Common";
import { TProposalMemo } from "@/Modules/DistributionMemo";
import { toCurrency } from "@/Utils/utils";
import { Table, TableColumnsType, TableProps, Typography } from "antd";
import React from "react";

interface DistributionMemoProposalListProps extends TableProps<any> {
    proposalMemo: IPaginateResponse<TProposalMemo>;
    showTitle?: boolean;
    rowSelection?: any;
}

const DistributionMemoProposalList: React.FC<
    DistributionMemoProposalListProps
> = ({ proposalMemo, showTitle = true, rowSelection, ...rest }) => {
    const columns: TableColumnsType<TProposalMemo> = React.useMemo(
        () => [
            {
                title: "Nama Yayasan",
                key: "beneficiary_company_name",
                dataIndex: "beneficiary_company_name",
                sorter: true,
            },
            {
                title: "Sektor",
                key: "sector",
                dataIndex: "sector",
                sorter: false,
            },
            {
                title: "Jumlah (Rp)",
                key: "total_budget",
                dataIndex: "total_budget",
                render: (value) => (
                    <Typography.Text>{toCurrency(value)}</Typography.Text>
                ),
                sorter: false,
            },
            {
                title: "Pengusul",
                key: "proposer",
                dataIndex: "proposer",
                sorter: false,
            },
            {
                title: "Wilayah bagian",
                key: "location_region",
                dataIndex: "location_region",
                sorter: false,
            },
        ],
        [],
    );

    return (
        <>
            <Table
                {...rest}
                className="card-table"
                columns={columns}
                dataSource={proposalMemo.items}
                rowKey={(record) => record.id.toString()}
                pagination={{
                    current: proposalMemo?.meta?.page,
                    pageSize: proposalMemo?.meta?.perPage,
                    total: proposalMemo?.meta?.total,
                    pageSizeOptions: [10, 20, 50],
                    showSizeChanger: true,
                    showTotal: (total: number, range: [number, number]) =>
                        `${range[0]}-${range[1]} of ${total} items`,
                }}
            />
        </>
    );
};

export default DistributionMemoProposalList;
