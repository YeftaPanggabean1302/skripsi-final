import { IPaginateResponse } from "@/Modules/Common";

export type TDataMemo = {
    id: number;
    memo_number: string;
    batch: string;
    year: string;
    status: string;
    total_proposal: number;
    attachment: string;
};

export type TPropsMemo = {
    data: IPaginateResponse<TDataMemo>;
};

export enum MemoStatus {
    DraftMemo = "Draft Memo",
    ApproveMemo = "Approve Memo",
}
