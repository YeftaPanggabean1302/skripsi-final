import { TDataUser, TUserInfo } from "@/Modules/User";
import { CommonType, IPaginateResponse } from "@/Modules/Common";

export type TDataFPKK = CommonType & {
    fpkk_number: string;
    activity_name: string;
    created_by: string;
    attachment: {
        upload_file: string;
        upload_file_url: string;
    };
    status: string;
    activity_description: string;
    assessment_attachment?: {
        upload_file: string;
        upload_file_url: string;
    };
    id: string;
    feedback_note?: string;
    implementation_end_date: string;
    implementation_start_date: string;
    memo_attachment?: {
        upload_file: string;
        upload_file_url: string;
    };
    proposal_name: string;
    proposal_id: string;
    allocated_budget?: number | string;
    headcount_status?: string;
    director_count: number;
    proposer_role_name: string;
    memo_number: number;
    memo_updated_at: string;
    proposal_number_name?: string;
};

export type TDataFPKKProposal = {
    assessmentAttachment?: {
        upload_file: string;
        upload_file_url: string;
    };
    budget: number;
    id: number;
    memoAttachment?: {
        upload_file: string;
        upload_file_url: string;
    };
    name: string;
};

export type TFormFPKK = {
    fpkk_number: string;
    allocated_budget: string;
    implementation_start_date: Date;
    implementation_end_date: Date;
    activity_name: string;
    activity_description: string;
    status: string;
    proposal_id?: number | string;
    attachment: string;
};

export type TFormHeadcountFPKK = {
    headcount_id: number;
};

export type TPropsFPKKs = {
    data: IPaginateResponse<TDataFPKK>;
    moduleOptions: Array<string>;
    fpkkStatuses: Array<string>;
    user: TUserInfo;
};

export type TPropsFPKK = {
    data: {
        data: TDataFPKK;
    };
    headcountData?: {
        test: "";
    };
    user: {
        info: TDataUser;
    };
};

export type TDataApprovalHeadcountFPKKForm = {
    is_approve: boolean | number;
    notes?: string;
};

export type TDataApprovalFPKKForm = {
    is_approve: boolean | number;
    notes?: string;
    attachment?: string;
    user_ids: number[];
    user_id?: number;
    role_id: number;
};

export enum EFPKKStatus {
    Process = "Proses",
    Feedback = "Masukan",
    Approval = "Persetujuan",
    Draft = "Draft",
    UploadFinal = "Upload Final",
    Done = "Done",
}

export enum EHeadcountStatus {
    APPROVAL = "Persetujuan",
    DONE = "Done",
    FEEDBACK = "Masukan",
}

export type FPKKPhase = {
    role_id: number;
    role_name: string;
    user_id?: number;
    user_name?: string;
};
