import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import { IPaginateResponse } from "@/Modules/Common";
import { TUserInfo } from "@/Modules/User";

export type TDataDraftPKS = {
    id: number;
    pks_number: string;
    proposal_title: string;
    proposal_sector_name: string;
    proposal_location_province: string;
    proposal_approved_budget: string;
    description: string;
    beneficiary_company_name: string;
    attachment_sheet: {
        upload_file: string;
        upload_file_url: string;
    };
    attachment_final: {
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
    beneficiary_id: number;
    beneficiary_company_name: string;
    beneficiary_document_ids: number[];
    attachment_sheets: {
        upload_file: string;
        upload_file_url: string;
    }[];
    attachment_finals: {
        upload_file: string;
        upload_file_url: string;
    }[];
    attachment_final: {
        upload_file: string;
        upload_file_url: string;
    };
    attachment_sheet: {
        upload_file: string;
        upload_file_url: string;
    };
    status: string;
};

export type TPropsDraftPKS = {
    data: IPaginateResponse<TDataDraftPKS>;
    draft_pks_status_options: SelectOption[];
    user: TUserInfo;
};

export type TCreateDraftPKS = {
    pks_number?: string;
    proposal_id: number;
    description: string;
    upload_file: string;
    support_document_ids: number[];
};

export type DraftPKSProposal = {
    beneficiary_documents_id: number;
    support_document_id: number;
    support_documents_name: string;
    attachment: {
        upload_file: string;
        upload_file_url: string;
    };
};

export type TDraftPKSDocument = {
    key: number;
    id: number;
    name: string;
    support_documents_name: string;
    attachment: {
        upload_file: string;
        upload_file_url: string;
    };
    status: string;
    beneficiary_documents_id: number;
    support_document_id: number;
};
export enum DraftPKSStatus {
    DRAFT = "Draft",
    // eslint-disable-next-line @typescript-eslint/naming-convention
    LEGAL_REVIEW_REQUEST = "Permohonan Legal Review",
}
