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
    attachment_memo: TAttachment;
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
    ApprovalPKS = "Persetujuan PKS",
    ProcessUpdatePKS = "Proses Update PKS",
    FeedbackPKS = "Feedback PKS",
    UploadFinalPKS = "Upload Final PKS",
    ApprovedPKS = "PKS Disetujui",
    UploadVerbalSheetPKS = "Upload Lembar Verbal",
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
    beneficiary_documents_id: number;
    support_document_id: number;
};

export type TDataApprovalPKSForm = {
    approve: string;
    notes: string;
};

export type TDataFinalUploadPKSForm = {
    upload_file: string;
};
