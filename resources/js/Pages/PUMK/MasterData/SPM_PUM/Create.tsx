import { CancelButton } from "@/Components/PUMK/Components/Buttons/CancelButton";
// import { DraftButton } from "@/Components/PUMK/Components/Buttons/DraftButtons";
import { DraftButton } from "@/Components/PUMK/Components/ButtonsAno/DraftButtons";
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
    tahun_penyaluran: string;
    lembaga_penyalur: string;
    upload_file_invoice: File[] | null;
    upload_file_kwitansi: File[] | null;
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
        tahun_penyaluran: "",
        lembaga_penyalur: "",
        upload_file_invoice: null,
        upload_file_kwitansi: null,
    });

    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        file_assessment: null,
        // tahun_penyaluran: null,
        // lembaga_penyalur: null,
        upload_file_invoice: null,
        upload_file_kwitansi: null,
    });

    const setFieldError = (field: string, message: string) => {
        setErrors((prevErrors) => ({
            ...prevErrors,
            [field]: message,
        }));
    };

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
                        lembaga_penyalur: response.data.nama_lembaga, // Update the upload_files in the state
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

    // const handleChange = (key: keyof FormState) => (value: string | number) => {
    //     setFormState((prevState) => ({
    //         ...prevState,
    //         [key]: value,
    //     }));
    // };

    const handleFileChangeInvoice = (selectedFiles: File[] | null) => {
        setFormState((prevState) => ({
            ...prevState,
            upload_file_invoice: selectedFiles, // Update the upload_files in the state
        }));
    };
    const handleFileChangeKwitansi = (selectedFiles: File[] | null) => {
        setFormState((prevState) => ({
            ...prevState,
            upload_file_kwitansi: selectedFiles, // Update the upload_files in the state
        }));
    };

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async (
        url = `${EndPointRoutePumk.SPM_PUMGetAssessment}`,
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
        <MainPUMK title="Tambah SPM/PUM" secondTitle="Tambah Baru SPM/PUM">
            <CardForm formTitle="Tambah SPM/PUM">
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
                            name="lembaga_penyalur"
                            onChange={handleChange("lembaga_penyalur")}
                            value={formState.lembaga_penyalur}
                            required={true}
                            readOnly={true}
                        />
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-4">
                        <FileInputForms
                            label="Upload File Invoice"
                            placeholder={"Please upload a .pdf / images file"}
                            onChange={handleFileChangeInvoice}
                            required={true}
                            acceptTypes={"both"}
                            errorMessage={errors.upload_file_invoice}
                        />
                    </div>
                    <div className="col-4">
                        <FileInputForms
                            label="Upload File Kwitansi"
                            placeholder={"Please upload a .pdf / images file"}
                            onChange={handleFileChangeKwitansi}
                            required={true}
                            acceptTypes={"both"}
                            errorMessage={errors.upload_file_kwitansi}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-4">
                    <div className="col-8">
                        <div className="form-group">
                            <CancelButton />
                            <DraftButton
                                data={{ form: formState, status: "draft" }}
                                url={EndPointRoutePumk.SPM_PUMCreate}
                                addClass="ml-2"
                                requiredFields={["file_assessment"]}
                            />
                            <SubmitButton
                                data={{ form: formState, status: "selesai" }}
                                url={EndPointRoutePumk.SPM_PUMCreate}
                                addClass="ml-2"
                                setFieldError={setFieldError}
                                requiredFields={[
                                    "tahun_penyaluran",
                                    "file_assessment",
                                    "lembaga_penyalur",
                                    "upload_file_invoice",
                                    "upload_file_kwitansi",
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
