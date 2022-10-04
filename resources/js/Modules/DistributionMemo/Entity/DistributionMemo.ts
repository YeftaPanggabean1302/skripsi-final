import { IPaginateResponse, TSelectOption } from "@/Modules/Common";
import { string } from "yup";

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

export type TPropsMemo = {
    data: IPaginateResponse<TDataMemo>;
    yearList: TSelectOption[];
};

export type TDataFormMemo = {
    memo_number: string;
    batch: string;
    year: string;
    description: string;
    attachment?: string;
    upload_file?: string;
};

export enum MemoStatus {
    DraftMemo = "Draft Memo",
    ApproveMemo = "Approved Memo",
    NeedApproval = "Need Approval",
    Feedback = "Feedback",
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

type ErrorResponse = {
    errors: {
        memo_number?: string,
        batch?: string,
        year?: string,
        description?: string,
        upload_file?: string,
    };
};

export type TDistributionMemoCreateProps = {
    proposalMemo: IPaginateResponse<TProposalMemo>;
    templateForm?: string;
    error?: ErrorResponse | null;
};

export type TDistributionMemoUpdateProps = {
    proposalMemo: IPaginateResponse<TProposalMemo>;
    choosenProposal: string[];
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

export type TStateMemo = {
    id: number;
    notes: string;
}
