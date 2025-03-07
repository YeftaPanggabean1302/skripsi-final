
/**
 * Capitalize the first letter of a string
 * @param str The input string
 * @returns The string with first letter capitalized
 */
export const Ucfirst = (str: string): string => {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
};

/**
 * Capitalize the first letter of a string
 * @param str The input string
 * @returns The string with first letter capitalized
 */
export const capitalizeFirstLetter = (str: string): string => {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1);
};


// New function to format snake_case strings
export const formatSnakeCase = (text: string) => {
    if (!text) return "";

    return text
        .split("_")
        .map((word) => capitalizeFirstLetter(word))
        .join(" ");
};
