import { IPaginateResponse, TSelectOption } from "@/Modules/Common";

export type TDataReminder = {
    id: number;
    name: string;
    duration_day: number;
    remind_day: number;
    is_repeat: boolean;
    is_active: boolean;
    every: string;
    is_whatsapp: boolean;
    is_email: boolean;
    to_value: number;
    to_label: string;
    to_id: number;
    cc: string;
    bcc: string;
    subject: string;
    template_namespace: string;
    template_name: string;
    template_id: number;
    body: string;
    created_at: string;
    created_by: string;
    updated_at: string;
    updated_by: string;
};

export type TFormReminder = {
    name: string;
    duration_day: number;
    remind_day: number;
    is_repeat: boolean;
    is_active: boolean;
    every: string;
    send_via: "email" | "whatsapp";
    to_id: string | null;
    cc: string;
    bcc: string;
    subject: string;
    body: string;
    whatsapp_template_id: number;
};

export type TPropsReminders = {
    data: IPaginateResponse<TDataReminder>;
    province_options: TSelectOption[];
};

export type TPropsReminder = {
    data: TDataReminder;
};
