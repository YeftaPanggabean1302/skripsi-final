/* eslint-disable @typescript-eslint/naming-convention */
import { SelectOption } from '@/Components/Form/Inputs/SelectInput';
import { IPaginateResponse } from "@/Modules/Common";
import { TDataUser } from "@/Modules/User";

export type TDataLegalReview = {
    id: number;
    legal_review_number: string;
    proposal_number: string;
    attachments_sheet_upload_file: {
        upload_file: string;
        upload_file_url: string;
    } | null;
    attachments_final_upload_file: {
        upload_file: string;
        upload_file_url: string;
    } | null;
    status: string;
};

export type TFormLegalReview = {
    legal_review_number: string;
    legal_review_submission_id: number;
    pks_id: number;
    description: string;
    upload_file: string;
};

export type TFormApprovalLegalReview = {
    approve: string;
    notes?: string;
};

export type TLegalReviewActivity = {
    id: number;
    log_name: string;
    description: string;
    subject_type: string;
    subject_id: number;
    causer_type: string;
    causer_id: number;
    properties: string;
    created_at: string;
    updated_at: string;
    event: string;
    batch_uuid?: string;
};

export type TLegalReviewApproval = {
    id: number;
    notes?: string;
    state: string;
    approved_by_id?: number;
    approved_by_name?: string;
    created_at: string;
    attachment?: string;
};

export type TLegalReviewAttachment = {
    version?: number;
    upload_file: string;
    upload_file_url: string;
    created_at: string;
    updated_at: string;
};

export type TDataLegalReviewDetail = {
    id: number;
    status: string;
    activities: TLegalReviewActivity[];
    approvals: TLegalReviewApproval[];
    attachment_sheet_submissions: TLegalReviewAttachment[];
    attachment_final_submissions: TLegalReviewAttachment[];
    attachment_sheets: TLegalReviewAttachment[];
    attachment_finals: TLegalReviewAttachment[];
    attachments: TLegalReviewAttachment[];
    description: string;
    pks_id: number;
    legal_review_submission_id?: number;
    legal_review_submission?: {
        description: string;
        id: number;
        phases: {
            description: string;
            role_id: number;
            status: string;
        };
        status: string;
        submission_number: string;
    };
    phases?: {
        description: string;
        role_id: number | string;
        status: string;
    };
    pks: {
        beneficiary_company_name: string;
        description: string;
        id: number;
        pks_number: string;
        proposal_label: string;
        proposal_value: number;
        status: string;
        attachment_sheet: {
            upload_file: string;
            upload_file_url: string;
        };
        attachment_sheets: TLegalReviewAttachment[];
        attachments: TLegalReviewAttachment[];
    };
    legal_review_number: string;
};

export type TPropsLegalReview = {
    data: IPaginateResponse<TDataLegalReview>;
    user: {
        info: TDataUser;
    };
    status_options: SelectOption[];
};

export enum ELegalReviewStatus {
    DRAFT = "Draft",
    APPROVAL_LEGAL_REVIEW = "Persetujuan Legal Review",
    FEEDBACK_LEGAL_REVIEW = "Masukan Legal Review",
    LEGAL_REVIEW_APPROVED_FROM_KADIV_DH = "Legal Review Disetujui Kadiv DH",
    LEGAL_REVIEW_APPROVED_FROM_RECEIVER = "Legal Review Disetujui Penerima",
    LEGAL_REVIEW_UPLOAD_FINAL = "Upload Final Legal Review",
}

export enum EDecision {
    Feedback = "Masukan",
    Approve = "Disetujui",
}
