import { IPaginateResponse } from "@/Modules/Common";

type FilterOption = {
    label: string,
    value: string,
}

export type TDataReportStakeholderBudget = {
    id: number;
    title: string;
    is_rejected: boolean;
    phase: number;
    proposal_status: string;
    proposed_budget: string;
    stakeholder_departement: string;
    stakeholder_name: string;
    stakeholder_proposer: string;

};

export type TPropsReportStakeholderBudget = {
    data: IPaginateResponse<TDataReportStakeholderBudget>;
    yearList?: FilterOption[];
    batchList?: FilterOption[];
    subBatchList?: FilterOption[];
};
