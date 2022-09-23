import { TDataUser } from "@/Modules/User";
import { CommonType, IPaginateResponse } from "../../Common";

export type TDataFPKK = CommonType & {
    fpkk_number: string;
    activity_name: string;
    created_by: string;
    attachment: boolean;
    status: string;
    activity_description: string;
    assessment_attachment: string;
    id: string;
    implementation_end_date: string;
    implementation_start_date: string;
    memo_attachment: string;
    proposal_name: string;
    allocated_budget?: number;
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
};

export type TPropsFPKKs = {
    data: IPaginateResponse<TDataFPKK>;
    moduleOptions: Array<string>;
};

export type TPropsFPKK = {
    data: {
        data: TDataFPKK;
    };
    headcountData?: {
        test: "";
    };
    user: {
        info: TDataUser;
    };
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
