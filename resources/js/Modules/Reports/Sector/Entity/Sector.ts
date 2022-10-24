import { IPaginateResponse } from "@/Modules/Common";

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
    pemantauan: number;
};

export type TPropsReportSector = {
    data: IPaginateResponse<TDataReportSector>;
    yearList?: FilterOption[];
    batchList?: FilterOption[];
    subBatchSemesterList?: FilterOption[];
    subBatchTriwulanList?: FilterOption[];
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
    realization: number;
    commitment: number;
};

export type TDataReportSectorBudget = {
    id: number;
    name: string;
    batch_1: TDataReportBudgetBatch;
    batch_2: TDataReportBudgetBatch;
    batch_3: TDataReportBudgetBatch;
};

export type TDataTotalPerSector = {
    id: number;
    name: string;
    commitment: number;
    commitment_percentage: number;
    realization: number;
    realization_percentage: number;
};

export type TPropsReportSectorBudget = {
    data: IPaginateResponse<TDataReportSectorBudget>;
    yearList?: FilterOption[];
    total?: {
        commitment_total: number;
        commitment_total_percentage: number;
        realization_total: number;
        realization_total_percentage: number;
        total_per_sector: TDataTotalPerSector[];
    };
};
