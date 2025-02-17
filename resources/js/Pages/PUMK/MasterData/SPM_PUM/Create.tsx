import { CancelButton } from "@/Components/PUMK/Components/Buttons/CancelButton";
import { DraftButton } from "@/Components/PUMK/Components/Buttons/DraftButtons";
import { SubmitButton } from "@/Components/PUMK/Components/Buttons/SubmitButton";
import { CardForm } from "@/Components/PUMK/Components/Cards/CardForm";
import FileInputForms from "@/Components/PUMK/Components/Forms/FileInputForms";
import InputForm from "@/Components/PUMK/Components/Forms/InputForms";
import SelectForm from "@/Components/PUMK/Components/Forms/SelectForms";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import Axios from "axios";
import React, { useEffect, useState } from "react";
import { YearList } from "@/Enums/YearList";
import Select from "react-dropdown-select";

interface DetailAsessment {
    detailAsessment?: {
        id: number;
        nama_file_assessment: string;
    }[];
}

interface FormState {
    file_assessment: string;
    tahun_penyaluran: string | number;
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

    const [selectedAssessment, setSelectedAssessment] = useState<any[]>([]);

    const [assessmentOptions, setAssessmentOptions] = useState<any[]>([]);

    const [loadingAssessment, setLoadingAssessment] = useState<boolean>(false);

    const setFieldError = (field: string, message: string) => {
        setErrors((prevErrors) => ({
            ...prevErrors,
            [field]: message,
        }));
    };

    const handleChange = (key: keyof FormState) => async (value: any) => {
        if (key === "tahun_penyaluran") {
            fetchAssessment(value);
            setFormState((prevState) => ({
                ...prevState,
                tahun_penyaluran: value,
                nama_assessment: null,
                nama_file_assessment: null,
            }));
        } else if (key === "file_assessment" && value.length > 0) {
            try {
                setFormState((prevState) => ({
                    ...prevState,
                    file_assessment: value[0].id,
                    lembaga_penyalur: value[0].nama_lembaga_penyalur, // Update the upload_files in the state
                }));
            } catch (error) {
                // console.error("Error fetching data", error);
            } finally {
                // setLoading(false);
            }
        } else {
            setFormState((prevState) => ({
                ...prevState,
                [key]: value,
            }));
        }
    };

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

    const fetchAssessment = async (tahun: string | number) => {
        if (!tahun) return;

        setLoadingAssessment(true);
        try {
            const response = await Axios.get(
                `${EndPointRoutePumk.AssessmentListYearSpmPum}/${tahun}`,
            );
            setAssessmentOptions(response.data || []);
            setSelectedAssessment([]);
        } catch (error) {
            console.error("Error fetching assessment:", error);
            setAssessmentOptions([]);
        } finally {
            setLoadingAssessment(false);
        }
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

            const assessmentData = response.data.map((item) => ({
                value: item.id,
                label: item.nama_file_assessment,
            }));
            setAssessment(assessmentData);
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
        <MainPUMK
            header="SPM/PUM"
            title="Daftar SPM/PUM"
            secondTitle="Tambah Baru SPM/PUM"
            titleLinks={[RoutePUMK.SPM_PUM]}
        >
            <CardForm formTitle="Tambah Baru SPM/PUM">
                <div className="row justify-content-center">
                    <div className="col-6">
                        <SelectForm
                            label="Tahun Penyaluran PUMK"
                            items={YearList}
                            onChange={handleChange("tahun_penyaluran")}
                            required={true}
                            value={formState.tahun_penyaluran}
                            errorMessage={errors.tahun_penyaluran}
                        />
                    </div>
                    <div className="col-6">
                        <div className="form-group">
                            <label className="text-primary-pumk fs-8">
                                <span>Nama File Assessment</span>
                                <span style={{ color: "red" }}> *</span>
                            </label>
                            <Select
                                multi={false}
                                placeholder="Pilih nama file assessment"
                                values={selectedAssessment}
                                onChange={(selected) => {
                                    handleChange("file_assessment")(selected);
                                }}
                                valueField="id"
                                labelField="nama_file_assessment"
                                options={assessmentOptions}
                                required={true}
                                loading={loadingAssessment}
                                clearOnBlur={true}
                                style={{ borderRadius: "8px" }}
                                className={`px-2 fs-9 ${
                                    errors.file_assessment
                                        ? "form-control is-invalid"
                                        : ""
                                }`}
                            />
                            {errors.file_assessment && (
                                <div
                                    style={{
                                        width: "100%",
                                        color: "#dc3545",
                                        marginTop: ".25rem",
                                        fontSize: "80%",
                                    }}
                                    className="fs-10"
                                >
                                    "Nama File Assessment" is required.
                                </div>
                            )}
                        </div>
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nama Lembaga Penyalur"
                            placeholder="Masukkan nama lembaga penyalur"
                            name="lembaga_penyalur"
                            onChange={handleChange("lembaga_penyalur")}
                            value={formState.lembaga_penyalur}
                            required={true}
                            readOnly={true}
                            errorMessage={errors.lembaga_penyalur}
                        />
                    </div>
                    <div className="col-6">
                        <FileInputForms
                            label="Upload File Invoice"
                            // placeholder={
                            //     "Please upload a .pdf / .jpg / .png / .jpg / .gif file"
                            // }
                            placeholder="Masukkan file invoice"
                            onChange={handleFileChangeInvoice}
                            required={true}
                            acceptTypes={"both"}
                            errorMessage={errors.upload_file_invoice}
                        />
                    </div>
                </div>
                <div className="row justify-content-start">
                    <div className="col-6">
                        <FileInputForms
                            label="Upload File Kwitansi"
                            // placeholder={
                            //     "Please upload a .pdf / .jpg / .png / .jpg / .gif images file"
                            // }
                            placeholder="Masukan file kwitansi"
                            onChange={handleFileChangeKwitansi}
                            required={true}
                            acceptTypes={"both"}
                            errorMessage={errors.upload_file_kwitansi}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-4">
                    <div className="col-12">
                        <div className="form-group">
                            <CancelButton />
                            <DraftButton
                                data={{ form: formState, status: "draft" }}
                                url={EndPointRoutePumk.SPM_PUMCreate}
                                addClass="ml-2"
                                requiredFields={[
                                    "tahun_penyaluran",
                                    "nama_file_assessment",
                                ]}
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
