import { IPaginateResponse } from "@/Modules/Common";
import { TUserInfo } from "@/Modules/User";

export type TDataBAST = {
    id: number;
    status: string;
    bast_number: string;
    company_name: string;
    secondary_party: string;
    attachment: string;
    proposal_name?: string;
};

export type TPropsBAST = {
    user: TUserInfo;
    data: IPaginateResponse<TDataBAST>;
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

export enum EDecision {
    Feedback = "Feedback",
    Ditolak = "Ditolak",
}

export enum EBastStatus {
    Process = "Proses",
    Approval = "Persetujuan",
    Draft = "Draft",
    Feeback = "Masukan",
    UploadFinal = "Upload Final",
    Done = "Done",
}
