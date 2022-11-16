import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import { IPaginateResponse } from "@/Modules/Common";

export type TDataNotificationSetting = {
    id: number;
    module: string;
    trigger: string;
    to: string;
    to_value?: number;
    to_label?: string;
    cc: string | null;
    bcc: string | null;
    subject: string | null;
    body: string;
    is_whatsapp: boolean;
    is_email: boolean;
    is_active: boolean;
    template_namespace: string | null;
    template_name: string | null;
    created_at: string;
    created_by: string;
    updated_at: string;
    updated_by: string;
};

export type TFormNotificationSetting = {
    module: string;
    trigger: string;
    send_via: string;
    to_id: string;
    cc: string | null;
    bcc: string | null;
    subject: string | null;
    body: string;
    template_namespace: string | null;
    template_name: string | null;
    is_active: boolean;
};

export type TPropsNotificationSettings = {
    data: IPaginateResponse<TDataNotificationSetting>;
    filter_options: SelectOption[];
};

export type TPropsNotificationSetting = {
    data: TDataNotificationSetting;
};
