import { CancelButton } from "@/Components/PUMK/Components/Buttons/CancelButton";
import { DraftButton } from "@/Components/PUMK/Components/Buttons/DraftButtons";
import { SubmitButton } from "@/Components/PUMK/Components/Buttons/SubmitButton";
import { CardForm } from "@/Components/PUMK/Components/Cards/CardForm";
import FileInputForms from "@/Components/PUMK/Components/Forms/FileInputForms";
import InputForm from "@/Components/PUMK/Components/Forms/InputForms";
import SelectForm from "@/Components/PUMK/Components/Forms/SelectForms";
import Select from "react-dropdown-select";
import TextAreaForm from "@/Components/PUMK/Components/Forms/TextAreaForm";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import Axios from "axios";
import React, { useState } from "react";
import { YearList } from "@/Enums/YearList";

interface DetailAsessment {
    detailAsessment?: {
        id: number;
        nama_file_assessment: string;
    }[];
}

interface FormState {
    nama_file_assessment: string;
    nama_file_memo: string;
    tahun_penyaluran: string;
    nomor_memo: string;
    perihal: string;
    tanggal_memo: string;
    upload_file: File[] | null;
    nama_assessment: string;
    nama_lembaga_penyalur: string;
}

const Create = ({ detailAsessment }: DetailAsessment) => {
    const [formState, setFormState] = useState<FormState>({
        nama_file_assessment: "",
        nama_file_memo: "",
        tahun_penyaluran: "",
        nomor_memo: "",
        perihal: "",
        tanggal_memo: "",
        upload_file: null,
        nama_assessment: "",
        nama_lembaga_penyalur: "",
    });

    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        nama_file_assessment: null,
        nama_file_memo: null,
        tahun_penyaluran: null,
        nomor_memo: null,
        perihal: null,
        tanggal_memo: null,
        upload_file: null,
        nama_assessment: null,
        nama_lembaga_penyalur: null,
    });

    const setFieldError = (field: string, message: string) => {
        setErrors((prevErrors) => ({
            ...prevErrors,
            [field]: message,
        }));
    };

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
                tahun_penyaluran: value,
            }));
        } else if (key === "nama_file_assessment" && value.length > 0) {
            setSelectedAssessment(value);
            console.log(value);

            setFormState((prevState) => ({
                ...prevState,
                nama_file_assessment: value[0].id,
                nama_lembaga_penyalur: value[0].nama_lembaga_penyalur,
                nama_assessment: value,
            }));
            setErrors((prevState) => ({
                ...prevState,
                nama_file_assessment: null,
                nama_lembaga_penyalur: null,
                nama_assessment: null,
            }));
        } else {
            setFormState((prevState) => ({
                ...prevState,
                [key]: value,
            }));
        }
    };

    const fetchAssessment = async (tahun: string | number) => {
        if (!tahun) return;

        setLoadingAssessment(true);
        try {
            const response = await Axios.get(
                `${EndPointRoutePumk.AssessmentListYear}/${tahun}`,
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

    const handleFileChange = (selectedFiles: File[] | null) => {
        setFormState((prevState) => ({
            ...prevState,
            upload_file: selectedFiles, // Update the upload_files in the state
        }));
    };

    return (
        <MainPUMK
            header="Memo Penyaluran"
            title="Daftar Memo Penyalur"
            secondTitle="Tambah Memo Penyaluran"
            titleLinks={[RoutePUMK.MemoPenyaluran]}
        >
            <CardForm formTitle="Tambah Baru Memo Penyaluran">
                <div className="row justify-content-center">
                    <div className="col-6">
                        <SelectForm
                            label="Tahun Penyaluran PUMK"
                            items={YearList}
                            onChange={handleChange("tahun_penyaluran")}
                            required={true}
                            value={formState.tahun_penyaluran}
                            errorMessage={errors.tahun_penyaluran}
                            addClassLabel="text-primary-pumk fs-8"
                            addClassSelect="fs-9"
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
                    <div className="col-12">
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
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            placeholder={"Masukkan Nama File Memo Penyalur"}
                            label="Nama File Memo Penyaluran"
                            name="nama_file_memo"
                            onChange={handleChange("nama_file_memo")}
                            value={formState.nama_file_memo}
                            required={true}
                            errorMessage={errors.nama_file_memo}
                            maxLength={150}
                            addClassLabel="text-primary-pumk fs-8"
                            className="fs-9"
                        />
                    </div>
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nomor Memo"
                            placeholder="Masukan Nomor Memo"
                            name="nomor_memo"
                            onChange={handleChange("nomor_memo")}
                            value={formState.nomor_memo}
                            required={true}
                            errorMessage={errors.nomor_memo}
                            addClassLabel="text-primary-pumk fs-8"
                            className="fs-9"
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-12">
                        <TextAreaForm
                            label="Perihal"
                            placeholder="Masukkan Perihal"
                            name="perihal"
                            onChange={handleChange("perihal")}
                            value={formState.perihal}
                            required={true}
                            errorMessage={errors.perihal}
                            maxLength={500}
                            addClassLabel="text-primary-pumk fs-8"
                            addClass="fs-9"
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        <InputForm
                            type="date"
                            label="Tanggal Memo"
                            placeholder="Pilih tanggal memo"
                            name="tanggal_memo"
                            onChange={handleChange("tanggal_memo")}
                            value={formState.tanggal_memo}
                            required={true}
                            errorMessage={errors.tanggal_memo}
                            addClassLabel="text-primary-pumk fs-8"
                            className="fs-9"
                        />
                    </div>
                    <div className="col-6">
                        <FileInputForms
                            label="Upload File Memo Penyaluran"
                            placeholder={"Masukan file memo penyaluran"}
                            onChange={handleFileChange}
                            required={true}
                            acceptTypes={"pdf"}
                            errorMessage={errors.upload_file}
                            addClassLabel="text-primary-pumk fs-8"
                            addClassFile="fs-9"
                            multiple={false}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-4">
                    <div className="col-12">
                        <div className="form-group">
                            <CancelButton addClass="fs-8" />
                            <DraftButton
                                data={{ form: formState, status: "draft" }}
                                url={EndPointRoutePumk.MemoProposalCreate}
                                addClass="ml-2 fs-8"
                                requiredFields={[
                                    "tahun_penyaluran",
                                    "nama_file_assessment",
                                    "nama_file_memo",
                                ]}
                            />
                            <SubmitButton
                                data={{ form: formState, status: "selesai" }}
                                url={EndPointRoutePumk.MemoProposalCreate}
                                addClass="ml-2 fs-8"
                                setFieldError={setFieldError}
                                requiredFields={[
                                    "nama_file_assessment",
                                    "nama_file_memo",
                                    "tahun_penyaluran",
                                    "nomor_memo",
                                    "perihal",
                                    "tanggal_memo",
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
