import {
    IPaginateResponse,
    TAttachment,
} from "@/Modules/Common";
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
        attachment: TAttachment;
        attachments: TAttachment[];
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
        activities: TProgramMonitoringActivity[];
    };
};

export type TFormProgramMonitoring = {
    proposal_id: number;
    proposal_title: string;
    company_name: string;
    user_name: string;
    location: string;
    progress: number;
    upload_file: string;
};

export type TPropsCreateProgramMonitoring = {
    user: TUserInfo;
    template: string;
};

export type TPropsEditProgramMonitoring = {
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
        proposal_id: number;
        proposal_number: string;
        proposal_title: string;
        user_name: string;
    };
    download_template_program_monioring: string;
};

export type TProgramMonitoringActivity = {
    id: number;
    log_name: string;
    description: string;
    subject_type: string;
    subject_id: number;
    causer_type: string;
    causer_id: number;
    properties: string;
    created_at: string;
    updated_at: string;
    event: string;
    batch_uuid?: string;
};

export type TProgramMonitoringAttachment = {
    version?: number;
    upload_file: string;
    upload_file_url: string;
    created_at: string;
    updated_at: string;
};
