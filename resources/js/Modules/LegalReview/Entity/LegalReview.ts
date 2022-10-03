import { IPaginateResponse } from "@/Modules/Common";

export type TDataLegalReview = {
    id: number;
    status: string;
};

export type TPropsLegalReview = {
    data: IPaginateResponse<TDataLegalReview>;
};

export enum EDecision {
    Feedback = "Feedback",
    Ditolak = "Ditolak",
}

// TODO change data type
export type TDataSubmissionLegalReview = any;

export type TPropsSubmissionLegalReview = {
    // TODO change data type
    data: IPaginateResponse<any>;
};

// TODO change data type
export type TSubmissionLegalReviewCreateProps = any;

// TODO change data type
export type TSubmissionLegalReviewUpdateProps = any;

// TODO change data type
export type TSubmissionLegalReviewForm = any;

// TODO change data type
export type TSubmissionLegalReviewDetailProps = any;

export enum ESubmissionLegalReviewStatus {
    Process = "Proses",
    Approval = "Persetujuan",
    PICDH = "PIC DH",
    Draft = "Draft",
    Feedback = "Masukan",
    UploadFinal = "Upload Final",
    Done = "Done",
}
