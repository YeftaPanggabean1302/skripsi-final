import { IPaginateResponse } from "@/Modules/Common";

export type TDataPKS = {
    id: number;
    pks_number: string;
    title: string;
    beneficiary: string;
    attachment: string;
    status: string;
};

export type TPropsPKS = {
    data: IPaginateResponse<TDataPKS>;
};

export type TDataFormPKS = {};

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

export type TCreatePKS = {};

export type TPKSDocument = {};

export type TDataApprovalPKSForm = {
    is_approve: boolean | number;
    notes?: string;
};
