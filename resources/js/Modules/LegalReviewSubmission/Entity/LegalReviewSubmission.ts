/* eslint-disable @typescript-eslint/naming-convention */
import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import { IPaginateResponse, LogReminder } from "@/Modules/Common";
import { TDataUser } from "@/Modules/User";

export type TDataLegalReviewSubmission = {
    id: number;
    submission_number: string;
    description: string;
    count: number;
    status: string;
    attachment_sheet: {
        upload_file: string;
        upload_file_url: string;
    } | null;
    attachment_final: {
        upload_file: string;
        upload_file_url: string;
    } | null;
};
export type TLegalReviewSubmissionTable = {
    title:string;
    key:number;
    dataIndex:string;
    sorter:boolean;
};

export type TLegalReviewSubmissionActivity = {
    id: number;
    log_name: string;
    description: string;
    subject_type: string;
    subject_id: number;
    causer_type: string;
    causer_id: number;
    causer_name: string | null;
    causer_role_name: string | null;
    properties: string;
    created_at: string;
    updated_at: string;
    event: string;
    batch_uuid?: string;
};

type TLegalReviewSubmissionApproval = {
    id: number;
    notes?: string;
    state: string;
    approved_by_id?: number;
    approved_by_name?: string;
    created_at: string;
    attachment?: string;
};

export type TLegalReviewSubmissionAttachment = {
    id: number;
    causer_name: string;
    causer_role: string;
    upload_file: string;
    upload_file_url: string;
    version?: number;
    created_at: string;
    updated_at: string;
};

export type TLegalReviewSubmissionPksUser = {
    pks_id: number;
    user_id?: number | null;
    user_name?: string | null;
};

export type TDataLegalReviewSubmissionDetail = {
    id: number;
    status: string;
    activities: TLegalReviewSubmissionActivity[];
    approvals: TLegalReviewSubmissionApproval[];
    attachment_sheets: TLegalReviewSubmissionAttachment[];
    attachment_finals: TLegalReviewSubmissionAttachment[];
    attachments: TLegalReviewSubmissionAttachment[];
    reminder_logs: LogReminder[];
    description: string;
    legalReviewSubmissionPksUser: TLegalReviewSubmissionPksUser[];
    phases: {
        description: string;
        role_id: number;
        status: string;
    };
    submission_number: string;
};

export type TFormLegalReviewSubmission = {
    submission_number: string;
    description: string;
    upload_file: string;
    pks_ids: number[];
};

export type TFormAddPicDh = {
    pic_dh_ids: {
        pks_id: number;
        user_id: number;
    }[];
};

export type TPropsLegalReviewSubmission = {
    data: IPaginateResponse<TDataLegalReviewSubmission>;
    status_options: SelectOption[];
    user: {
        info: TDataUser;
    };
};

export type TDataApprovalLegalReviewSubmission = {
    approve: string;
    upload_file: string;
    notes?: string;
};

export enum ELegalReviewSubmissionStatus {
    DRAFT = "Draft",
    APPROVAL_LEGAL_REVIEW_REQUEST = "Persetujuan Permohonan Legal Review",
    FEEDBACK_LEGAL_REVIEW_REQUEST = "Masukan Permohonan Legal Review",
    APPROVED_LEGAL_REVIEW_REQUEST = "Disetujui Permohonan Legal Review",
    ADD_PIC_DH = "Tambah PIC DH",
    CREATED_LEGAL_REVIEW = "Pembuatan Legal Review",
    UPLOAD_LEGAL_REVIEW_REQUEST = "Upload Final Permohonan Legal Review",
}

export enum EDecision {
    Feedback = "Masukan",
    Approved = "Disetujui",
}
