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

export const extractDateComponents = (dateString) => {
    // Check if the input is in the correct format
    const datePattern = /^\d{4}-\d{2}-\d{2}$/;
    if (!datePattern.test(dateString)) {
        throw new Error("Invalid date format. Please use 'YYYY-MM-DD'.");
    }

    // Split the date string into components
    const [year, month, day] = dateString.split('-');

    // Return the extracted components as an object
    return {
        year: year,
        month: month,
        day: day
    };
};

