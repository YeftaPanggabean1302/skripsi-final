import { IPaginateResponse } from "@/Modules/Common";
import { TDataProposal } from "@/Modules/Proposals";

type FilterOption = {
    label: string,
    value: string,
}

export type TDataReportSector = {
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

export type TPropsReportSector = {
    data: IPaginateResponse<TDataReportSector>;
    yearList?: FilterOption[];
    batchList?: FilterOption[];
    subBatchList?: FilterOption[];
};

export type TDataReportSectorRecap = {
    id: number;
    name: string;
    allocation: number;
    allocation_percentage: number;
    commitment: number;
    commitment_percentage: number;
    realization: number;
    realization_percentage: number;
};

export type TPropsReportSectorRecap = {
    data: IPaginateResponse<TDataReportSectorRecap>;
    yearList?: FilterOption[];
};

type TDataReportBudgetBatch = {
    allocation: number;
    allocation_percentage: number;
    commitment: number;
    commitment_percentage: number;
};

export type TDataReportSectorBudget = {
    id: number;
    name: string;
    batch_1: TDataReportBudgetBatch;
    batch_2: TDataReportBudgetBatch;
    batch_3: TDataReportBudgetBatch;
};

export type TPropsReportSectorBudget = {
    data: IPaginateResponse<TDataReportSectorBudget>;
    yearList?: FilterOption[];
};
