import { IPaginateResponse } from "@/Modules/Common";

export type TDataStakeholder = {
    id: number;
    full_name: string;
    departement: string;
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
    | "departement"
    | "scr"
    | "institution"
    | "directorate"
    | "address"
    | "scr_division"
    | "stakeholder_group"
    | "full_name"
    | "phone1"
    | "phone2"
    | "phone3"
    | "phone4"
    | "mobile"
    | "fax1"
    | "fax2"
    | "email1"
    | "email2"
    | "email3"
    | "email4"
>;

export type TPropsStakeholders = {
    data: IPaginateResponse<TDataStakeholder>;
};
