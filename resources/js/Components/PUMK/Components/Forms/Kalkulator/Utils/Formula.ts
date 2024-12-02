import { stringToFloat } from "@/Utils/utilsPumk";

// Initialize public value lists
const totals = {
    aktivaLancar: [],
    tetapLancar: [],
    kewajibanJangkaPendek: [],
    kewajibanJangkaPanjang: [],
    modalEquity: [],
    operatingIncome: [],
    operatingExpenses: [],
};

// Function to validate values
const isValueValid = (value, additionalInvalidValues = []) => {
    const invalidConditions = [
        null,
        undefined,
        Number.isNaN(value),
        ...additionalInvalidValues
    ];
    return !invalidConditions.includes(value) && !(typeof value === 'string' && value.trim() === '');
};

// Function to reset all totals to zero
export const resetTotals = () => {
    Object.keys(totals).forEach(listKey => {
        totals[listKey] = totals[listKey].map(item => ({ key: item.key, value: 0 })); // Reset each entry's value to 0
    });
};

// Generic function to handle total calculations
const updateTotal = (listKey, key, value, mode) => {
    if (!isValueValid(value)) return 0; // Return 0 if the value is not valid

    const parsedValue = stringToFloat(value);
    const existingEntry = totals[listKey].find(item => item.key === key);

    if (existingEntry) {
        existingEntry.value = parsedValue; // Update existing entry
    } else {
        totals[listKey].push({ key, value: parsedValue }); // Add new entry
    }

    if (mode === "create") {
        return totals[listKey].reduce((total, item) => total + (item.value || 0), 0);
    }
    return 0; // Default return for non-create modes
};

// Exported functions for each total calculation
export const totalAktivaLancar = (key, value, mode = "create") => updateTotal('aktivaLancar', key, value, mode);
export const totalAktivaTetap = (key, value, mode = "create") => updateTotal('tetapLancar', key, value, mode);
export const totalKewajibanJangkaPendek = (key, value, mode = "create") => updateTotal('kewajibanJangkaPendek', key, value, mode);
export const totalKewajibanJangkaPanjang = (key, value, mode = "create") => updateTotal('kewajibanJangkaPanjang', key, value, mode);
export const totalModalEquity = (key, value, mode = "create") => updateTotal('modalEquity', key, value, mode);
export const totalOperatingIncome = (key, value, mode = "create") => updateTotal('operatingIncome', key, value, mode);
export const totalOperatingExpenses = (key, value, mode = "create") => updateTotal('operatingExpenses', key, value, mode);
