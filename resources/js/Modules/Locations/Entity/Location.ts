import { IPaginateResponse } from "@Modules/Common";

export type TDataLocation = {
    id: number,
    name: string,
    province: string,
    city: string,
    distinct: string,
    postal_code: string,
    created_at: string,
    created_by: number,
    updated_at: string,
    updated_by: number,
    deleted_at: string | null,
    deleted_by: number | null,
}

export type TFormLocation = Pick<TDataLocation, "name" | "province" | "city" | "distinct" | "postal_code">;

export type TPropsLocations = {
    data: IPaginateResponse<TDataLocation>;
};

export type TPropsLocation = {
    data: TDataLocation;
};