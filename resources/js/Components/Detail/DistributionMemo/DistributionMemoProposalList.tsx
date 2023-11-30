import { IPaginateResponse } from "@/Modules/Common";
import { TProposalMemo } from "@/Modules/DistributionMemo";
import { toCurrency } from "@/Utils/utils";
import { Inertia } from "@inertiajs/inertia";
import { Table, TableColumnsType, TableProps, Typography } from "antd";
import React from "react";

interface IDistributionMemoProposalListProps extends TableProps<any> {
    proposalMemo: IPaginateResponse<TProposalMemo>;
    showTitle?: boolean;
    onPagingChange?: (page: number, pageSize: number) => void;
}

const DistributionMemoProposalList: React.FC<
    IDistributionMemoProposalListProps
> = ({ proposalMemo, ...rest }) => {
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

    const handlePagingChange = (page: number, pageSize: number) => {
        rest.onPagingChange(page, pageSize);
    };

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
                    onChange: handlePagingChange,
                    // onChange: (page, pageSize) => {
                    //     Inertia.visit(window.location.pathname, {
                    //         data: {
                    //             page: page,
                    //             per_page: pageSize,
                    //         },
                    //         preserveState: true,
                    //         preserveScroll: true,
                    //         replace: true,
                    //     });
                    // },
                }}
                showSorterTooltip={false}
            />
        </>
    );
};

export default DistributionMemoProposalList;
