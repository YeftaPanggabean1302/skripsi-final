import { IPaginateResponse } from "@/Modules/Common";
import { TProposalMemo } from "@/Modules/DistributionMemo";
import { MoneyFormatter } from "@/Utils/utils";
import { Table, TableColumnsType, TableProps, Typography } from "antd";
import React from "react";

interface DistributionMemoProposalListProps extends TableProps<any> {
    proposalMemo: IPaginateResponse<TProposalMemo>;
    showTitle?: boolean;
}

const DistributionMemoProposalList: React.FC<
    DistributionMemoProposalListProps
> = ({ proposalMemo, showTitle = true, ...rest }) => {
    const columns: TableColumnsType<TProposalMemo> = React.useMemo(
        () => [
            {
                title: "Judul Proposal",
                key: "title",
                dataIndex: "title",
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
                render: (_, record) => (
                    <Typography.Text>
                        {MoneyFormatter.format(parseInt(record?.total_budget))
                            ? `Rp${MoneyFormatter.format(
                                  parseInt(record?.total_budget),
                              )}`
                            : "-"}
                    </Typography.Text>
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
            {showTitle && (
                <Typography.Title level={5} style={{ marginTop: "20px" }}>
                    Daftar Proposal (Status Approve Proposal)
                </Typography.Title>
            )}

            <Table
                {...rest}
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
