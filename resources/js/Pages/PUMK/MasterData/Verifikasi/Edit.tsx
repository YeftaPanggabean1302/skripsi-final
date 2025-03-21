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
import React, { useState, useEffect } from "react";
import { usePage } from "@inertiajs/inertia-react";
import { YearList } from "@/Enums/YearList";
import Select from "react-dropdown-select";

interface EditForm {
    details: {
        id: number;
        assessment_pumk_id: number | string;
        nama_file_assessment: string;
        nama_file_verifikasi: string;
        tanggal_verifikasi: string;
        tahun_penyaluran: string;
        nama_lembaga: string;
        nomor_perjanjian: string;
        nomor_pks: string;
        status: string;
        upload_file: File[] | null;
        upload_file_pendukung: File[] | null;
    };
}

interface FormState {
    id: number;
    nama_file_assessment: string | number;
    nama_file_verifikasi: string;
    tanggal_verifikasi: string;
    tahun_penyaluran: string;
    nama_lembaga_penyalur: string;
    nomor_perjanjian: string;
    upload_file: File[] | null;
    upload_file_pendukung: File[] | null;
    nama_assessment: string;
}

const Edit = ({ details }: EditForm) => {
    const [formState, setFormState] = useState<FormState>({
        id: 0,
        nama_file_assessment: "",
        nama_file_verifikasi: "",
        tanggal_verifikasi: "",
        tahun_penyaluran: "",
        nama_lembaga_penyalur: "",
        nomor_perjanjian: "",
        upload_file: null,
        upload_file_pendukung: null,
        nama_assessment: "",
    });

    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        nama_file_assessment: null,
        nama_file_verifikasi: null,
        tanggal_verifikasi: null,
        tahun_penyaluran: null,
        nama_lembaga: null,
        nomor_perjanjian: null,
        upload_file: null,
        upload_file_pendukung: null,
    });

    const setFieldError = (field: string, message: string) => {
        setErrors((prevErrors) => ({
            ...prevErrors,
            [field]: message,
        }));
    };

    const props = usePage().props;

    const detailAsessment = props.detailAsessment;

    const [selectedAssessment, setSelectedAssessment] = useState<any[]>([]);

    const [assessmentOptions, setAssessmentOptions] = useState<any[]>([]);

    const [loadingAssessment, setLoadingAssessment] = useState<boolean>(false);

    const handleChange = (key: keyof FormState) => async (value: any) => {
        if (key === "tahun_penyaluran") {
            fetchAssessment(value);
            setFormState((prevState) => ({
                ...prevState,
                nama_assessment: null,
                nama_file_assessment: null,
                nomor_perjanjian: "",
                nama_lembaga_penyalur: "",
                tahun_penyaluran: value,
            }));
        } else if (key === "nama_assessment" && value.length > 0) {
            setSelectedAssessment(value);
            setFormState((prevState) => ({
                ...prevState,
                nama_file_assessment: value[0].id,
                nama_lembaga_penyalur: value[0].nama_lembaga_penyalur,
                nama_assessment: value,
                nomor_perjanjian: value[0].nomor_pks,
            }));
            setErrors((prevState) => ({
                ...prevState,
                nama_file_assessment: null,
                nama_lembaga_penyalur: null,
                nama_assessment: null,
                nomor_perjanjian: null,
            }));
        } else {
            setFormState((prevState) => ({
                ...prevState,
                [key]: value,
            }));
        }
    };

    const handleFileChange = (selectedFiles: File[] | null) => {
        setFormState((prevState) => ({
            ...prevState,
            upload_file: selectedFiles, // Update the upload_files in the state
        }));
    };

    const handleFilePendukungChange = (selectedFiles: File[] | null) => {
        setFormState((prevState) => ({
            ...prevState,
            upload_file_pendukung: selectedFiles, // Update the upload_files in the state
        }));
    };

    const fetchAssessment = async (tahun: string | number) => {
        if (!tahun) return;

        setLoadingAssessment(true);
        try {
            const response = await Axios.get(
                `${EndPointRoutePumk.AssessmentListYearVerif}/${tahun}`,
            );
            setAssessmentOptions(response.data || []);

            if (details.tahun_penyaluran == tahun) {
                setSelectedAssessment([detailAsessment[0]]);
            } else {
                setSelectedAssessment([]);
            }
        } catch (error) {
            console.error("Error fetching assessment:", error);
            setAssessmentOptions([]);
        } finally {
            setLoadingAssessment(false);
        }
    };

    // Populate form with details when component mounts
    useEffect(() => {
        setFormState((prevState) => ({
            ...prevState,
            id: details.id,
            nama_file_assessment: details.assessment_pumk_id || "",
            nama_file_verifikasi: details.nama_file_verifikasi || "",
            tanggal_verifikasi: details.tanggal_verifikasi || "",
            tahun_penyaluran: details.tahun_penyaluran || "",
            nama_lembaga_penyalur: details.nama_lembaga || "",
            nomor_perjanjian: details.nomor_pks || "",
            upload_file: details.upload_file || null,
            upload_file_pendukung: details.upload_file_pendukung || null,
        }));

        fetchAssessment(details.tahun_penyaluran);
    }, [details]);

    return (
        <MainPUMK
            header="Verifikasi"
            title="Daftar Verifikasi"
            secondTitle={["Lihat Detil Verifikasi", "Edit Verifikasi"]}
            titleLinks={[
                `${RoutePUMK.Verifikasi}`,
                `${RoutePUMK.DetailVerifikasi}/${formState.id}`,
            ]}
        >
            <CardForm formTitle="Edit Verifikasi">
                <div className="row justify-content-center">
                    <div className="col-6">
                        {details.status == "draft" ? (
                            <SelectForm
                                label="Tahun Penyaluran PUMK"
                                items={YearList}
                                onChange={handleChange("tahun_penyaluran")}
                                required={true}
                                value={formState.tahun_penyaluran}
                                errorMessage={errors.tahun_penyaluran}
                            />
                        ) : (
                            <InputForm
                                type="text"
                                label="Tahun Penyaluran"
                                name="tahun_penyaluran"
                                onChange={handleChange("tahun_penyaluran")}
                                value={formState.tahun_penyaluran}
                                required={true}
                                readOnly
                            />
                        )}
                    </div>
                    <div className="col-6">
                        {details.status == "draft" ? (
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
                                        handleChange("nama_assessment")(
                                            selected,
                                        );
                                    }}
                                    valueField="id"
                                    labelField="nama_file_assessment"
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
                                        "Nama File Assessment" is required.
                                    </div>
                                )}
                            </div>
                        ) : (
                            <InputForm
                                type="text"
                                label="Nama File Assessment"
                                name="nama_file_assessment"
                                onChange={handleChange("nama_file_assessment")}
                                value={detailAsessment[0].nama_file_assessment}
                                required={true}
                                readOnly
                            />
                        )}
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nama lembaga Penyalur"
                            name="nama_lembaga"
                            placeholder="Masukkan Nama Lembaga Penyalur"
                            onChange={handleChange("nama_lembaga_penyalur")}
                            value={formState.nama_lembaga_penyalur}
                            required={true}
                            readOnly={true}
                            errorMessage={errors.nama_lembaga_penyalur}
                        />
                    </div>
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nomor Perjanjian"
                            placeholder="Masukan nomor perjanjian"
                            name="nomor_perjanjian"
                            onChange={handleChange("nomor_perjanjian")}
                            value={formState.nomor_perjanjian}
                            required={true}
                            errorMessage={errors.nomor_perjanjian}
                            readOnly
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nama File Verifikasi"
                            placeholder="Masukkan Nama File Verifikasi"
                            name="nama_file"
                            onChange={handleChange("nama_file_verifikasi")}
                            value={formState.nama_file_verifikasi}
                            required={true}
                            errorMessage={errors.nama_file_verifikasi}
                            maxLength={150}
                        />
                    </div>
                    <div className="col-6">
                        <InputForm
                            type="date"
                            label="Tanggal Verifikasi"
                            placeholder="Masukan tanggal Verifikasi"
                            name="tanggal_verifikasi"
                            onChange={handleChange("tanggal_verifikasi")}
                            value={formState.tanggal_verifikasi}
                            required={true}
                            errorMessage={errors.tanggal_verifikasi}
                        />
                    </div>
                </div>
                <div className="row justify-content-start mt-3">
                    <div className="col-6">
                        <FileInputForms
                            label="Upload File Verifikasi"
                            placeholder={"Masukan file verifikasi"}
                            onChange={handleFileChange}
                            required={true}
                            acceptTypes="pdf"
                            // value='["Print Label - 24 Apr 2024 (2).pdf"]'
                            multiple={false}
                            value={details.upload_file}
                            errorMessage={errors.upload_file}
                        />
                    </div>
                    <div className="col-6">
                        <FileInputForms
                            label="Upload Dokumen Pendukung Verifikasi"
                            placeholder={"Masukan Dokumen Pendukung Verifikasi"}
                            onChange={handleFilePendukungChange}
                            required={true}
                            acceptTypes="both"
                            value={details.upload_file_pendukung}
                            errorMessage={errors.upload_file_pendukung}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-4">
                    <div className="col-12">
                        <div className="form-group">
                            <CancelButton
                                redirect={`${RoutePUMK.DetailVerifikasi}/${formState.id}`}
                            />
                            {details.status == "draft" && (
                                <DraftButton
                                    data={{
                                        form: formState,
                                        status: "draft",
                                        id: details.id,
                                    }}
                                    url={EndPointRoutePumk.VerifikasiEdit}
                                    addClass="ml-2"
                                    requiredFields={[
                                        "tahun_penyaluran",
                                        "nama_file_assessment",
                                    ]}
                                />
                            )}
                            <SubmitButton
                                data={{
                                    form: formState,
                                    status: "selesai",
                                    id: details.id,
                                }}
                                url={EndPointRoutePumk.VerifikasiEdit}
                                addClass="ml-2"
                                setFieldError={setFieldError}
                                requiredFields={[
                                    "tahun_penyaluran",
                                    "nomor_perjanjian",
                                    "tanggal_verifikasi",
                                    "nama_file_assessment",
                                    "nama_file_verifikasi",
                                    "nama_lembaga_penyalur",
                                    "upload_file",
                                    "upload_file_pendukung",
                                ]}
                            />
                        </div>
                    </div>
                </div>
            </CardForm>
        </MainPUMK>
    );
};

export default Edit;
