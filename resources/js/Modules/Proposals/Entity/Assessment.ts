import { EApprovalState } from "@/Modules/Approvals";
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
    status: EApprovalState;
    attachment: TDataAttachment;
    approvals: TAssessmentApproval[];
};

export type TAssessmentApproval = {
    approved_by_id: number;
    approved_by_name: string;
    attachment?: string;
    created_at: string;
    id: number;
    notes: string;
    state: EAssessmentStatus;
};

export enum EAssessmentStatus {
    Process = "Proses",
    Draft = "Draft",
    Upload = "Upload",
    Done = "Done",
}
