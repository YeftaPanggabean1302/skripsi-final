import { IPaginateResponse } from "@/Modules/Common";

export type TDataProposal = {
    id: number;
    beneficary_company_name: string | null;
    location_province: string;
    stakeholder_name: string | null;
    stakeholder_proposer: string | null;
    status: string | null;
    title: string;
};

export type TFormProposal = Pick<
    TDataProposal,
    | "beneficary_company_name"
    | "location_province"
    | "stakeholder_name"
    | "stakeholder_proposer"
    | "status"
    | "title"
>;

export type TPropsProposals = {
    data: IPaginateResponse<TDataProposal>;
};

export type TPropsProposal = {
    data: TDataProposal;
};
