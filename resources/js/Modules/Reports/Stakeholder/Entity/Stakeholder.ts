import { IPaginateResponse } from "@/Modules/Common";

type FilterOption = {
    label: string,
    value: string,
}

export type TDataReportStakeholderBudget = {
    id: number;
    name: string;
    FSA: number;
    SURVEY: number;
    ASSESSMENT: number;
    MEMO: number;
    FPKK: number;
    PKS: number;
    BAST: number;
    SPM: number;
};

export type TPropsReportStakeholderBudget = {
    data: IPaginateResponse<TDataReportStakeholderBudget>;
    yearList?: FilterOption[];
    batchList?: FilterOption[];
    subBatchList?: FilterOption[];
};
