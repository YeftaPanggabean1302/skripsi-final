import { TDataPermission } from "@/Modules/Permission";
import { notification } from "antd";
import { FormInstance, RuleObject, RuleRender } from "antd/lib/form";
import { interpolateRainbow, schemePaired } from "d3-scale-chromatic";

export const phoneRegExp =
    /^\s*(?:\+?(\d{1,3}))?[-. (]*(\d{3})[-. )]*(\d{3})[-. ]*(\d{4})(?: *x(\d+))?\s*$/;
export const each3Digits = /\B(?=(\d{3})+(?!\d))/g;
export const anyComma = /\$\s?|(\.*)/g;

export const toCurrency = (num?: number | string) =>
    `Rp ${`${num || 0}`.replace(each3Digits, ".")}`;

export const toCurrencyOnly = (num?: number | string) =>
    `${`${num || 0}`.replace(each3Digits, ".")}`;

export const dateFormat = (dateString) => {
    const [year, month, day] = dateString.split('-');
    return `${day}/${month}/${year}`;
  }

  export const dateFormatMonth = (dateString) => {
    const [year, month, day] = dateString.split('-');
    const dateObj = new Date(`${year}-${month}-${day}`);

    // Format the date to "24 Desember 2024" in Indonesian
    const formatter = new Intl.DateTimeFormat("id-ID", {
        day: "2-digit",
        month: "long",
        year: "numeric",
    });

    const formattedDate = formatter.format(dateObj);
    return formattedDate;
  }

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

export const getBooleanValue = (value: 1 | 0): string => {
    return value === 1 ? "Yes" : "No";
};

export const formatThousandSeparator = (number: string) => {
    return number.replace(".", ",").replace(each3Digits, ".");
};

export const formatCurrency = (number: number): string => {
    return number?.toLocaleString("id-Id", {
        currency: "idr",
        style: "currency",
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
        const index = arr.indexOf(delVal[i]);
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

export const createYupSync = (schema) => {
    const ruleWithCtx =
        (fieldName?: string): RuleRender =>
        (ctx: FormInstance): RuleObject => {
            const { getFieldsValue } = ctx;
            return {
                // field using any type to avoid issue type from ant design
                async validator({ field }: any) {
                    await schema.validateSyncAt(field, getFieldsValue());
                },
                required: schema.fields[fieldName]?.exclusiveTests?.required,
            };
        };

    function rule(param: string): RuleRender;
    function rule(param: FormInstance): RuleObject;
    function rule(param) {
        if (typeof param === "string") return ruleWithCtx(param) as RuleRender;
        else return ruleWithCtx(undefined)(param) as RuleObject;
    }

    return rule;
};

export const toHex = (str: string): string => {
    let hash = 0;
    if (str.length === 0) return "#000000";
    for (let i = 0; i < str.length; i++) {
        hash = str.charCodeAt(i) + ((hash << 5) - hash);
        hash = hash & hash;
    }
    let color = "#";
    for (let i = 0; i < 3; i++) {
        const value = (hash >> (i * 8)) & 255;
        color += ("00" + value.toString(16)).slice(-2);
    }
    return color;
};

interface IOptsProps {
    hue?: number[];
    sat?: number[];
    lit?: number[];
}

export const PaletteCategory10 = [
    "#5B8FF9",
    "#5AD8A6",
    "#5D7092",
    "#F6BD16",
    "#6F5EF9",
    "#6DC8EC",
    "#945FB9",
    "#FF9845",
    "#1E9493",
    "#FF99C3",
];

export const PaletteCategory9 = [
    "#0B3C55",
    "#007AA9",
    "#5ACBFF",
    "#FCA09F",
    "#D3ECBA",
    "#BDE297",
    "#9164F0",
    "#8DDB3C",
    "#E72626",
    "#FA615F",
];

export const toHSL = (str: string, optsProps?: IOptsProps): string => {
    const opts = optsProps || {
        hue: [0, 310],
        sat: [50, 95],
        lit: [55, 60],
    };
    opts.hue = opts.hue || [0, 360];
    opts.sat = opts.sat || [75, 100];
    opts.lit = opts.lit || [40, 60];

    const range = (hash, min, max) => {
        const diff = max - min;
        const x = ((hash % diff) + diff) % diff;
        return x + min;
    };

    let hash = 0;
    if (str.length === 0) return `hsl(${0}, ${0}%, ${0}%)`;
    for (let i = 0; i < str.length; i++) {
        hash = str.charCodeAt(i) + ((hash << 5) - hash);
        hash = hash & hash;
    }

    const h = range(hash, opts.hue[0], opts.hue[1]);
    const s = range(hash, opts.sat[0], opts.sat[1]);
    const l = range(hash, opts.lit[0], opts.lit[1]);

    return `hsl(${h}, ${s}%, ${l}%)`;
};

export const generatePalette = (arr: string[]): string[] => {
    let colors = [];

    if (arr.length <= PaletteCategory9.length) {
        colors = arr.map((e, i) => PaletteCategory9[i]);
    } else if (arr.length <= PaletteCategory10.length) {
        colors = arr.map((e, i) => PaletteCategory10[i]);
    } else if (schemePaired[arr.length]) {
        colors = schemePaired as string[];
    } else {
        colors = arr.map((e, i) => interpolateRainbow(i / arr.length));
    }
    colors.length = arr.length;
    return colors;
};

export const normalizeArticle = (article: string) =>
    `<div style="white-space: pre;">${article}</div>`;


export const getLocationId = (location: any) => {
    const locationId = location.target.id;
    return locationId;
};

export const roundToDecimal = (num, decimalPlaces) => {
    const factor = Math.pow(10, decimalPlaces);
    return Math.round(num * factor) / factor;
};
