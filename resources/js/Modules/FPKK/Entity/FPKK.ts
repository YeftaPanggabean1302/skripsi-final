import { CommonType, IPaginateResponse } from "../../Common";

export type TDataFPKK = CommonType & {
    number: string;
    name: string;
    attachment: boolean;
    status: string;
};

export type TFormFPKK = {
    fpkk_number: string;
    allocated_budget: string;
    implementation_start_date: Date;
    implementation_end_date: Date;
    activity_name: string;
    activity_description: string;
    status: string;
    proposal_id: number;
    upload_file: string;
    attachment?: string;
};

export type TPropsFPKKs = {
    data: IPaginateResponse<TDataFPKK>;
    moduleOptions: Array<string>;
};

export type TPropsFPKK = {
    data: TDataFPKK;
};

export type TDataApprovalFPKKForm = {
    is_approve: boolean | number;
    notes?: string;
};

export enum FPKKStatus {
    FeedbackFPKK = "Feedback FPKK",
    DraftFPKK = "Draft FPKK",
    ApproveFPKK = "Approve FPKK",
}
