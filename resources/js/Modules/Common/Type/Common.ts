import { OrderDirectionType } from "../../../Enums/Order";

export interface CommonType {
    id: number;
    created_at: string;
    created_by: number;
    updated_at: string;
    updated_by: number;
    deleted_at: string | null;
    deleted_by: number | null;
}

export interface ISortRequest {
    sort?: string;
    order?: OrderDirectionType;
}

export interface IPaginateRequest {
    perPage?: number;
    page?: number;
}

// Index Response

export interface IPaginationMeta {
    page: number;
    perPage: number;
    total: number;
    totalPage: number;
}

export interface IPaginateResponse<T> {
    meta: IPaginationMeta;
    items: Array<T>;
}

export type TSharedDataProps = {
    errors?: ErrorType;
    success?: SuccessType;
};

export type TAttachment = { upload_file: string; upload_file_url: string };

type ErrorValidationType = {
    property: string;
    message: string;
};

export type ErrorType = {
    statusCode: number;
    message: string;
    errors: { [key: string]: string };
};

export type SuccessType = {
    statusCode: number;
    message: string;
};

export type SelectOptionType = {
    value: string;
    label: string;
};

export type SelectOptionColorType = SelectOptionType & {
    color: string;
};

export type SelectOptionBodyType = {
    id: string;
    name: string;
};

export type OptionType = SelectOptionType | SelectOptionBodyType;

export type TSelectOption = {
    value: number;
    label: string;
};

export type LogActivity = {
    causer_name: string;
    causer_role: string;
    created_at: string;
    description: string;
};

export type TLogAttachment = {
    causer_name: string;
    causer_role: string;
    created_at: string;
    attachment: TAttachment;
};

export type LogReminder = {
    created_at: string;
    description: string;
};

export enum EApprovalState {
    PENDING = "Ditunda",
    APPROVED = "Disetujui",
    REJECTED = "Ditolak",
    FEEDBACK = "Masukan",
}
