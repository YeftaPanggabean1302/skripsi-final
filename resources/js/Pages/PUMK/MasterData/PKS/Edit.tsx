import { CancelButton } from "@/Components/PUMK/Components/Buttons/CancelButton";
import { DraftButton } from "@/Components/PUMK/Components/Buttons/DraftButtons";
import { SubmitButton } from "@/Components/PUMK/Components/Buttons/SubmitButton";
import { CardForm } from "@/Components/PUMK/Components/Cards/CardForm";
import FileInputForms from "@/Components/PUMK/Components/Forms/FileInputForms";
import InputForm from "@/Components/PUMK/Components/Forms/InputForms";
import SelectForm from "@/Components/PUMK/Components/Forms/SelectForms";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import { usePage } from "@inertiajs/inertia-react";
import Axios from "axios";
import React, { useEffect, useState } from "react";
import { YearList } from "@/Enums/YearList";
import Select from "react-dropdown-select";

interface FormEditDetails {
    id: number;
    assessment_id: string | number;
    nama_lembaga_penyalur: string;
    nama_file_pks: string;
    tahun_penyaluran: string;
    nomor_pks: string;
    nama_pks: string;
    tanggal_pks: string;
    nama_pihak_kedua: string;
    status: string;
    nomor_pks_pihak_kedua: string;
    upload_file_legal_review: File[] | null;
    upload_file_pks: File[] | null;
}

interface FormState {
    nama_file_assessment: string | number;
    nama_file_pks: string;
    tahun_penyaluran: string;
    nomor_pks: string;
    nama_pks: string;
    tanggal_pks: string;
    nama_pihak_kedua: string;
    nama_lembaga_penyalur: string;
    nomor_pks_pihak_kedua: string;
    upload_file_legal_review: File[] | null;
    upload_file_pks: File[] | null;
    nama_assessment: string;
}

