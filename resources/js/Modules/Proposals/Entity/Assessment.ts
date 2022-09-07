import { TDataAttachment } from "@/Modules/Attachments";

export type TFormAssessment = {
    handover_type: string;
    handover_method: string;
    stage_percentage: string[];
    upload_file: string;
};

export type TApprovalAssessment = {
    approve: string;
    upload_file: string;
    notes: string;
};

export type TDataAssessment = {
    id: number;
    handover_type: string;
    handover_method: string;
    stage_percentage: string;
    status: string;
    attachment: TDataAttachment;
};

export enum EAssessmentStatus {
    Process = "Proses",
    Draft = "Draft",
    Upload = "Upload",
    Done = "Done",
}
