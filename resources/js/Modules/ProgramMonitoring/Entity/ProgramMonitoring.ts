import { IPaginateResponse, LogReminder, TAttachment } from "@/Modules/Common";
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
        attachments: TProgramMonitoringAttachment[];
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
        reminder_logs: LogReminder[];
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
    event: string;
    description: string;
    causer_name: string;
    causer_role_name: string;
    created_at: string;
    properties: any[];
};

export type TProgramMonitoringAttachment = {
    id: number;
    causer_name: string;
    causer_role: string;
    upload_file: string;
    upload_file_url: string;
    version?: number;
    created_at: string;
    updated_at: string;
};
