import { CommonType, IPaginateResponse } from "../../Common";

export type TDataBeneficiaryDocument = CommonType & {
    name: string;
    module: string;
    attachment: string;
};

export type TFormBeneficiaryDocument = {
    support_document: string;
    // module: string;
    attachment: string;
};

export type TPropsBeneficiaryDocuments = {
    data: IPaginateResponse<TDataBeneficiaryDocument>;
};

export type TPropsBeneficiaryDocument = {
    data: TDataBeneficiaryDocument;
};
