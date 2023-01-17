import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import { IPaginateResponse, TSelectOption } from "@/Modules/Common";
import { TUserInfo } from "@/Modules/User";

export type TDataLocation = {
    id: number;
    village: string;
    province: string;
    city: string;
    district: string;
    postal_code: string;
    region: string;
    inUsed: boolean;
    created_at: string;
    created_by: number;
    updated_at: string;
    updated_by: number;
    deleted_at: string | null;
    deleted_by: number | null;
};

export type TFormLocation = Pick<
    TDataLocation,
    "village" | "province" | "city" | "district" | "postal_code" | "region"
>;

export type TPropsLocations = {
    data: IPaginateResponse<TDataLocation>;
    province_options: TSelectOption[];
    region_options: string[];
    user: TUserInfo;
};

export type TPropsLocation = {
    data: TDataLocation;
    region_options: SelectOption[];
    user: TUserInfo;
};
