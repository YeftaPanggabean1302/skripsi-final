import { CancelButton } from "@/Components/PUMK/Components/Buttons/CancelButton";
// import { DraftButton } from "@/Components/PUMK/Components/Buttons/DraftButtons";
import { DraftButton } from "@/Components/PUMK/Components/ButtonsAno/DraftButtons";
import { SubmitButton } from "@/Components/PUMK/Components/Buttons/SubmitButton";
import { CardForm } from "@/Components/PUMK/Components/Cards/CardForm";
import FileInputForms from "@/Components/PUMK/Components/Forms/FileInputForms";
import InputDecimalNumber from "@/Components/PUMK/Components/Forms/InputDecimalNumber";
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
    nomor_fpkk: string;
    tanggal_fpkk: string;
    nama_kegiatan: string;
    estimasi_biaya: number;
    waktu_pelaksanaan: string;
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
        nomor_fpkk: "",
        tanggal_fpkk: "",
        nama_kegiatan: "",
        estimasi_biaya: null,
        waktu_pelaksanaan: "",
        upload_file: null,
    });

    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        file_assessment: null,
        nama_file: null,
        // tahun_penyaluran: null,
        nomor_fpkk: null,
        tanggal_fpkk: null,
        nama_kegiatan: null,
        estimasi_biaya: null,
        waktu_pelaksanaan: null,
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
                }));
            } catch (error) {
                console.error("Error fetching data", error);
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

    const fetchData = async (url = `${EndPointRoutePumk.FPKKGetAssessment}`) => {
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
        <MainPUMK title="Tambah FPKK" secondTitle="Tambah Baru FPKK">
            <CardForm formTitle="Tambah FPKK">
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
                        {/* <InputForm
                            type="text"
                            label="FIle assessment"
                            placeholder="Masukkan nama file"
                            name="file_assessment"
                            onChange={handleChange("file_assessment")}
                            value={formState.file_assessment}
                            required={true}
                        /> */}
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
                            errorMessage={errors.tahun_penyaluran}
                        />
                    </div>
                    <div className="col-4">
                        <InputForm
                            type="text"
                            label="Nomor FPKK"
                            placeholder="Masukkan nomor FPKK"
                            name="nomor_fpkk"
                            onChange={handleChange("nomor_fpkk")}
                            value={formState.nomor_fpkk}
                            required={true}
                            errorMessage={errors.nomor_fpkk}
                        />
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-4">
                        <InputForm
                            type="text"
                            label="Nama Kegiatan"
                            placeholder="Masukkan nama kegiatan"
                            name="nama_kegiatan"
                            onChange={handleChange("nama_kegiatan")}
                            value={formState.nama_kegiatan}
                            required={true}
                            errorMessage={errors.nama_kegiatan}
                        />
                    </div>
                    <div className="col-4">
                        <InputForm
                            type="date"
                            label="Tanggal FPKK"
                            placeholder="Masukkan tanggal FPKK"
                            name="tanggal_fpkk"
                            onChange={handleChange("tanggal_fpkk")}
                            value={formState.tanggal_fpkk}
                            required={true}
                            errorMessage={errors.tanggal_fpkk}
                        />
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-4">
                        <InputDecimalNumber
                            // type="number"
                            label="Estimasi Biaya"
                            placeholder="Masukkan estimasi biaya"
                            name="estimasi_biaya"
                            onChange={handleChange("estimasi_biaya")}
                            value={formState.estimasi_biaya}
                            required={true}
                            errorMessage={errors.estimasi_biaya}
                        />
                    </div>
                    <div className="col-4">
                        <InputForm
                            type="date"
                            label="Waktu Pelaksanaan"
                            placeholder="Masukkan waktu pelaksanaan"
                            name="waktu_pelaksanaan"
                            onChange={handleChange("waktu_pelaksanaan")}
                            value={formState.waktu_pelaksanaan}
                            required={true}
                            errorMessage={errors.waktu_pelaksanaan}
                        />
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-8">
                        <FileInputForms
                            label="Upload File FPKK"
                            placeholder={"Masukkan file fpkk"}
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
                               url={EndPointRoutePumk.FPKKCreate}
                               addClass="ml-2" 
                               requiredFields={[
                                "file_assessment",
                                ]}
                            />
                            <SubmitButton
                                data={{ form: formState, status: "selesai"  }}
                                url={EndPointRoutePumk.FPKKCreate}
                                addClass="ml-2"
                                setFieldError={setFieldError}
                                requiredFields={[
                                    "file_assessment",
                                    "nama_file",
                                    "tahun_penyaluran",
                                    "waktu_pelaksanaan",
                                    "nama_kegiatan",
                                    "estimasi_biaya",
                                    "nomor_fpkk",
                                    "tanggal_fpkk",
                                    "upload_file",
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
