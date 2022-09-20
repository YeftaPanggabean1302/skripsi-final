import { IPaginateResponse } from "@/Modules/Common";

export type TDataPKS = {
    id: number;
    pks_number: string;
    title: string;
    beneficiary: string;
    attachment: string;
    about: string;
    status: string;
};

export type TPropsPKS = {
    data: IPaginateResponse<TDataPKS>;
};

export enum PKSStatus {
    DraftPKS = "Draft PKS",
    FeedbackPKS = "Feedback PKS",
    ApprovePKS = "Approve PKS",
    DraftLRPKS = "Draft LR",
    LRApprovePKS = "LR Approve",
}

export enum PKSDocumentStatus {
    Draft = "Draft",
    Feedback = "Feedback",
    Verified = "Verified",
}

export type TCreatePKS = {
    about: string;
    pic_name2: string;
    number_pks: string;
    upload_file: string;
    proposal_number: string;
};

export type TPKSDocument = {
    id: number;
    name: string;
    attachment: {
        upload_file: string;
    };
    status: string;
};

export type TDataApprovalPKSForm = {
    is_approve: boolean;
    notes: string;
};

export type TDataFinalUploadPKSForm = {
    upload_file: string;
};
