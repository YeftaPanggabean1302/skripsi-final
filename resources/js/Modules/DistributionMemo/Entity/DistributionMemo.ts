import { IPaginateResponse } from "@/Modules/Common";

export type TDataMemo = {
    id: number;
    memo_number: string;
    batch: string;
    year: string;
    status: string;
    total_proposal: number;
    attachment: string;
    description: string;
    attachment_final_id?: string;
};

type YearOption = {
    label: string,
    value: string,
}

export type TPropsMemo = {
    data: IPaginateResponse<TDataMemo>;
    yearList: YearOption[]
};

export type TDataFormMemo = {
    memo_number: string;
    batch: string;
    year: string;
    description: string;
    status: string;
    attachment?: string;
    upload_file?: string;
};

export enum MemoStatus {
    DraftMemo = "Draft Memo",
    ApproveMemo = "Approved Memo",
    NeedApproval = "Need Approval",
}

export type TProposalMemo = {
    id: string;
    title: string;
    type: string;
    sector: string;
    total_budget: string;
    proposer: string;
    location_province: string;
};

export type TDistributionMemoCreateProps = {
    proposalMemo: IPaginateResponse<TProposalMemo>;
};

export type TDistributionMemoUpdateProps = {
    proposalMemo: IPaginateResponse<TProposalMemo>;
    memo: {
        data: TDataMemo;
    };
};

export type TProposalRecap = {
    sector: string;
    total_budget: number;
    sub_total: number;
    proposals?: Array<TProposalMemo>;
};

export type TDataApprovalMemoForm = {
    is_approve: boolean | number;
    notes?: string;
};

export type TDataUploadFinal = {
    upload_file: string;
};
