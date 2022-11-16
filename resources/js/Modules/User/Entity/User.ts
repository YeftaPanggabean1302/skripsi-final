import { TUnreadNotification } from "./../../Notification/Entity/Notification";
import { TDataRole } from "../../Role";

export type TDataUser = {
    id: number;
    email: string;
    username: string;
    name: string;
    division: string;
    phone_numbers: string;
    whatsapp_number: string;
    is_active: boolean;
    role: TDataRole;
    totalUnreadNofications: number;
    unreadNotifications: TUnreadNotification[];
};

export type TFormUser = Omit<
    TDataUser,
    "id" | "role" | "totalUnreadNofications" | "unreadNotifications" | "is_active"
> & {
    roleId: number;
    isActive: boolean;
};

export type TUserInfo = {
    info: TDataUser;
};
