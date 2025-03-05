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
    nama_file_assessment: string;
    tahun_penyaluran: string | number;
    nama_lembaga_penyalur: string;
    upload_file_invoice: File[] | null;
    upload_file_kwitansi: File[] | null;
}

interface AssessmentOption {
    value: string;
    label: string;
}

const Create = () => {
    const [assessment, setAssessment] = useState<AssessmentOption[]>([]);
    const [loading, setLoading] = useState(false);
    const [formState, setFormState] = useState<FormState>({
        nama_file_assessment: "",
        tahun_penyaluran: "",
        nama_lembaga_penyalur: "",
        upload_file_invoice: null,
        upload_file_kwitansi: null,
    });

    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        nama_file_assessment: null,
        upload_file_invoice: null,
        upload_file_kwitansi: null,
        nama_lembaga_penyalur: null,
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
                nama_lembaga_penyalur: "",
            }));
        } else if (key === "nama_file_assessment" && value.length > 0) {
            setSelectedAssessment(value);
            setFormState((prevState) => ({
                ...prevState,
                nama_file_assessment: value[0].id,
                nama_lembaga_penyalur: value[0].nama_lembaga_penyalur, // Update the upload_files in the state
            }));
            setErrors((prevState) => ({
                ...prevState,
                nama_file_assessment: null,
                nama_lembaga_penyalur: null,
            }));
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
            const response = await Axios.get(url);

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
                        <div className="form-group mb-0">
                            <label className="text-primary-pumk fs-8">
                                <span>Nama File Assessment</span>
                                <span style={{ color: "red" }}> *</span>
                            </label>
                            <Select
                                multi={false}
                                placeholder="Pilih nama file assessment"
                                values={selectedAssessment}
                                onChange={(selected) => {
                                    handleChange("nama_file_assessment")(
                                        selected,
                                    );
                                }}
                                valueField="id"
                                labelField="nama_file_assessment"
                                searchBy="nama_file_assessment"
                                options={assessmentOptions}
                                required={true}
                                loading={loadingAssessment}
                                clearOnBlur={true}
                                style={{ borderRadius: "8px" }}
                                className={`px-2 fs-9 ${
                                    errors.nama_file_assessment
                                        ? "form-control is-invalid"
                                        : ""
                                }`}
                            />
                            {errors.nama_file_assessment && (
                                <div
                                    style={{
                                        width: "100%",
                                        color: "#dc3545",
                                        marginTop: ".25rem",
                                        fontSize: "80%",
                                    }}
                                    className="fs-10"
                                >
                                    "Nama File Assessment" dibutuhkan.
                                </div>
                            )}
                        </div>
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nama Lembaga Penyalur"
                            placeholder="Masukkan nama lembaga penyalur"
                            name="nama_lembaga_penyalur"
                            onChange={handleChange("nama_lembaga_penyalur")}
                            value={formState.nama_lembaga_penyalur}
                            required={true}
                            readOnly={true}
                            errorMessage={errors.nama_lembaga_penyalur}
                        />
                    </div>
                    <div className="col-6">
                        <FileInputForms
                            label="Upload File Invoice"
                            placeholder="Masukkan file invoice"
                            onChange={handleFileChangeInvoice}
                            required={true}
                            acceptTypes={"both"}
                            errorMessage={errors.upload_file_invoice}
                            multiple={false}
                        />
                    </div>
                </div>
                <div className="row justify-content-start mt-3">
                    <div className="col-6">
                        <FileInputForms
                            label="Upload File Kwitansi"
                            placeholder="Masukan file kwitansi"
                            onChange={handleFileChangeKwitansi}
                            required={true}
                            acceptTypes={"both"}
                            errorMessage={errors.upload_file_kwitansi}
                            multiple={false}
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
                                    "nama_file_assessment",
                                    "nama_lembaga_penyalur",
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
