import { IPaginateResponse } from "@/Modules/Common";
import { SelectOption } from "@/Components/Form/Inputs/SelectInput";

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
};

export type TPropsWhatsappTemplate = {
    data: {
        data: TDataWhatsappTemplate;
    };
};
