import { stringToFloat } from "@/Utils/utilsPumk";

const listTotalAktivaLancar = [];
const listTotalTetapLancar = [];
const listTotalKewajibanJangkaPendek = [];
const listTotalKewajibanJangkaPanjang = [];
const listTotalModalEquity = [];
const listTotalOperatingIncome = [];
const listTotalOperatingExpenses = [];

function isValueValid(value, additionalInvalidValues = []) {
    // Define the default invalid conditions
    const invalidConditions = [
        null,
        undefined,
        Number.isNaN(value),
        ...additionalInvalidValues
    ];

    // Check if the value is invalid
    if (invalidConditions.includes(value) || (typeof value === 'string' && value.trim() === '')) {
        return false;
    } else {
        return true;
    }
}

export const totalAktivaLancar = (key: string, value: string, mode = "create") => {

    if (!isValueValid(value)) return;

    const parsedValue = stringToFloat(value);

    // Check if the key already exists in the array
    const existingEntry = listTotalAktivaLancar.find(item => item.key === key);

    if (existingEntry) {
        // If it exists, update the value
        existingEntry.value = parsedValue; // You can change this logic if you want to set a new value instead
    } else {
        // If it doesn't exist, add a new entry
        listTotalAktivaLancar.push({ key: key, value: parsedValue });
    }

    // If mode is edit then it just fill the public variable
    if (mode == "create") {
        return listTotalAktivaLancar.reduce((total, item) => total + item.value, 0);
    }

};

export const totalAktivaTetap = (key: string, value: string, mode = "create") => {
    // Check if the value is valid
    if (!isValueValid(value)) return 0; // Return 0 if the value is not valid

    // Parse the value to a float
    const parsedValue = stringToFloat(value);

    // Check if the key already exists in the array
    const existingEntry = listTotalTetapLancar.find(item => item.key === key);

    if (existingEntry) {
        // If it exists, update the value
        existingEntry.value = parsedValue; // You can change this logic if you want to set a new value instead
    } else {
        // If it doesn't exist, add a new entry
        listTotalTetapLancar.push({ key: key, value: parsedValue });
    }

    // Calculate the total and ensure it returns a number
    if(mode == "create") {
        return listTotalTetapLancar.reduce((total, item) => total + (item.value || 0), 0);
    }

};

export const totalKewajibanJangkaPendek = (key: string, value: string, mode = "create") => {
    // Check if the value is valid
    if (!isValueValid(value)) return 0; // Return 0 if the value is not valid

    // Parse the value to a float
    const parsedValue = stringToFloat(value);

    // Check if the key already exists in the array
    const existingEntry = listTotalKewajibanJangkaPendek.find(item => item.key === key);

    if (existingEntry) {
        // If it exists, update the value
        existingEntry.value = parsedValue; // You can change this logic if you want to set a new value instead
    } else {
        // If it doesn't exist, add a new entry
        listTotalKewajibanJangkaPendek.push({ key: key, value: parsedValue });
    }

    // Calculate the total and ensure it returns a number
    if(mode == "create") {
        return listTotalKewajibanJangkaPendek.reduce((total, item) => total + (item.value || 0), 0);
    }

};

export const totalKewajibanJangkaPanjang = (key: string, value: string, mode = "create") => {
    // Check if the value is valid
    if (!isValueValid(value)) return 0; // Return 0 if the value is not valid

    // Parse the value to a float
    const parsedValue = stringToFloat(value);

    // Check if the key already exists in the array
    const existingEntry = listTotalKewajibanJangkaPanjang.find(item => item.key === key);

    if (existingEntry) {
        // If it exists, update the value
        existingEntry.value = parsedValue; // You can change this logic if you want to set a new value instead
    } else {
        // If it doesn't exist, add a new entry
        listTotalKewajibanJangkaPanjang.push({ key: key, value: parsedValue });
    }

    // Calculate the total and ensure it returns a number
    if(mode == "create") {
        return listTotalKewajibanJangkaPanjang.reduce((total, item) => total + (item.value || 0), 0);
    }

};

export const totalModalEquity = (key: string, value: string, mode = "create") => {
    // Check if the value is valid
    if (!isValueValid(value)) return 0; // Return 0 if the value is not valid

    // Parse the value to a float
    const parsedValue = stringToFloat(value);

    // Check if the key already exists in the array
    const existingEntry = listTotalModalEquity.find(item => item.key === key);

    if (existingEntry) {
        // If it exists, update the value
        existingEntry.value = parsedValue; // You can change this logic if you want to set a new value instead
    } else {
        // If it doesn't exist, add a new entry
        listTotalModalEquity.push({ key: key, value: parsedValue });
    }

    // Calculate the total and ensure it returns a number
    if(mode == "create") {
        return listTotalModalEquity.reduce((total, item) => total + (item.value || 0), 0);
    }

};

export const totalOperatingIncome = (key: string, value: string, mode = "create") => {
    // Check if the value is valid
    if (!isValueValid(value)) return 0; // Return 0 if the value is not valid

    // Parse the value to a float
    const parsedValue = stringToFloat(value);

    // Check if the key already exists in the array
    const existingEntry = listTotalOperatingIncome.find(item => item.key === key);

    if (existingEntry) {
        // If it exists, update the value
        existingEntry.value = parsedValue; // You can change this logic if you want to set a new value instead
    } else {
        // If it doesn't exist, add a new entry
        listTotalOperatingIncome.push({ key: key, value: parsedValue });
    }

    // Calculate the total and ensure it returns a number
    if(mode == "create") {
        return listTotalOperatingIncome.reduce((total, item) => total + (item.value || 0), 0);
    }

};

export const totalOperatingExpenses = (key: string, value: string, mode = "create") => {
    // Check if the value is valid
    if (!isValueValid(value)) return 0; // Return 0 if the value is not valid

    // Parse the value to a float
    const parsedValue = stringToFloat(value);

    // Check if the key already exists in the array
    const existingEntry = listTotalOperatingExpenses.find(item => item.key === key);

    if (existingEntry) {
        // If it exists, update the value
        existingEntry.value = parsedValue; // You can change this logic if you want to set a new value instead
    } else {
        // If it doesn't exist, add a new entry
        listTotalOperatingExpenses.push({ key: key, value: parsedValue });
    }

    // Calculate the total and ensure it returns a number
    if(mode == "create") {
        return listTotalOperatingExpenses.reduce((total, item) => total + (item.value || 0), 0);
    }

};
