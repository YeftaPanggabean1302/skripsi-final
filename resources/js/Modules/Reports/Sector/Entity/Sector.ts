import { IPaginateResponse } from "@/Modules/Common";
import { TDataProposal } from "@/Modules/Proposals";

export type TDataReportSector = {
    id: number;
    name: string;
    description: string;
    budget_amount: number;
    is_active: boolean;
    year: number;
    created_at: string;
    created_by: string;
    updated_at: string;
    updated_by: string;
    deleted_at: string;
    deleted_by: string;
    proposal: TDataProposal[];
    status: {
        FSA: number;
        SURVEY: number;
        ASSESSMENT: number;
        MEMO: number;
        FPKK: number;
        PKS: number;
        BAST: number;
        SPM: number;
    };
};

type FilterOption = {
    label: string,
    value: string,
}

export type TPropsReportSector = {
    data: IPaginateResponse<TDataReportSector>;
    yearList?: FilterOption[];
    batchList?: FilterOption[];
    subBatchList?: FilterOption[];
};
