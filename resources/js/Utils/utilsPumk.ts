export const stringToFloat = (string : string) => {
    return parseFloat(string.replace(/[,.\s]/g, ''));
};
