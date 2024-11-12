import { CancelButton } from "@/Components/PUMK/Components/Buttons/CancelButton";
import { DraftButton } from "@/Components/PUMK/Components/ButtonsAno/DraftButtons";
// import { DraftButton } from "@/Components/PUMK/Components/Buttons/DraftButtons";
import { SubmitButton } from "@/Components/PUMK/Components/Buttons/SubmitButton";
import { CardForm } from "@/Components/PUMK/Components/Cards/CardForm";
import FileInputForms from "@/Components/PUMK/Components/Forms/FileInputForms";
import InputForm from "@/Components/PUMK/Components/Forms/InputForms";
import SelectForm from "@/Components/PUMK/Components/Forms/SelectForms";
import SelectBox from "@/Components/PUMK/Components/Inputs/SelectBox";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import Axios from "axios";
import React, { useEffect, useState } from "react";

interface DetailAsessment {
    detailAsessment?: {
        id: number;
        nama_file_assessment: string;
    }[];
}

interface FormState {
    file_assessment: string;
    nama_file: string;
    tahun_penyaluran: string;
    nama_lembaga_penyalur: string;
    nomor_perjanjian: string;
    tanggal_verifikasi: string;
    upload_file: File[] | null;
}

interface AssessmentOption {
    value: string;
    label: string;
}

const tahunPenyaluran = [
    { value: "2024", label: "2024" },
    { value: "2025", label: "2025" },
    { value: "2026", label: "2026" },
    { value: "2027", label: "2027" },
];

