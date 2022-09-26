import { IPaginateResponse, TSelectOption } from "@/Modules/Common";

export type TDataLocation = {
    id: number,
    village: string,
    province: string,
    city: string,
    district: string,
    postal_code: string,
    created_at: string,
    created_by: number,
    updated_at: string,
    updated_by: number,
    deleted_at: string | null,
    deleted_by: number | null,
}

export type TFormLocation = Pick<TDataLocation, "village" | "province" | "city" | "district" | "postal_code">;

export type TPropsLocations = {
    data: IPaginateResponse<TDataLocation>;
    province_options: TSelectOption[];
};

export type TPropsLocation = {
    data: TDataLocation;
};
