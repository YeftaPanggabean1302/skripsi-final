import React from "react";
import DistributionMemoProposalList from "@/Components/Detail/DistributionMemo/DistributionMemoProposalList";
import { IPaginateResponse } from "@/Modules/Common";
import { TDataProposal } from "@/Modules/Proposals";
import { TableProps } from "antd";
import { TProposalMemo } from "../Entity/DistributionMemo";

interface IDistributionMemoProposalListProps
    extends Omit<TableProps<IPaginateResponse<TProposalMemo>>, "onChange"> {
    proposalMemo: IPaginateResponse<TProposalMemo>;
    onChange?: (selectedRows: TDataProposal[]) => void;
    valueExists?: number[] | string[];
    onPagingChange?: (page: number, pageSize: number) => void;
}

const DistributionMemoProposalListInput = (
    props: IDistributionMemoProposalListProps,
) => {
    const { proposalMemo, onChange, valueExists } = props;

    const [valueExistsArray, setValueExistsArray] = React.useState<number[]>(
        valueExists as number[],
    );

    return (
        <DistributionMemoProposalList
            proposalMemo={proposalMemo}
            rowSelection={{
                type: "checkbox",
                onChange: (
                    selectedRowKeys: React.Key[],
                    selectedRows: TDataProposal[],
                ) => {
                    setValueExistsArray(selectedRowKeys as number[]);
                    onChange(selectedRows);
                },
                getCheckboxProps: (record: TDataProposal) => ({
                    name: record.title,
                }),
                selectedRowKeys: valueExistsArray,
            }}
            onPagingChange={props.onPagingChange}
        />
    );
};

export default DistributionMemoProposalListInput;
