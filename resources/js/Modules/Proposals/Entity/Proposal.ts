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

export type TDataFormProposal = {
    proposal_number: string;
    sector_id: number;
    location_id: number;
    stakeholder_id: number | null;
    beneficiary_id: number | null;
    title: string;
    type: string;
    description: string | null;
    number_of_beneficary: number;
    proposed_budget: number;
    approved_budget: number;
    need_a_survey: boolean;
    stakeholderDepartment: string | null;
};

export type TDataProposalForm = {
    id: number;
    proposal_number: string;
    sector_id: number;
    location_id: number;
    stakeholder_id: number | null;
    beneficiary_id: number | null;
    title: string;
    type: string;
    description: string | null;
    number_of_beneficary: number;
    proposed_budget: number;
    approved_budget: number;
    need_a_survey: boolean;
    stakeholderDepartment: string | null;
};

export type TPropsProposals = {
    data: IPaginateResponse<TDataProposal>;
};
