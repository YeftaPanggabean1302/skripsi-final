import { EndPointRoutePumk } from "@/Enums/RoutePUMK";
import Axios from "axios";

export const stringToFloat = (string: string) => {
    return parseFloat(string.replace(/[,.\s]/g, ''));
};

export const formatDateTimeID = (string: string) => {

    // Create a Date object from the input string
    const date = new Date(string);

    // Extract the components of the date
    const day = String(date.getDate()).padStart(2, '0'); // Get day and pad with zero if needed
    const month = String(date.getMonth() + 1).padStart(2, '0'); // Get month (0-indexed) and pad
    const year = date.getFullYear(); // Get full year
    const hours = String(date.getHours()).padStart(2, '0'); // Get hours and pad
    const minutes = String(date.getMinutes()).padStart(2, '0'); // Get minutes and pad

    // Construct the formatted date string
    return `${day}/${month}/${year} ${hours}:${minutes}`;
};


export const getAssessmentList = async (year : string) => {
    if (!year) return;

    try {
        const response = await Axios.get(
            `${EndPointRoutePumk.AssessmentListYear}/${year}`,
        );

        return response.data;
    } catch (error) {
        return error;
    }
};
