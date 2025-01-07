import { EndPointRoutePumk } from "@/Enums/RoutePUMK";
import Axios, { AxiosResponse } from "axios";

// Define the interface for the expected response structure
interface LembagaPenyalurDetail {
    id: number;
    nama_lembaga_penyalur: string;
    jumlah_anggaran_pumk: number;
}

interface PksDetails {
    id : number;
    nomor_pks : string;
}

export const getLembagaPenyalurDetailsByAssessment = async (id: number | string): Promise<LembagaPenyalurDetail> => {
    try {
        // Make the API call and specify the expected response type
        const result: AxiosResponse<LembagaPenyalurDetail> = await Axios.get(`${EndPointRoutePumk.DetailLembagaPenyaluranByAsessment}/${id}`);

        // Return only the data part of the response
        return result.data;
    } catch (error) {

        throw error; // Rethrow the error for further handling if needed
    }
};

export const getPksDetailsByAssessment = async (id : number | string) : Promise<PksDetails> => {
    try {
        // Make the API call and specify the expected response type
        const result: AxiosResponse<PksDetails> = await Axios.get(`${EndPointRoutePumk.DetailsPksByAssessment}/${id}`);

        // Return only the data part of the response
        return result.data;
    } catch (error) {
        throw error; // Rethrow the error for further handling if needed
    }
};
