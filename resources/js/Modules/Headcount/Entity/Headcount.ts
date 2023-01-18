import { IPaginateResponse, LogActivity } from "@/Modules/Common";
import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import { TUserInfo } from "@/Modules/User";

export type TDataHeadcount = {
    id: number;
    headcount_load: string;
    available_budget: number;
    year: number;
    created_at: string;
};

export type TDataHeadcountDisplay = {
    id: number;
    name: string;
    budget: number | string;
    year: number;
    inUsed: boolean;
    created_at: string;
};

export type TFormHeadcounts = Omit<TDataHeadcount, "id" | "created_at">;

export type TPropsHeadcounts = {
    data: IPaginateResponse<TDataHeadcountDisplay>;
    year_options: SelectOption[];
    user: TUserInfo;
};

export type TPropsHeadcount = {
    data: {
        data: TDataHeadcountDisplay;
    };
    logs: LogActivity[];
    user: TUserInfo;
};
