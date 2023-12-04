import moment from "moment";

export const getRangeYears = (minYear: number, maxYear: number) => {
    const lengthYear = maxYear - minYear + 1;

    const years = new Array(lengthYear).fill(null).map((_, i) => {
        const year = maxYear - i;
        return {
            label: year.toString(),
            value: year,
        };
    });
    return years;
};

/**
 * Get formatted date
 *
 * @param date
 * @param formatDate
 * @returns
 */
export const formatDate = (date: Date, formatDate = "YYYY-MM-DD"): string|null => {
    return date ? moment(date).format(formatDate) : null;
};
