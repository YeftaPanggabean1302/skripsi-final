const listTotalAktivaLancar = [];
const listTotalTetapLancar = [];
const listTotalKewajibanJangkaPendek = [];
const listTotalKewajibanJangkaPanjang = [];
const listTotalModalEquity = [];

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

export const totalAktivaLancar = (key: string, value: string) => {

    if(!isValueValid(value)) return;

    const parsedValue = parseFloat(value.replace(/[,.\s]/g, ''));

    // Check if the key already exists in the array
    const existingEntry = listTotalAktivaLancar.find(item => item.key === key);

    if (existingEntry) {
        // If it exists, update the value
        existingEntry.value = parsedValue; // You can change this logic if you want to set a new value instead
    } else {
        // If it doesn't exist, add a new entry
        listTotalAktivaLancar.push({ key: key, value: parsedValue });
    }

    return listTotalAktivaLancar.reduce((total, item) => total + item.value, 0);

};

export const totalAktivaTetap = (key: string, value: string) => {
    // Check if the value is valid
    if (!isValueValid(value)) return 0; // Return 0 if the value is not valid

    // Parse the value to a float
    const parsedValue = parseFloat(value.replace(/[,.\s]/g, ''));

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
    const total = listTotalTetapLancar.reduce((total, item) => total + (item.value || 0), 0);

    return total; // Return the total as a number
};

export const totalKewajibanJangkaPendek = (key: string, value: string) => {
    // Check if the value is valid
    if (!isValueValid(value)) return 0; // Return 0 if the value is not valid

    // Parse the value to a float
    const parsedValue = parseFloat(value.replace(/[,.\s]/g, ''));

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
    const total = listTotalKewajibanJangkaPendek.reduce((total, item) => total + (item.value || 0), 0);

    return total; // Return the total as a number
};

export const totalKewajibanJangkaPanjang = (key: string, value: string) => {
    // Check if the value is valid
    if (!isValueValid(value)) return 0; // Return 0 if the value is not valid

    // Parse the value to a float
    const parsedValue = parseFloat(value.replace(/[,.\s]/g, ''));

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
    const total = listTotalKewajibanJangkaPanjang.reduce((total, item) => total + (item.value || 0), 0);

    return total; // Return the total as a number
};

export const totalModalEquity = (key: string, value: string) => {
    // Check if the value is valid
    if (!isValueValid(value)) return 0; // Return 0 if the value is not valid

    // Parse the value to a float
    const parsedValue = parseFloat(value.replace(/[,.\s]/g, ''));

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
    const total = listTotalModalEquity.reduce((total, item) => total + (item.value || 0), 0);

    return total; // Return the total as a number
};

