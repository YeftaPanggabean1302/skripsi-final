import { IPaginateResponse } from "@/Modules/Common";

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
