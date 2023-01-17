import { SelectOption } from "@/Components/Form/Inputs/SelectInput";
import { IPaginateResponse } from "@/Modules/Common";
import { TUserInfo } from "@/Modules/User";

export type TDataStakeholder = {
    id: number;
    name: string;
    department: string;
    proposer: string;
    scr?: string;
    email1: string;
    email2?: string;
    email3?: string;
    email4?: string;
    title: string;
    institution?: string;
    directorate?: string;
    address: string;
    scr_division: string;
    stakeholder_group: string;
    phone1: string;
    phone2?: string;
    phone3?: string;
    phone4?: string;
    mobile: string;
    fax1?: string;
    fax2?: string;
    is_active: string;
    inUsed: boolean;
    created_at: string;
    created_by: string;
    updated_at: string;
    updated_by: string;
    deleted_at: string;
    deleted_by: string;
};

export type TFormStakeholder = Pick<
    TDataStakeholder,
    | "proposer"
    | "title"
    | "department"
    | "scr"
    | "institution"
    | "directorate"
    | "address"
    | "scr_division"
    | "stakeholder_group"
    | "name"
    | "mobile"
> & {
    phone: string[];
    email: string[];
    fax?: string[];
};

type FilterOption = {
    label: string;
    value: string;
};

export type TPropsStakeholders = {
    data: IPaginateResponse<TDataStakeholder>;
    departmentList: FilterOption[];
    directorateList: FilterOption[];
    scrDivisionList: FilterOption[];
    user: TUserInfo;
};

type ErrorResponse = {
    errors: {
        name?: string;
        department?: string;
        scr?: string;
        institution?: string;
        directorate?: string;
        address?: string;
        scr_division?: string;
        stakeholder_group?: string;
        proposer?: string;
        mobile?: string;
        phone1?: string;
        phone2?: string;
        phone3?: string;
        phone4?: string;
        fax1?: string;
        fax2?: string;
        email1?: string;
        email2?: string;
        email3?: string;
        email4?: string;
    };
};

export type TPropsFormStakeholder = {
    error: ErrorResponse | null;
    titles: SelectOption[];
};
