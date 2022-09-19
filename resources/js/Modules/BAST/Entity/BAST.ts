import { IPaginateResponse } from "@/Modules/Common";

export type TDataBAST = {
    id: number;
    status: string;
};

export type TPropsBAST = {
    data: IPaginateResponse<TDataBAST>;
};

export enum EDecision {
    Feedback = "Feedback",
    Ditolak = "Ditolak",
}
