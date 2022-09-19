import { TDataAttachment } from "@/Modules/Attachments";

export type TFormAssessment = {
    handover_type: string;
    handover_method: string;
    stage_percentage: string[];
    upload_file: string;
};

export type TFormApprovalAssessment = {
    approve: string;
    upload_file: string;
    notes: string;
};

export type TDataAssessment = {
    id: number;
    handover_type: string;
    handover_method: string;
    stage_percentage: string;
    status: EAssessmentStatus;
    attachment: TDataAttachment;
    approvals: TAssessmentApproval[];
};

export type TDataAssessmentDetail = {
    id: number;
    handover_type: string;
    handover_method: string;
    stage_percentage: string;
    status: EAssessmentStatus;
    attachments: TDataAttachment[];
    approvals: TAssessmentApproval[];
};

export type TAssessmentApproval = {
    approved_by_id: number;
    approved_by_name: string;
    attachment?: Attachment;
    created_at: string;
    id: number;
    notes: string;
    state: EAssessmentStatus;
};

type Attachment = {
    upload_file: string;
    upload_file_url: string;
};

export enum EAssessmentStatus {
    Process = "Proses",
    Draft = "Draft",
    Feedback = "Masukan",
    Upload = "Upload",
    Done = "Done",
}

export enum EAssessmentType {
    Lumpsum = "Lumpsum",
    Termin = "Termin",
}
