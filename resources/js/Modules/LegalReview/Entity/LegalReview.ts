import { IPaginateResponse } from "@/Modules/Common";

export type TDataLegalReview = {
    id: number;
    legal_review_number: string;
    proposal_number: string;
    attachments_upload_file: string;
    status: string;
};

export type TFormLegalReview = {
    legal_review_number: string;
    legal_review_submission_id: number;
    description: string;
    upload_file: string;
};

export type TPropsLegalReview = {
    data: IPaginateResponse<TDataLegalReview>;
};

export enum EDecision {
    Feedback = "Feedback",
    Ditolak = "Ditolak",
}
