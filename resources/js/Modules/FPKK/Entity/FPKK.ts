import { CommonType, IPaginateResponse } from "../../Common";

export type TDataFPKK = CommonType & {
    number: string;
    name: string;
    attachment: boolean;
    status: string;
};

export type TFormFPKK = {
    number: string;
    name: string;
    attachment: boolean;
    status: string;
};

export type TPropsFPKKs = {
    data: IPaginateResponse<TDataFPKK>;
    moduleOptions: Array<string>;
};

export type TPropsFPKK = {
    data: TDataFPKK;
};
