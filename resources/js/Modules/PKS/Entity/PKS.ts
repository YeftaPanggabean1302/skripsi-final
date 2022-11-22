import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import { IPaginateResponse, TAttachment } from "@/Modules/Common";

export type TDataPKS = {
    id: number;
    pks_number: string;
    proposal_title: string;
    beneficiary_id: number;
    beneficiary_company_name: string;
    attachment_sheet: TAttachment;
    attachment_final: TAttachment;
    attachment_verbals: TAttachment[];
    attachment_finals: TAttachment[];
    description: string;
    status: string;
    phases: {
        id: number;
        role_id: number;
    };
    approvals: Array<{ notes: string }>;
};

export type TPropsPKS = {
    data: IPaginateResponse<TDataPKS>;
    pks_status_options: SelectOption[];
};

export enum PKSStatus {
    DraftPKS = "Draft PKS",
    FeedbackPKS = "Feedback PKS",
    ApprovePKS = "Approve PKS",
    DraftLRPKS = "Draft LR",
    LRApprovePKS = "LR Approve",
    ProcessUpdatePKS = "Proses Update PKS",
    ApprovalPKS = "Persetujuan PKS",
    UploadVerbalSheetPKS = "Upload Lembar Verbal",
    UploadFinalPKS = "Upload Final PKS",
    DonePKS = "DONE PKS",
    ApprovedPKS = "PKS Disetujui",
}

export enum PKSDocumentStatus {
    Draft = "Draft",
    Feedback = "Feedback",
    Verified = "Verified",
}

export type TCreatePKS = {
    about: string;
    pic_name2: string;
    number_pks: string;
    upload_file: string;
    proposal_number: string;
};

export type TPKSDocument = {
    id: number;
    support_documents_name: string;
    attachment: {
        upload_file: string;
        upload_file_url: string;
    };
    status: string;
};

export type TDataApprovalPKSForm = {
    approve: string;
    notes: string;
};

export type TDataFinalUploadPKSForm = {
    upload_file: string;
};
