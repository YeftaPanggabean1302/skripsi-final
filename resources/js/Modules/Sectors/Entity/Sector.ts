import { IPaginateResponse } from "@/Modules/Common";
import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import { TUserInfo } from "@/Modules/User";

export type TDataSector = {
    id: number;
    name: string;
    description: string;
    created_by: number;
    created_at: string;
    modified_by: number;
    modified_at: string;
    year: number;
    budget_amount: number;
    is_active: boolean;
    inUsed: boolean;
};

export type TFormSectors = Omit<
    TDataSector,
    | "id"
    | "created_at"
    | "created_by"
    | "modified_at"
    | "modified_by"
    | "inUsed"
>;

export type TPropsSectors = {
    data: IPaginateResponse<TDataSector>;
    year_options: SelectOption[];
    user: TUserInfo;
};

export type TPropsSector = {
    data: TDataSector;
    user: TUserInfo;
};
