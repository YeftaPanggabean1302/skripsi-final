import { IPaginateResponse } from "@/Modules/Common";

export type TDataSector = {
    id: number,
    name: string,
    description: string,
    status: boolean,
    created_by: number,
    created_at: string,
    modified_by: number,
    modified_at: string,
    year: number,
    budget_amount: number,
    is_active: boolean,
}

export type TFormSectors = Omit<TDataSector, "id" | "created_at" | "created_by" | "modified_at" | "modified_by">;

export type TPropsSectors = {
    data: IPaginateResponse<TDataSector>;
};

export type TPropsSector = {
    data: TDataSector;
};
