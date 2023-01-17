import { IPaginateResponse } from "@/Modules/Common";
import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import { TUserInfo } from "@/Modules/User";

export type TDataWhatsappTemplate = {
    id: number;
    namespace: string;
    name: string;
    is_active: boolean;
    created_at: string;
};

export type TFormWhatsappTemplate = Omit<
    TDataWhatsappTemplate,
    "id" | "is_active" | "created_at"
>;

export type TPropsWhatsappTemplates = {
    data: IPaginateResponse<TDataWhatsappTemplate>;
    year_options: SelectOption[];
    user: TUserInfo;
};

export type TPropsWhatsappTemplate = {
    data: {
        data: TDataWhatsappTemplate;
    };
    user: TUserInfo;
};
