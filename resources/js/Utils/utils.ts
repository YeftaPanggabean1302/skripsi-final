import { Permission } from "@/Enums/Permission";
import { TDataPermission } from "@/Modules/Permission";
import { notification } from "antd";
import { Rule } from "antd/lib/form";
import { format } from "date-fns";
import { id } from "date-fns/locale";

export const getParams = (url: string, paramsName: string): string => {
    const currentUrl = new URL(url);
    const params = new URLSearchParams(currentUrl.search);
    return params.get(paramsName);
};

export const getCurrentQueryParams = () => {
    const params = new URLSearchParams(window.location.search);

    return Array.from(params.keys()).reduce(
        (acc, val) => ({ ...acc, [val]: params.get(val) }),
        {},
    );
};

export const formatDate = (
    date: string | Date,
    pattern = "dd MMMM YYY HH:mm 'WITA'",
): string => {
    return format(new Date(date), pattern, {
        locale: id,
    });
};

export const getBooleanValue = (value: 1 | 0): string => {
    return value === 1 ? "Yes" : "No";
};

export const formatCurrency = (number: number): string => {
    return number?.toLocaleString("id-Id", {
        currency: "idr",
    });
};

export const capitalizeEachWord = (text: string): string => {
    return text
        .toLowerCase()
        .split(" ")
        .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
};

export const isHaveAnyItemIn = (
    arrayToSearch: string[],
    items: string[],
): boolean => {
    return (
        arrayToSearch.filter(function (n) {
            return items.indexOf(n) !== -1;
        }).length > 0
    );
};

export const getInstersec = (itemsA: string[], itemsB: string[]): string[] => {
    return itemsA.filter((n) => {
        return itemsB.indexOf(n) !== -1;
    });
};

export const deleteArrayByValues = (
    arr: string[],
    delVal: string[],
): string[] => {
    for (let i = 0; i < delVal.length; i++) {
        var index = arr.indexOf(delVal[i]);
        if (index !== -1) {
            arr.splice(index, 1);
        }
    }

    return arr;
};

export const checkPermission = (
    permissions: TDataPermission[],
    namePermission: string,
): boolean => {
    const listKeys = permissions.map((permission) => permission.key);
    return listKeys.includes(namePermission.toString());
};

export const camelToSnake = (str: string) =>
    str.replace(/[A-Z]/g, (letter) => `_${letter.toLowerCase()}`);

export const notifySuccess = (text: string) => {
    notification.open({
        message: "Success",
        description: text,
    });
};

export const confirmDelete = (): boolean => {
    return confirm("Apakah anda yakin akan menghapus data ini?");
};

// eslint-disable-next-line @typescript-eslint/explicit-module-boundary-types
export const transformArrayToCommaSeparated = (data: any): string => {
    return data?.replaceAll('"', "")?.replaceAll("[", "")?.replaceAll("]", "");
};

export const checkActiveUrl = (url: string, include = ""): boolean => {
    const pathname = window.location.pathname;

    if (include === "include") {
        return pathname?.includes(url);
    }

    if (pathname === url || pathname.startsWith(url)) {
        return true;
    }

    return false;
};

export const checkFilterActive = (
    filterData: Record<string, any>,
    excludedKeys: string[] = ["page", "order", "sort", "search", "per_page"],
): boolean => {
    const find = Object.keys(filterData).find((key) => {
        return !excludedKeys.includes(key) && !!filterData[key];
    });

    return !!find;
};

type RememberUserParams = {
    username: string;
    password: string;
    remember: boolean;
};

export const rememberUser = ({
    username,
    password,
    remember,
}: RememberUserParams): void => {
    const credentials = JSON.stringify({ username, password, remember });
    localStorage.setItem("_ur", window.btoa(credentials));
};

export const isUserRemembered = (): boolean => {
    return !!localStorage.getItem("_ur");
};

export const clearRememberedUser = (): void => {
    localStorage.removeItem("_ur");
};

export const getRememberedUser = (): RememberUserParams | null => {
    if (isUserRemembered()) {
        const credentials = localStorage.getItem("_ur");
        const decodedCredentials = window.atob(credentials);
        return JSON.parse(decodedCredentials);
    }

    return null;
};

export const MoneyFormatter = new Intl.NumberFormat("id-ID");

export const createYupSync = (schema) =>
    ({
        async validator({ field }, value) {
            await schema.validateSyncAt(field.split(".")[0], {
                [field.split(".")[0]]: value,
            });
        },
    } as unknown as Rule);

export const phoneRegExp = /\+?([ -]?\d+)+|\(\d+\)([ -]\d+)/;

export const createYupSync = (schema) =>
    ({
        async validator({ field }, value) {
            await schema.validateSyncAt(field, {
                [field]: value,
            });
        },
    } as unknown as Rule);
