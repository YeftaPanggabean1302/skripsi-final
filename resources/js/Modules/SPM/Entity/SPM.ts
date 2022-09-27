import { IPaginateResponse } from "@/Modules/Common";

// TODO change data type
export type TDataSPM = any;

// TODO change data type
export type TPropsSPM = {
    data: IPaginateResponse<any>;
};

// TODO change data type
export type TDataFormMemo = any;

export enum SPMStatus {
    DraftSPM = "Draft SPM",
    ApproveSPM = "Approved SPM",
    FeedbackSPM = "Feedback SPM",
}

export enum EDecision {
    Feedback = "Feedback",
    Diterima = "Diterima",
}
