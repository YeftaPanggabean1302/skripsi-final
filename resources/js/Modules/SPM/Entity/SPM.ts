import { IPaginateResponse, TAttachment } from "@/Modules/Common";
import { TUserInfo } from "@/Modules/User";

export type TDataSPM = {
    attachment: string;
    beneficiary_name: string;
    id: number;
    payment_amount: string;
    spm_number: string;
    status: string;
};

export type TPropsSPM = {
    data: IPaginateResponse<TDataSPM>;
    user: TUserInfo;
    statusList: string[];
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

export type TPropsEditSPM = TPropsCreateSPM & {
    id: number;
    // TODO change data type
    data: any;
};

export type TDataFormSPM = {
    spm_number: string;
    beneficiary_name: string;
    payment_amount: string;
    payment_type: string;
    status: string;
    proposal_id?: number;
    attachment: string;
    beneficiary_document_ids?: Array<number>;
    upload_file?: string;
};

export type TSPMProposalBeneficiaryDocument = {
    document_attachment: TAttachment;
    document_id: number;
    document_name: string;
};

export type TDataSPMProposal = {
    assessment_attachment: TAttachment;
    bast_attachment: TAttachment;
    beneficiary: {
        company_name: string;
        bank_ref_name: string;
        bank_name: string;
        bank_account_number: string;
        bank_branch_office: string;
    };
    fpkk_attachment: TAttachment;
    listBeneficiaryDocuments: TSPMProposalBeneficiaryDocument[];
    payment_amount: string;
    pks_attachment: TAttachment;
    proposal_id: number;
    proposal_name: string;
};

export enum SPMStatus {
    Process = "Proses",
    Feedback = "Masukan",
    Approval = "Persetujuan",
    Draft = "Draft",
    UploadFinal = "Upload Final",
    Done = "Done",
}

export enum EDecision {
    Feedback = "Feedback",
    Diterima = "Diterima",
}
