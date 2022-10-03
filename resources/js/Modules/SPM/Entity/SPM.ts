import { IPaginateResponse } from "@/Modules/Common";
import { TUserInfo } from "@/Modules/User";

// TODO change data type
export type TDataSPM = any;

// TODO change data type
export type TPropsSPM = {
    data: IPaginateResponse<any>;
};

export type TPropsCreateSPM = {
    proposals: {
        id: number;
        name: string;
    }[];
    spmAttachmentTemplate: string;
    user: TUserInfo;
};

export type TDataFormSPM = {
    spm_number: string;
    beneficiary_name: number;
    payment_amount: number;
    payment_type: string;
    status: string;
    proposal_id: number;
    attachment: string;
    beneficiary_document_ids: Array<number>;
};

// TODO change data type
export type TDataSPMProposal = any;

export enum SPMStatus {
    DraftSPM = "Draft SPM",
    ApproveSPM = "Approved SPM",
    FeedbackSPM = "Feedback SPM",
}

export enum EDecision {
    Feedback = "Feedback",
    Diterima = "Diterima",
}