const Create = ({ detailAsessment }: DetailAsessment) => {
    const [assessment, setAssessment] = useState<AssessmentOption[]>([]);
    const [loading, setLoading] = useState(false);
    const [formState, setFormState] = useState<FormState>({
        file_assessment: "",
        nama_file: "",
        tahun_penyaluran: "",
        nama_lembaga_penyalur:"",
        nomor_perjanjian: "",
        tanggal_verifikasi: "",
        upload_file: null,
    });

    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        file_assessment: null,
        nama_file: null,
        tahun_penyaluran: null,
        nama_lembaga_penyalur:null,
        nomor_perjanjian: null,
        tanggal_verifikasi: null,
        upload_file: null,
    });

    const setFieldError = (field: string, message: string) => {
        setErrors((prevErrors) => ({
            ...prevErrors,
            [field]: message,
        }));
    };

    // const handleChange = (key: keyof FormState) => (value: string | number) => {
    //     setFormState((prevState) => ({
    //         ...prevState,
    //         [key]: value,
    //     }));
    // };

    const handleChange = (key: keyof FormState) => async (value: string | number) => {
        if (key == "file_assessment") {
            try {
                const response = await Axios.get(
                    EndPointRoutePumk.AssessmentDetail,
                    {
                        params: {
                            id_assessment: value,
                        },
                    },
                );

                setFormState((prevState) => ({
                    ...prevState,
                    tahun_penyaluran: response.data.tahun_penyaluran, // Update the upload_files in the state
                    nama_lembaga_penyalur: response.data.nama_lembaga, // Update the upload_files in the state
                }));
            } catch (error) {
                // console.error("Error fetching data", error);
            } finally {
                // setLoading(false);
            }
        }

        setFormState((prevState) => ({
            ...prevState,
            [key]: value,
        }));
    };

    const handleFileChange = (selectedFiles: File[] | null) => {
        setFormState((prevState) => ({
            ...prevState,
            upload_file: selectedFiles, // Update the upload_files in the state
        }));
    };

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async (url = `${EndPointRoutePumk.VerifikasiGetAssessment}`) => {
        setLoading(true);
        try {
            const response = await Axios.get(url, {
                params: {
                    // search: searchTerm,
                    // year: yearFilter,
                    // per_page:perpage
                },
            });
            console.log(response);
            const assessmentData = response.data.map(item => ({
                value: item.id,
                label: item.nama_file_assessment,
            }));
            setAssessment(assessmentData);
            // setData(response.data.data.data); 
            // setPaginationLinks(response.data.data.links); 
            // setTotalPages(response.data.data.last_page);
        } catch (error) {
            console.error("Error fetching data", error);
        } finally {
            setLoading(false);
        }
    };

    const itemsAssessment = detailAsessment.map((item) => ({
        value: item.id,
        label: item.nama_file_assessment,
    }));

    return (
        <MainPUMK title="Tambah Verifikasi" secondTitle="Tambah Baru Verifikasi">
            <CardForm formTitle="Tambah Verifikasi">
                <div className="row justify-content-center">
                    <div className="col-8">
                        <SelectForm
                            label="File Assessment"
                            items={itemsAssessment}
                            onChange={handleChange("file_assessment")}
                            required={true}
                            value={formState.file_assessment}
                            errorMessage={errors.file_assessment}
                        />
                    </div>
                    <div className="col-8">
                        <InputForm
                            type="text"
                            label="Nama File"
                            placeholder="Masukkan nama file"
                            name="nama_file"
                            onChange={handleChange("nama_file")}
                            value={formState.nama_file}
                            required={true}
                            errorMessage={errors.nama_file}
                        />
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-4">
                        <InputForm
                            type="text"
                            label="Tahun Penyaluran"
                            placeholder="Tahun Penyaluran"
                            name="tahun_penyaluran"
                            onChange={handleChange("tahun_penyaluran")}
                            value={formState.tahun_penyaluran}
                            readOnly={true}                            
                        />
                    </div>
                    <div className="col-4">
                        <InputForm
                            type="text"
                            label="Nama Lembaga Penyalur"
                            placeholder="Masukkan nama lembaga penyalur"
                            name="nama_lembaga_penyalur"
                            onChange={handleChange("nama_lembaga_penyalur")}
                            value={formState.nama_lembaga_penyalur}
                            required={true}
                            readOnly={true}
                            errorMessage={errors.lembaga_penyalur}
                        />
                    </div>

                </div>
                <div className="row justify-content-center">
                    <div className="col-4">
                        <InputForm
                            type="text"
                            label="Nomor Perjanjian"
                            placeholder="Masukkan nomor Perjanjian"
                            name="nomor_perjanjian"
                            onChange={handleChange("nomor_perjanjian")}
                            value={formState.nomor_perjanjian}
                            required={true}
                            errorMessage={errors.nomor_perjanjian}
                        />
                    </div>
                    <div className="col-4">
                        <InputForm
                            type="date"
                            label="Tanggal Verifikasi"
                            placeholder="Masukkan tanggal Verifikasi"
                            name="tanggal_verifikasi"
                            onChange={handleChange("tanggal_verifikasi")}
                            value={formState.tanggal_verifikasi}
                            required={true}
                            errorMessage={errors.tanggal_verifikasi}
                        />
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-8">
                        <FileInputForms
                            label="Upload File Verifikasi"
                            placeholder={"Masukkan file verifikasi"}
                            onChange={handleFileChange}
                            required={true}
                            acceptTypes="pdf"
                            errorMessage={errors.upload_file}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-4">
                    <div className="col-8">
                        <div className="form-group">
                            <CancelButton />
                            <DraftButton 
                               data={{ form: formState, status: "draft" }}
                               url={EndPointRoutePumk.VerifikasiCreate}
                               addClass="ml-2" 
                               requiredFields={[
                                "nama_file_assessment",
                            ]}
                            />
                            <SubmitButton
                                data={{ form: formState, status: "selesai" }}
                                url={EndPointRoutePumk.VerifikasiCreate}
                                addClass="ml-2"
                                setFieldError={setFieldError}
                                requiredFields={[
                                    "tahun_penyaluran",
                                    "nama_lembaga_penyalur",
                                    "nomor_perjanjian",
                                    "tanggal_verifikasi",
                                    "file_assessment",
                                    "nama_file",
                                    "upload_file"
                                ]}
                            />
                        </div>
                    </div>
                </div>
            </CardForm>
        </MainPUMK>
    );
};

export default Create;
