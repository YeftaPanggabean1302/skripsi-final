import { IPaginateResponse } from "@/Modules/Common";
import { TProposalMemo, TProposalRecap } from "@/Modules/DistributionMemo";
import { formatCurrency } from "@/Utils/utils";
import { Table, TableProps, Typography } from "antd";
import React from "react";

interface DistributionMemoProposalRecapProps extends TableProps<any> {
    proposalMemo: Omit<IPaginateResponse<TProposalMemo>, "meta">;
}

const DistributionMemoProposalRecap: React.FC<
    DistributionMemoProposalRecapProps
> = ({ proposalMemo, ...rest }) => {
    const columns = React.useMemo(
        () => [
            {
                title: "Sektor",
                key: "sector",
                dataIndex: "sector",
                sorter: false,
                width: 300,
            },
            {
                title: "Jumlah (Rp)",
                key: "total_budget",
                dataIndex: "total_budget",
                sorter: false,
                render: (_, record: TProposalRecap) => (
                    <Typography.Text>
                        {formatCurrency(record?.total_budget) || "-"}
                    </Typography.Text>
                ),
                width: 200,
            },
            {
                title: "Sub Total (Rp)",
                key: "sub_total",
                dataIndex: "sub_total",
                render: (_, record: TProposalRecap) => (
                    <Typography.Text>
                        {formatCurrency(record?.sub_total) || "-"}
                    </Typography.Text>
                ),
                sorter: false,
            },
        ],
        [],
    );

    const groupBy = function (xs, key) {
        const groupedItems =
            xs?.reduce(function (rv, x) {
                (rv[x[key]] = rv[x[key]] || []).push(x);
                return rv;
            }, {}) || [];

        const result = Object.keys(groupedItems)?.map(function (key) {
            return {
                sector: key,
                sub_total: groupedItems[key]?.reduce(
                    (a, b) => a + parseInt(b.total_budget),
                    0,
                ),
                proposals: groupedItems[key],
            };
        });

        return result;
    };

    const recapData = React.useMemo(() => {
        return groupBy(proposalMemo?.items, "sector");
    }, [proposalMemo.items]);

    const subTotalProposal = React.useMemo(() => {
        return proposalMemo.items?.reduce(
            (prevValue, currValue) =>
                prevValue + parseInt(currValue.total_budget),
            0,
        );
    }, [proposalMemo.items]);

    return (
        <>
            <Typography.Title level={5} style={{ marginTop: "20px" }}>
                Rekap per Sektor (Proposal yang Dipilih)
            </Typography.Title>

            <Table
                {...rest}
                columns={columns as unknown as TProposalRecap["proposals"]}
                rowKey={(record) => record.sector}
                expandable={{
                    expandedRowRender: (record) => {
                        return record.proposals.map((proposal, index) => {
                            return (
                                <div
                                    style={{ display: "flex" }}
                                    key={proposal?.id}
                                >
                                    <Typography.Text
                                        type="secondary"
                                        style={{
                                            width: "285px",
                                            marginLeft: "60px",
                                        }}
                                    >
                                        {index + 1} . {proposal.title}
                                    </Typography.Text>
                                    <Typography.Text
                                        type="secondary"
                                        style={{
                                            width: "200px",
                                        }}
                                    >
                                        {formatCurrency(
                                            parseInt(proposal.total_budget),
                                        )}
                                    </Typography.Text>
                                    <span></span>
                                </div>
                            );
                        });
                    },
                    rowExpandable: () => true,
                }}
                dataSource={recapData}
                footer={() => (
                    <div
                        style={{
                            backgroundColor: "#E7E8F2",
                            padding: "14px 16px",
                            display: "flex",
                            fontWeight: "bold",
                        }}
                    >
                        <span
                            style={{
                                width: "300px",
                                textAlign: "right",
                            }}
                        >
                            Total
                        </span>
                        <span
                            style={{
                                textAlign: "right",
                                width: "102px",
                            }}
                        >
                            {proposalMemo.items?.length}
                        </span>
                        <span style={{ marginLeft: "127px" }}>
                            {formatCurrency(subTotalProposal)}
                        </span>
                    </div>
                )}
            />
        </>
    );
};

export default DistributionMemoProposalRecap;
