import { TDataRole } from "../../Role";

export type TDataUser = {
    id: number;
    email: string;
    username: string;
    name: string;
    division: string;
    phone_numbers: string;
    whatsapp_number: string;
    role: TDataRole;
};

export type TFormUser = Omit<TDataUser, "id" | "role"> & {
    roleId: number;
    isActive: boolean;
};

export type TUserInfo = {
    info: TDataUser;
};
