import { CommonType, IPaginateResponse } from "../../Common";

export type TDataSupportDocument = CommonType & {
    name: string;
    module: string;
    is_active: boolean;
    document_types: string;
    version?: string;
    inUsed: boolean;
};

export type TFormSupportDocument = {
    name: string;
    module: string;
    is_active: boolean;
    document_types: string[];
};

export type TPropsSupportDocuments = {
    data: IPaginateResponse<TDataSupportDocument>;
    moduleOptions: Array<string>;
};

export type TPropsSupportDocument = {
    data: TDataSupportDocument;
};
