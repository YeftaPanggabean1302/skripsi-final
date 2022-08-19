import { IPaginateResponse } from "@/Modules/Common";

export type TDataProposal = {
    id: number;
    village: string;
    province: string;
    city: string;
    district: string;
    postal_code: string;
    created_at: string;
    created_by: number;
    updated_at: string;
    updated_by: number;
    deleted_at: string | null;
    deleted_by: number | null;
};

export type TFormProposal = Pick<
    TDataProposal,
    "village" | "province" | "city" | "district" | "postal_code"
>;

export type TPropsProposals = {
    data: IPaginateResponse<TDataProposal>;
};

export type TPropsProposal = {
    data: TDataProposal;
};
