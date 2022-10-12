import { TAttachment } from "./../../Common/Type/Common";
import { IPaginateResponse } from "@/Modules/Common";
import { TUserInfo } from "@/Modules/User";
import { TDataLocation } from "@/Modules/Locations";

export type TDataProgramMonitoring = {
    id: number;
    company_name: string;
    progress: string;
    proposal_number: string;
    proposal_title: string;
    user_name: string;
    attachments_upload_file: TAttachment;
};

export type TPropsProgramMonitoring = {
    user: TUserInfo;
    data: IPaginateResponse<TDataProgramMonitoring>;
};

export type TPropsProgramMonitoringDetail = {
    user: TUserInfo;
    data: {
        attachments: TAttachment;
        beneficiary_company_name: string;
        id: number;
        locations: Pick<
            TDataLocation,
            "city" | "district" | "postal_code" | "province" | "village"
        >;
        progress: string;
        proposal_number: string;
        title: string;
        user_name: string;
    };
};

export type TFormProgramMonitoring = {
    bast_number: string;
    company_name: string;
    secondary_party: string;
    proposal_id: number;
    attachment?: string;
    upload_file?: string;
    status: string;
};

export type TProposalProgramMonitoring = {
    beneficiary: string;
    id: number;
    name: string;
    secondary_party: string;
};

export type TDataDecisionProgramMonitoringForm = {
    is_approve: boolean | number;
    notes?: string;
    attachment?: string;
    upload_file?: string;
};

export type TDataFinalUploadProgramMonitoringForm = {
    upload_file: string;
    attachment?: string;
};

export enum EDecision {
    Feedback = "Feedback",
    Ditolak = "Ditolak",
}

export enum EProgramMonitoringStatus {
    Process = "Proses",
    Approval = "Persetujuan",
    Draft = "Draft",
    Feedback = "Masukan",
    UploadFinal = "Upload Final",
    Done = "Done",
}
