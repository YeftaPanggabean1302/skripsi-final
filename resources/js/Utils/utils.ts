import { notification } from "antd";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import { UseFormSetError } from "react-hook-form";
import { array } from "yup";
import { Permission } from "../Enums/Permission";

import { ErrorType } from "../Modules/Common";

export const getParams = (url: string, paramsName: string): string => {
    const currentUrl = new URL(url);
    const params = new URLSearchParams(currentUrl.search);
    const paramsValue = params.get(paramsName); // 'chrome-instant'
    return paramsValue;
};

export const getCurrentQueryParams = () => {
    const params = new URLSearchParams(window.location.search);

    const paramsObj = Array.from(params.keys()).reduce(
        (acc, val) => ({ ...acc, [val]: params.get(val) }),
        {}
    );

    return paramsObj;
};

export const formatDate = (
    date: string | Date,
    pattern = "dd MMMM YYY HH:mm 'WITA'"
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
        style: "currency",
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
    items: string[]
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
    delVal: string[]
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
    listKeys: string[],
    namePermission: string
): boolean => {
    return (
        listKeys.includes(Permission.FullAccess) ||
        listKeys.includes(namePermission.toString())
    );
};

export const camelToSanake = (str: string) =>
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
    const result = data
        ?.replaceAll('"', "")
        ?.replaceAll("[", "")
        ?.replaceAll("]", "");
    return result;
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
    excludedKeys: string[] = ["page", "order", "sort", "search", "per_page"]
): boolean => {
    const find = Object.keys(filterData).find((key) => {
        return !excludedKeys.includes(key) && !!filterData[key]
    });

    return !!find;
};

type RememberUserParams = {
    username: string,
    password: string,
    remember: boolean,
}

export const rememberUser = ({
    username,
    password,
    remember,
}: RememberUserParams) : void => {
    const credentials = JSON.stringify({ username, password, remember });
    localStorage.setItem("_ur", window.btoa(credentials));
};

export const isUserRemembered = (): boolean => {
    return localStorage.getItem("_ur") ? true : false;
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

export const MoneyFormatter = new Intl.NumberFormat('id-ID');
