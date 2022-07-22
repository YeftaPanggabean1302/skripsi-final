import { TDataRole } from "../../Role";

export type TDataUser = {
    id: number;
    email: string;
    username: string;
    name: string;
    division: string;
    role: TDataRole;
};

export type TFormUser = Omit<TDataUser, "id" | "role"> & {
    roleId: number
};

export type TUserInfo = {
    info: Omit<TDataUser, "id">
};
