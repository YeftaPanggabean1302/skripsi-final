import { IPaginateResponse, TSelectOption } from "@/Modules/Common";
import { TUserInfo } from "@/Modules/User";

export type TDataMemo = {
    id: number;
    memo_number: string;
    batch: string;
    year: string;
    status: string;
    total_proposal: number;
    attachment: string;
    attachment_url: string;
    description: string;
    attachment_final_id?: string;
};

export type TPropsMemo = {
    data: IPaginateResponse<TDataMemo>;
    yearList: TSelectOption[];
    user: TUserInfo;
};

export type TDataFormMemo = {
    memo_number: string;
    batch: string;
    year: string;
    description: string;
    upload_file: string;
    proposalArray: {
        id_proposal: number;
        total: number;
    }[];
};

export enum MemoStatus {
    DraftMemo = "Draft",
    ApproveMemo = "Upload Final",
    NeedApproval = "Persetujuan",
    Feedback = "Masukan",
    Done = "Done",
}

export type TProposalMemo = {
    id: string;
    title: string;
    type: string;
    sector: string;
    total_budget: string;
    proposer: string;
    location_province: string;
    beneficiary_company_name: string;
};

type ErrorResponse = {
    errors: {
        [key in keyof TDataFormMemo]: string | undefined | null;
    };
};

export type TDistributionMemoCreateProps = {
    proposalMemo: IPaginateResponse<TProposalMemo>;
    templateForm?: string;
    error?: ErrorResponse | null;
};

export type TDistributionMemoUpdateProps = {
    proposalMemo: IPaginateResponse<TProposalMemo>;
    proposalMemoExists?: IPaginateResponse<TProposalMemo>;
    choosenProposal: string[];
    memo: {
        data: TDataMemo;
    };
    templateForm?: string;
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
};
