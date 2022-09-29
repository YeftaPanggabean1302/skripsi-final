import { IPaginateResponse } from "@/Modules/Common";

export type TDataDraftPKS = {
    id: number;
    pks_number: string;
    proposal_title: string;
    description: string;
    beneficiary_company_name: string;
    attachment_sheet: {
        upload_file: string;
        upload_file_url: string;
    };
    status: string;
};

export type TDataDetailDraftPKS = {
    id: number;
    pks_number: string;
    proposal_label?: string;
    proposal_value?: number;
    description: string;
    beneficiary: string;
    beneficiary_document_pks: number[];
    attachment_sheets: {
        upload_file: string;
        upload_file_url: string;
    }[];
    status: string;
};

export type TPropsDraftPKS = {
    data: IPaginateResponse<TDataDraftPKS>;
};

export type TCreateDraftPKS = {
    pks_number: string;
    proposal_id: number;
    description: string;
    upload_file: string;
    support_document_ids: number[];
};

export type DraftPKSProposal = {
    beneficiary_id: number;
    beneficiary_company_name: string;
    list_beneficiary_documents: {
        beneficiary_document_id: number;
        support_document_name: string;
        beneficiary_attachment: {
            upload_file: string;
            upload_file_url: string;
        };
    }[];
};
export type TDraftPKSDocument = {
    key: number;
    id: number;
    name: string;
    attachment: {
        upload_file: string;
    };
    status: string;
};
export enum DraftPKSStatus {
    DRAFT = "Draft",
    LEGAL_REVIEW_REQUEST = "Permohonan Legal Review",
}
