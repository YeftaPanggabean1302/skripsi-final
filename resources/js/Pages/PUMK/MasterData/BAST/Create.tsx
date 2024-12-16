import { CancelButton } from "@/Components/PUMK/Components/Buttons/CancelButton";
import { DraftButton } from "@/Components/PUMK/Components/ButtonsAno/DraftButtons";
// import { DraftButton } from "@/Components/PUMK/Components/Buttons/DraftButtons";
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
    pihak_pertama: string;
    pihak_kedua: string;
    jumlah_anggaran_pumk: number;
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
        pihak_pertama: "",
        pihak_kedua: "",
        jumlah_anggaran_pumk: 0,
        upload_file: null,
    });
    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        file_assessment: null,
        nama_file: null,
        tahun_penyaluran: null,
        pihak_pertama: null,
        pihak_kedua: null,
        jumlah_anggaran_pumk: null,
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

    const handleChange =
        (key: keyof FormState) => async (value: string | number) => {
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
                        jumlah_anggaran_pumk: response.data.jumlah_anggaran, // Update the upload_files in the state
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

    const fetchData = async (
        url = `${EndPointRoutePumk.BASTGetAssessment}`,
    ) => {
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
            const assessmentData = response.data.map((item) => ({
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
        <MainPUMK title="Tambah BAST" secondTitle="Tambah Baru BAST">
            <CardForm formTitle="Tambah BAST">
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
                            label="Nama File BAST"
                            name="nama_file"
                            onChange={handleChange("nama_file")}
                            value={formState.nama_file}
                            required={true}
                            errorMessage={errors.nama_file}
                            maxLength={150}
                        />
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-8">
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
                </div>
                <div className="row justify-content-center">
                    <div className="col-4">
                        <InputForm
                            type="text"
                            label="Pihak Pertama"
                            placeholder="Masukkan pihak pertama"
                            name="pihak_pertama"
                            onChange={handleChange("pihak_pertama")}
                            value={formState.pihak_pertama}
                            required={true}
                            errorMessage={errors.pihak_pertama}
                        />
                    </div>
                    <div className="col-4">
                        <InputForm
                            type="text"
                            label="Pihak Kedua"
                            placeholder="Masukkan pihak kedua"
                            name="pihak_kedua"
                            onChange={handleChange("pihak_kedua")}
                            value={formState.pihak_kedua}
                            required={true}
                            errorMessage={errors.pihak_kedua}
                        />
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-4">
                        <InputDecimalNumber
                            // type="number"
                            label="Jumlah Anggaran PUMK"
                            placeholder="Masukkan jumlah anggaran PUMK"
                            name="jumlah_anggaran_pumk"
                            onChange={handleChange("jumlah_anggaran_pumk")}
                            value={formState.jumlah_anggaran_pumk}
                            required={true}
                            readOnly={true}
                        />
                    </div>
                    <div className="col-4">
                        <FileInputForms
                            label="Upload File BAST "
                            placeholder={"Please upload a .pdf file"}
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
                                url={EndPointRoutePumk.BASTCreate}
                                addClass="ml-2"
                                requiredFields={["file_assessment"]}
                            />
                            <SubmitButton
                                data={{ form: formState, status: "selesai" }}
                                url={EndPointRoutePumk.BASTCreate}
                                addClass="ml-2"
                                setFieldError={setFieldError}
                                requiredFields={[
                                    "file_assessment",
                                    "nama_file",
                                    "tahun_penyaluran",
                                    "pihak_pertama",
                                    "pihak_kedua",
                                    "jumlah_anggaran_pumk",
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
