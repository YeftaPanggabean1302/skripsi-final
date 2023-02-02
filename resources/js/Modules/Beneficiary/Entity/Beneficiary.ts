import { CommonType, IPaginateResponse } from "../../Common";
import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import { TUserInfo } from "@/Modules/User";

export type TDataBeneficiary = CommonType & {
    beneficiary_number: string;
    company_name: string;
    address: string;
    pic_name1: string;
    pic_name2: string;
    position1: string;
    position2: string;
    bank_ref_name: string;
    bank_name: string;
    bank_account_number: number | string;
    bank_branch_office: string;
    inUsed: boolean;
};

export type TFormBeneficiary = {
    beneficiary_number: string;
    company_name: string;
    address: string;
    pic_name1: string;
    pic_name2: string;
    position1: string;
    position2: string;
    bank_ref_name: string;
    bank_name: string;
    bank_account_number: number | string;
    bank_branch_office: string;
};

export type TPropsBeneficieries = {
    data: IPaginateResponse<TDataBeneficiary>;
    company_name_options: SelectOption[];
    user: TUserInfo;
};

export type TPropsBeneficiary = {
    data: TDataBeneficiary;
};

export type TBeneficiaryDocument = {
    attachment: {
        created_at: Date;
        created_by: string;
        id: number;
        module_id: string;
        module_type: string;
        updated_at: Date;
        updated_by: string;
        upload_file: string;
    };
    id: number;
    name: string | null;
    revision: number;
    support_document: {
        created_at: Date;
        created_by: string;
        deleted_at: Date | null;
        deleted_by: Date | null;
        document_types: string;
        id: number;
        is_active: boolean;
        module: string;
        name: string;
        updated_at: Date;
        updated_by: string;
    };
};
