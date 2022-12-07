import React from "react";
import DistributionMemoProposalList from "@/Components/Detail/DistributionMemo/DistributionMemoProposalList";
import { IPaginateResponse } from "@/Modules/Common";
import { TDataProposal } from "@/Modules/Proposals";
import { TableProps } from "antd";
import { TProposalMemo } from "../Entity/DistributionMemo";

interface IDistributionMemoProposalListProps
    extends Omit<TableProps<IPaginateResponse<TProposalMemo>>, "onChange"> {
    proposalMemo: IPaginateResponse<TProposalMemo>;
    showTitle?: boolean;
    onChange?: (selectedRows: TDataProposal[]) => void;
}

const DistributionMemoProposalListInput = (
    props: IDistributionMemoProposalListProps,
) => {
    const { proposalMemo, onChange } = props;
    return (
        <DistributionMemoProposalList
            proposalMemo={proposalMemo}
            showTitle={false}
            rowSelection={{
                type: "checkbox",
                onChange: (
                    selectedRowKeys: React.Key[],
                    selectedRows: TDataProposal[],
                ) => {
                    onChange(selectedRows);
                },
                getCheckboxProps: (record: TDataProposal) => ({
                    name: record.title,
                }),
            }}
        />
    );
};

export default DistributionMemoProposalListInput;
