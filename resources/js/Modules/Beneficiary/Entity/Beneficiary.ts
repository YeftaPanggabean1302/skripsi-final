import { CommonType, IPaginateResponse } from "../../Common";

export type TDataBeneficiary = CommonType & {
    company_name: string;
    address: string;
    pic_name1: string;
    pic_name2: string;
    position1: string;
    position2: string;
    bank_ref_name: string;
    bank_name: string;
    bank_account_number: string;
    bank_branch_office: string;
};

export type TFormBeneficiary = {
    company_name: string;
    address: string;
    pic_name1: string;
    pic_name2: string;
    position1: string;
    position2: string;
    bank_ref_name: string;
    bank_name: string;
    bank_account_number: string;
    bank_branch_office: string;
};

export type TPropsBeneficieries = {
    data: IPaginateResponse<TDataBeneficiary>;
};

export type TPropsBeneficiary = {
    data: TDataBeneficiary;
};
