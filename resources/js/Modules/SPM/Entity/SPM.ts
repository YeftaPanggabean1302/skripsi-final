import {
    IPaginateResponse,
    LogActivity,
    LogReminder,
    TAttachment,
    TLogAttachment,
} from "@/Modules/Common";
import { TUserInfo } from "@/Modules/User";

export type TDataSPMProposal = {
    assessment_attachment: TAttachment;
    bast_attachment: TAttachment;
    beneficiary: {
        id:string;
        company_name: string;
        bank_ref_name: string;
        bank_name: string;
        bank_account_number: string;
        bank_branch_office: string;
    };
    fpkk_attachment: TAttachment;
    listBeneficiaryDocuments: TSPMProposalBeneficiaryDocument[];
    pks_attachment: TAttachment;
    distribution_memo_attachment: TAttachment;
    payment_amount: string;
    proposal_name: string;
    proposal_id: number;
};

export type TDataSPM = {
    attachment: TAttachment;
    beneficiary_name: string;
    id: number;
    payment_amount: string;
    spm_number: string;
    status: string;
};

export type TPropsSPM = {
    data: IPaginateResponse<TDataSPM>;
    user: TUserInfo;
    spmStatuses: Array<string>;
};

export type TSPMPhase = {
    role_id: number;
    role_name: string;
    user_id?: number;
    user_name?: string;
};

export type TPropsSPMDetail = {
    data: TDataSPMProposal & {
        status: string;
        spm_attachment: TAttachment;
        feedback_note: string;
        spm_data: Omit<TDataSPM, "id"> & {
            spm_id: number;
            payment_type: string;
            created_by: number;
        };
        beneficiary: {
            beneficiary_id: string;
            bank_account_number: string;
            bank_branch_office: string;
            bank_name: string;
            bank_ref_name: string;
        };
    };
    user: TUserInfo;
    logs: LogActivity[];
    currentPhase: {
        data: TSPMPhase;
    };
    attachmentLogs: TLogAttachment[];
    reminder_logs: LogReminder[];
};

export type TPropsCreateSPM = {
    proposals: {
        id: number;
        name: string;
    }[];
    spmAttachmentTemplate: string;
    user: TUserInfo;
    paymentTypes: string[];
};

export type TPropsEditSPM = TPropsCreateSPM &
    TPropsSPMDetail & {
        isRevision: boolean;
    };

export type TDataFormSPM = {
    spm_number: string;
    beneficiary_name: string;
    payment_amount: string;
    payment_type: string;
    status: string;
    proposal_id?: number | string;
    attachment: string;
    beneficiary_document_ids?: Array<number>;
    upload_file?: string;
};

export type TSPMProposalBeneficiaryDocument = {
    document_attachment: TAttachment;
    document_id: number;
    support_document_id: number;
    document_name: string;
    is_selected?: boolean;
};

export type TDataDecisionSPMForm = {
    is_approve: boolean | number;
    user_id: number;
    role_id: number;
    notes?: string;
    attachment?: string;
    upload_file?: string;
    role_ids: number[];
    user_ids?: number[];
};

export type TDataFinalUploadSPMForm = {
    upload_file: string;
    attachment?: string;
};

export enum SPMStatus {
    Process = "Proses",
    Feedback = "Masukan",
    Approval = "Persetujuan",
    Draft = "Draft",
    Rejected = "Ditolak",
    UploadFinal = "Upload Final",
    Done = "Done",
}

export enum EDecision {
    Feedback = "Feedback",
    Diterima = "Diterima",
}

export enum ESpmType {
    LTE200m = 1, // SPM tipe 1 saat anggaran <= 200 juta
    MT200mLTE500m = 2, // SPM tipe 2 saat anggaran > 200 juta dan <= 500 juta
    MT500m = 3, // SPM tipe 3 saat anggaran > 500 juta
}
