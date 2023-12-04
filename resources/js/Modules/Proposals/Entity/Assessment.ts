import { TDataAttachment } from "@/Modules/Attachments";

export type TFormAssessment = {
    handover_type: string;
    stage_percentage: string[];
    upload_file: string;
    approved_budget: number;
};

export type TFormAssessmentWithApproval = {
    handover_type: string;
    stage_percentage: string[];
    upload_file: string;
    approved_budget: number;
    approve: string;
    rejected_number: string;
    with_rejected_document: boolean;
};

export type TFormApprovalAssessment = {
    approve: string;
    notes: string;
    is_generate: boolean;
    rejected_number: string;
};

export type TUploadFinalAssessment = {
    upload_file: string;
};

export type TDataAssessment = {
    id: number;
    handover_type: string;
    handover_method: string;
    stage_percentage: string;
    status: string;
    approved_budget: number;
    attachments: TDataAttachment;
    approvals: TAssessmentApproval[];
};

export type TDataAssessmentDetail = {
    id: number;
    handover_type: string;
    handover_method: string;
    stage_percentage: string;
    status: string;
    approved_budget: number;
    attachments: TDataAttachment[];
    approvals: TAssessmentApproval[];
    phases?: {
        status: string;
        description: string;
        role_id: string | number;
    };
};

export type TAssessmentApproval = {
    approved_by_id: number;
    approved_by_name: string;
    attachment?: Attachment;
    created_at: string;
    id: number;
    notes: string;
    state: string;
};

type Attachment = {
    upload_file: string;
    upload_file_url: string;
};

export enum EAssessmentType {
    Lumpsum = "Lumpsum",
    Termin = "Termin",
}
