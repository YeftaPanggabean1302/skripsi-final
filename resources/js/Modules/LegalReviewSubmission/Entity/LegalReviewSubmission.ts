import { IPaginateResponse } from "@/Modules/Common";

export type TDataLegalReviewSubmission = {
    id: number;
    submission_number: string;
    description: string;
    count: number;
    status: string;
    attachment_sheet: {
        upload_file: string;
        upload_file_url: string;
    };
};

export type TDataDraftPKS = {
    attachment_sheet: {
        upload_file: string;
        upload_file_url: string;
    };
    beneficiary_company_name: string;
    id: number;
    pks_number: string;
    proposal_title: string;
    status: string;
};

export type TPropsLegalReviewSubmission = {
    data: IPaginateResponse<TDataLegalReviewSubmission>;
};

export enum EDecision {
    Feedback = "Feedback",
    Ditolak = "Ditolak",
}
