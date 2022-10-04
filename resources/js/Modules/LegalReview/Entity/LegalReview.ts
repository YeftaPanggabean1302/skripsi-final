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
