import { IPaginateResponse, LogReminder } from "@/Modules/Common";
import { TDataUser } from "@/Modules/User";

export type TDataProposal = {
    id: number;
    beneficiary_company_name: string | null;
    location_province: string;
    stakeholder_name: string | null;
    stakeholder_proposer: string | null;
    stakeholder_institution: string | null;
    phase: EProposalPhaseType | null;
    status_fsa: string | null;
    status_survey: string | null;
    status_assessment: string | null;
    title: string;
    is_rejected: boolean;
    is_draft: boolean;
    type: string;
    created_at: string;
    year: string;
};

export type TDataFormProposal = {
    proposal_number: string;
    sector_id: number;
    location_id: number;
    region: string;
    stakeholder_id: number | null;
    beneficiary_id: number | null;
    title: string;
    type: string;
    description: string | null;
    number_of_beneficiary: number;
    proposed_budget: number;
    need_a_survey: boolean;
    stakeholder_department: string | null;
};

export type TDataEditProposal = {
    id: number;
    proposal_number: string;
    sector_id: number;
    sector_name: string | null;
    region: string;
    location_id: number;
    location_name: string | null;
    stakeholder_id: number | null;
    beneficiary_id: number;
    beneficiary_company_name: string | null;
    title: string;
    type: string;
    description: string | null;
    number_of_beneficiary: number;
    proposed_budget: number;
    need_a_survey: boolean;
    stakeholder_institution: string | null;
    stakeholder_proposer: string | null;
    is_draft: boolean;
    status?: EProposalPhaseType;
};

export type TDataProposalDetail = {
    approved_budget: number;
    beneficiary_company_name: string | null;
    beneficiary_address: string | null;
    created_at: string | Date;
    created_by_name: string;
    description: string | null;
    id: number;
    is_draft: boolean;
    is_rejected: boolean;
    location_province: string | null;
    need_a_survey: boolean;
    number_of_beneficiary: string | null;
    proposal_number: string | null;
    proposed_budget: number;
    sector_name: string | null;
    stakeholder_institution: string | null;
    stakeholder_proposer: string | null;
    status_survey: string | null;
    status_fsa: string | null;
    status_assessment: string | null;
    phase: string | null;
    title: string | null;
    type: string | null;
    updated_at: string | Date;
    url_type_tjsl: string | null;
    url_type_smi_share: string | null;
    url_file_assessment?: {
        upload_file_url: string;
    };
    url_file_fsa?: {
        upload_file_url: string;
    };
    url_file_survey?: {
        upload_file_url: string;
    };
    assessment_feedback: string | null;
    assessment_phases?: {
        status: string;
        description: string;
        role_id: string | number;
    };
    activities: TProposalActivity[];
    attachments: TProposalAttachment[];
    reminder_logs: LogReminder[];
    stage_options?: {
        label: string;
        value: string;
    }[]
};

export type TPropsProposals = {
    data: IPaginateResponse<TDataProposal>;
    proposal_status_options: {
        label: string;
        value: string;
    }[];
    proposal_phase_options: {
        label: string;
        value: string;
    }[];
    user: {
        info: TDataUser;
    };
};

export enum EProposalType {
    TJSL = "TJSL",
    SMI_SHARE = "SMI Berbagi",
}

export enum EProposalPhaseType {
    FSA = "FSA",
    SURVEY = "SURVEY",
    ASSESSMENT = "ASSESSMENT",
    DONE = "DONE",
    DITOLAK = "DITOLAK",
}

export enum EProposalStatus {
    Process = "Proses",
    Feedback = "Masukan",
    Approval = "Persetujuan",
    Draft = "Draft",
    Rejected = "Ditolak",
    UploadFinal = "Upload Final",
    Done = "Done",
}

export type TProposalActivity = {
    id: number;
    event: string;
    description: string;
    causer_name: string;
    causer_role_name: string;
    created_at: string;
    properties: any[];
};

export type TProposalAttachment = {
    id: number;
    causer_name: string;
    causer_role: string;
    upload_file: string;
    upload_file_url: string;
    version?: number;
    created_at: string;
    updated_at: string;
};