const Edit = () => {
    const [formState, setFormState] = useState<FormState>({
        nama_file_assessment: "",
        nama_file_pks: "",
        tahun_penyaluran: "",
        nomor_pks: "",
        nama_pks: "",
        tanggal_pks: "",
        nama_pihak_kedua: "",
        nama_lembaga_penyalur: "",
        nomor_pks_pihak_kedua: "",
        upload_file_legal_review: null,
        upload_file_pks: null,
        nama_assessment: "",
    });

    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        nama_file_assessment: null,
        nama_file_pks: null,
        tahun_penyaluran: null,
        nomor_pks: null,
        nama_pks: null,
        tanggal_pks: null,
        nama_pihak_kedua: null,
        nama_lembaga_penyalur: null,
        nomor_pks_pihak_kedua: null,
        upload_file_legal_review: null,
        upload_file_pks: null,
        nama_assessment: null,
    });

    const [selectedAssessment, setSelectedAssessment] = useState<any[]>([]);

    const [assessmentOptions, setAssessmentOptions] = useState<any[]>([]);

    const [loadingAssessment, setLoadingAssessment] = useState<boolean>(false);

    const props = usePage().props;

    const detailAssessment = props.detailAsessment;

    const handleChange = (key: keyof FormState) => async (value: any) => {
        if (key === "tahun_penyaluran") {
            fetchAssessment(value);
            setFormState((prevState) => ({
                ...prevState,
                nama_assessment: null,
                nama_file_assessment: null,
                nama_pihak_kedua: "",
                tahun_penyaluran: value,
            }));
        } else if (key === "nama_assessment" && value.length > 0) {
            setSelectedAssessment(value);
            setFormState((prevState) => ({
                ...prevState,
                nama_file_assessment: value[0].id,
                nama_pihak_kedua: value[0].nama_lembaga_penyalur,
                nama_assessment: value,
            }));
            setErrors((prevState) => ({
                ...prevState,
                nama_file_assessment: null,
                nama_pihak_kedua: null,
                nama_assessment: null,
            }));
        } else {
            setFormState((prevState) => ({
                ...prevState,
                [key]: value,
            }));
        }
    };

    const handleFileChangeLegalReview = (selectedFiles: File[] | null) => {
        setFormState((prevState) => ({
            ...prevState,
            upload_file_legal_review: selectedFiles, // Update the upload_files in the state
        }));
    };

    const handleFileChangeFilePks = (selectedFiles: File[] | null) => {
        setFormState((prevState) => ({
            ...prevState,
            upload_file_pks: selectedFiles, // Update the upload_files in the state
        }));
    };

    const setFieldError = (field: string, message: string) => {
        setErrors((prevErrors) => ({
            ...prevErrors,
            [field]: message,
        }));
    };

    const fetchAssessment = async (tahun: string | number) => {
        if (!tahun) return;

        setLoadingAssessment(true);
        try {
            const response = await Axios.get(
                `${EndPointRoutePumk.AssessmentListYearPks}/${tahun}`,
            );
            setAssessmentOptions(response.data || []);

            if (formDetails.tahun_penyaluran == tahun) {
                setSelectedAssessment([detailAssessment[0]]);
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

    const formDetails = props.details as FormEditDetails;

    useEffect(() => {
        setFormState((prevState) => ({
            ...prevState,
            nama_file_assessment: formDetails.assessment_id || "",
            nama_file_pks: formDetails.nama_file_pks,
            tahun_penyaluran: formDetails.tahun_penyaluran,
            nomor_pks: formDetails.nomor_pks,
            nama_pihak_kedua: formDetails.nama_lembaga_penyalur,
            nama_pks: formDetails.nama_pks,
            tanggal_pks: formDetails.tanggal_pks,
            nomor_pks_pihak_kedua: formDetails.nomor_pks_pihak_kedua,
            upload_file_legal_review: formDetails.upload_file_legal_review,
            upload_file_pks: formDetails.upload_file_pks,
        }));

        fetchAssessment(formDetails.tahun_penyaluran);
    }, [formDetails]);

    return (
        <MainPUMK
            header="Perjanjian Kerjasama"
            title="Daftar Perjanjian Kerjasama"
            secondTitle={[
                "Lihat Detil Perjanjian Kerjasama",
                "Edit Perjanjian Kerjasama",
            ]}
            titleLinks={[
                `${RoutePUMK.Pks}`,
                `${RoutePUMK.DetailPks}/${formDetails.id}`,
            ]}
        >
            <CardForm formTitle="Edit Perjanjian Kerjasama">
                <div className="row justify-content-center">
                    <div className="col-6">
                        {formDetails.status == "draft" ? (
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
                                readOnly
                            />
                        )}
                    </div>
                    <div className="col-6">
                        {formDetails.status == "draft" ? (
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
                                    >
                                        "Nama File Assessment" dibutuhkan.
                                    </div>
                                )}
                            </div>
                        ) : (
                            <InputForm
                                type="text"
                                label="Nama File Assessment"
                                name="nama_file_assessment"
                                onChange={handleChange("nama_file_assessment")}
                                value={detailAssessment[0].nama_file_assessment}
                                readOnly
                            />
                        )}
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nama File PKS"
                            name="nama_file_pks"
                            onChange={handleChange("nama_file_pks")}
                            value={formState.nama_file_pks}
                            required={true}
                            errorMessage={errors.nama_file_pks}
                            maxLength={150}
                        />
                    </div>
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nama PKS"
                            placeholder="Masukan Nama PKS"
                            name="nama_pks"
                            onChange={handleChange("nama_pks")}
                            value={formState.nama_pks}
                            required={true}
                            errorMessage={errors.nama_pks}
                            maxLength={40}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nomor PKS"
                            placeholder="Masukan Nomor PKS"
                            name="nomor_pks"
                            onChange={handleChange("nomor_pks")}
                            value={formState.nomor_pks}
                            required={true}
                            errorMessage={errors.nomor_pks}
                            maxLength={50}
                        />
                    </div>
                    <div className="col-6">
                        <InputForm
                            type="date"
                            label="Tanggal PKS"
                            placeholder="Pilih tanggal PKS"
                            name="tanggal_pks"
                            onChange={handleChange("tanggal_pks")}
                            value={formState.tanggal_pks}
                            required={true}
                            errorMessage={errors.tanggal_pks}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nama Pihak Kedua"
                            placeholder="Masukkan nama pihak kedua ( Lembaga Penyalur )"
                            name="nama_pihak_kedua"
                            onChange={handleChange("nama_pihak_kedua")}
                            value={formState.nama_pihak_kedua}
                            readOnly
                            required={true}
                            errorMessage={errors.nama_pihak_kedua}
                        />
                    </div>
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nomor Pihak Kedua"
                            placeholder="Masukkan nomor pihak kedua"
                            name="nomor_pks_pihak_kedua"
                            onChange={handleChange("nomor_pks_pihak_kedua")}
                            value={formState.nomor_pks_pihak_kedua}
                            required={true}
                            errorMessage={errors.nomor_pks_pihak_kedua}
                            maxLength={50}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        <FileInputForms
                            label="Upload File Legal Review"
                            placeholder={"Masukan file legal review"}
                            onChange={handleFileChangeLegalReview}
                            acceptTypes={"pdf"}
                            required={true}
                            errorMessage={errors.upload_file_legal_review}
                            value={formState.upload_file_legal_review}
                        />
                    </div>
                    <div className="col-6">
                        <FileInputForms
                            label="Upload File PKS"
                            placeholder={"Masukan file pks"}
                            onChange={handleFileChangeFilePks}
                            acceptTypes={"pdf"}
                            required={true}
                            errorMessage={errors.upload_file_pks}
                            value={formState.upload_file_pks}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-4">
                    <div className="col-12">
                        <div className="form-group">
                            <CancelButton
                                redirect={`${RoutePUMK.DetailPks}/${formDetails.id}`}
                            />
                            {formDetails.status == "draft" && (
                                <DraftButton
                                    data={{
                                        form: formState,
                                        id: formDetails.id,
                                        status: "draft",
                                    }}
                                    url={EndPointRoutePumk.PksEdit}
                                    addClass="ml-2"
                                    requiredFields={[
                                        "nama_file_pks",
                                        "tahun_penyaluran",
                                        "nama_file_assessment",
                                    ]}
                                />
                            )}
                            <SubmitButton
                                data={{
                                    form: formState,
                                    id: formDetails.id,
                                    status: "selesai",
                                }}
                                url={EndPointRoutePumk.PksEdit}
                                addClass="ml-2"
                                setFieldError={setFieldError}
                                redirectUrl={RoutePUMK.Pks}
                                requiredFields={[
                                    "nama_file_assessment",
                                    "nama_file_pks",
                                    "tahun_penyaluran",
                                    "nomor_pks",
                                    "nama_pks",
                                    "tanggal_pks",
                                    "nama_pihak_kedua",
                                    "nomor_pks_pihak_kedua",
                                    "upload_file_legal_review",
                                    "upload_file_pks",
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
