import { IPaginateResponse } from "@/Modules/Common";
import { TUserInfo } from "@/Modules/User";
import { attempt } from "lodash";

export type TDataBAST = {
    id: number;
    status: string;
    bast_number: string;
    company_name: string;
    secondary_party: string;
    feedback_note?: string;
    attachment: {
        upload_file: string;
        upload_file_url: string;
    };
    additional_files: {
        attachment_account: {
            upload_file: string;
            upload_file_url: string;
        };
        attachment_invoice?: {
            upload_file: string;
            upload_file_url: string;
        };
        attachment_rab: {
            upload_file: string;
            upload_file_url: string;
        };
        attachment_receipt: {
            upload_file: string;
            upload_file_url: string;
        };
    };
    proposal_name?: string;
    proposal_id: number;
};

export type TPropsBAST = {
    user: TUserInfo;
    data: IPaginateResponse<TDataBAST>;
    statusList: Array<string>;
};

export type TFormBast = {
    bast_number: string;
    company_name: string;
    secondary_party: string;
    proposal_id: number;
    attachment?: string;
    upload_file?: string;
    status: string;
};

export type TProposalBast = {
    beneficiary: string;
    id: number;
    name: string;
    secondary_party: string;
};

export type TDataDecisionBastForm = {
    is_approve: boolean | number;
    notes?: string;
    upload_file?: string;
};

export type TDataFinalUploadBastForm = {
    attachment: string;
};

export enum EDecision {
    Feedback = "Feedback",
    Ditolak = "Ditolak",
}

export enum EBastStatus {
    Process = "Proses",
    Approval = "Persetujuan",
    Draft = "Draft",
    Feedback = "Masukan",
    UploadFinal = "Upload Final",
    Rejected = "Ditolak",
    Done = "Done",
}
