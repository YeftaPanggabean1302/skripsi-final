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
import React, { useState } from "react";
import { YearList } from "@/Enums/YearList";
import Select from "react-dropdown-select";

interface FormState {
    nama_file_assessment: string;
    file_assessment: string;
    nama_file: string;
    tahun_penyaluran: string;
    nama_lembaga_penyalur: string;
    nomor_perjanjian: string;
    tanggal_verifikasi: string;
    upload_file: File[] | null;
    upload_file_pendukung: File[] | null;
    nama_assessment: string;
}

const Create = () => {
    const [selectedAssessment, setSelectedAssessment] = useState<any[]>([]);

    const [assessmentOptions, setAssessmentOptions] = useState<any[]>([]);

    const [loadingAssessment, setLoadingAssessment] = useState<boolean>(false);

    const [formState, setFormState] = useState<FormState>({
        nama_file_assessment: "",
        file_assessment: "",
        nama_file: "",
        tahun_penyaluran: "",
        nama_lembaga_penyalur: "",
        nomor_perjanjian: "",
        tanggal_verifikasi: "",
        upload_file: null,
        upload_file_pendukung: null,
        nama_assessment: "",
    });

    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        nama_file_assessment: null,
        file_assessment: null,
        nama_file: null,
        tahun_penyaluran: null,
        nama_lembaga_penyalur: null,
        nomor_perjanjian: null,
        tanggal_verifikasi: null,
        upload_file: null,
        upload_file_pendukung: null,
    });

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
            setSelectedAssessment([]);
        } catch (error) {
            console.error("Error fetching assessment:", error);
            setAssessmentOptions([]);
        } finally {
            setLoadingAssessment(false);
        }
    };

    return (
        <MainPUMK
            header="Verifikasi"
            title="Daftar Verifikasi"
            secondTitle="Tambah Baru Verifikasi"
            titleLinks={[RoutePUMK.Verifikasi]}
        >
            <CardForm formTitle="Tambah Verifikasi">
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
                                    handleChange("nama_assessment")(selected);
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
                        <InputForm
                            type="text"
                            label="Nomor Perjanjian"
                            placeholder="Masukkan nomor Perjanjian"
                            name="nomor_perjanjian"
                            onChange={handleChange("nomor_perjanjian")}
                            value={formState.nomor_perjanjian}
                            required={true}
                            readOnly
                            errorMessage={errors.nomor_perjanjian}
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
                            onChange={handleChange("nama_file")}
                            value={formState.nama_file}
                            required={true}
                            errorMessage={errors.nama_file}
                            maxLength={150}
                        />
                    </div>
                    <div className="col-6">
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
                <div className="row justify-content-start mt-3">
                    <div className="col-6">
                        <FileInputForms
                            label="Upload Lembar Verifikasi"
                            placeholder={"Masukan Lembar Verifikasi"}
                            onChange={handleFileChange}
                            required={true}
                            acceptTypes="pdf"
                            multiple={false}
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
                            errorMessage={errors.upload_file_pendukung}
                            customAcceptedTypes={[
                                ".pdf",
                                ".xls",
                                ".xlsx",
                                ".csv",
                                ".jpg",
                                ".jpeg",
                                ".png",
                            ].join(",")}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-4">
                    <div className="col-12">
                        <div className="form-group">
                            <CancelButton />
                            <DraftButton
                                data={{ form: formState, status: "draft" }}
                                url={EndPointRoutePumk.VerifikasiCreate}
                                addClass="ml-2"
                                requiredFields={[
                                    "tahun_penyaluran",
                                    "nama_file_assessment",
                                ]}
                            />
                            <SubmitButton
                                data={{ form: formState, status: "selesai" }}
                                url={EndPointRoutePumk.VerifikasiCreate}
                                addClass="ml-2"
                                setFieldError={setFieldError}
                                requiredFields={[
                                    "nama_file_assessment",
                                    "tahun_penyaluran",
                                    "nama_lembaga_penyalur",
                                    "nomor_perjanjian",
                                    "tanggal_verifikasi",
                                    "nama_file",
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

export default Create;
