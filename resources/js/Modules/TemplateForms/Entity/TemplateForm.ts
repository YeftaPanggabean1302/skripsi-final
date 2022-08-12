import { IPaginateResponse } from "@/Modules/Common";

export type TFormTemplateForm = {
    name: string;
    attachment: string;
    status: string;
}

export type TPropsTemplateForms = {
    data: IPaginateResponse<TDataTemplateForm>
}

export type TDataTemplateForm = {
    id: number;
    name: string;
    is_active: boolean;
    revision: number;
    last_revision_file: string;
}

export type TInputTemplateForm = {
    name: string;
    attachment: string;
    isActive: boolean;
}
