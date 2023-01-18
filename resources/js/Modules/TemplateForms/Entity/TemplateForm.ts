import { TTemplateFormAttachment } from "@/Modules/Attachments";
import { IPaginateResponse } from "@/Modules/Common";
import { TUserInfo } from "@/Modules/User";

export type TFormTemplateForm = {
    name: string;
    attachment: string;
    isActive: boolean;
};

export type TPropsTemplateForms = {
    data: IPaginateResponse<TDataTemplateForm>;
    user: TUserInfo;
};

export type TDataTemplateForm = {
    id: number;
    name: string;
    is_active: boolean;
    revision: number;
    last_revision_file: string;
    attachments: string;
};

export type TTemplateFormDetail = TDataTemplateForm & {
    attachments: TTemplateFormAttachment[];
    inUsed: boolean;
};
