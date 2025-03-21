import { CancelButton } from "@/Components/PUMK/Components/Buttons/CancelButton";
import { DraftButton } from "@/Components/PUMK/Components/Buttons/DraftButtons";
import { SubmitButton } from "@/Components/PUMK/Components/Buttons/SubmitButton";
import { CardForm } from "@/Components/PUMK/Components/Cards/CardForm";
import FileInputForms from "@/Components/PUMK/Components/Forms/FileInputForms";
import InputForm from "@/Components/PUMK/Components/Forms/InputForms";
import SelectForm from "@/Components/PUMK/Components/Forms/SelectForms";
import TextAreaForm from "@/Components/PUMK/Components/Forms/TextAreaForm";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import { usePage } from "@inertiajs/inertia-react";
import Axios from "axios";
import React, { useState, useEffect } from "react";
import { YearList } from "@/Enums/YearList";
import Select from "react-dropdown-select";

interface FormState {
    nama_file_assessment: string | number;
    nama_file_memo: string;
    tahun_penyaluran: string;
    nomor_memo: string;
    perihal: string;
    tanggal_memo: string;
    upload_file: File[] | null;
    nama_assessment: "";
    nama_lembaga_penyalur: string;
}

interface FormEditDetails {
    id: number;
    assessment_id: string | number;
    nama_file_memo: string;
    tahun_penyaluran: string;
    nomor_memo: string;
    perihal: string;
    tanggal_memo: string;
    status: string;
    upload_file: File[] | null;
    nama_lembaga_penyaluran: string;
}

const Edit = () => {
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

    const [selectedAssessment, setSelectedAssessment] = useState<any[]>([]);

    const [assessmentOptions, setAssessmentOptions] = useState<any[]>([]);

    const [loadingAssessment, setLoadingAssessment] = useState<boolean>(false);

    const props = usePage().props;

    const formDetails = props.details as FormEditDetails;
    const detailAssessment = props.detailAsessment;

    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        nama_file_assessment: null,
        nama_file_memo: null,
        tahun_penyaluran: null,
        nomor_memo: null,
        perihal: null,
        tanggal_memo: null,
        upload_file: null,
        nama_lembaga_penyalur: "",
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
                tahun_penyaluran: value,
            }));
        } else if (key === "nama_assessment" && value.length > 0) {
            setSelectedAssessment(value);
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

    const handleFileChange = (selectedFiles: File[] | null) => {
        setFormState((prevState) => ({
            ...prevState,
            upload_file: selectedFiles, // Update the upload files in the state
        }));
    };

    const fetchAssessment = async (tahun: string | number) => {
        if (!tahun) return;

        setLoadingAssessment(true);
        try {
            const response = await Axios.get(
                `${EndPointRoutePumk.AssessmentListYear}/${tahun}`,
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

    useEffect(() => {
        setFormState((prevState) => ({
            ...prevState,
            nama_file_assessment: formDetails.assessment_id || "",
            nama_file_memo: formDetails.nama_file_memo,
            tahun_penyaluran: formDetails.tahun_penyaluran,
            nomor_memo: formDetails.nomor_memo,
            perihal: formDetails.perihal,
            tanggal_memo: formDetails.tanggal_memo,
            nama_lembaga_penyalur: formDetails.nama_lembaga_penyaluran,
        }));

        fetchAssessment(formDetails.tahun_penyaluran);
    }, [formDetails]);

    return (
        <MainPUMK
            header="Memo Penyaluran"
            title="Daftar Memo Penyaluran"
            secondTitle={[
                "Lihat Detil Memo Penyaluran",
                "Edit Memo Penyaluran",
            ]}
            titleLinks={[
                `${RoutePUMK.MemoPenyaluran}`,
                `${RoutePUMK.DetailMemoPenyaluran}/${formDetails.id}`,
            ]}
        >
            <CardForm formTitle="Edit Memo Penyalur">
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
                                addClassLabel="text-primary-pumk fs-8"
                                addClassSelect="fs-9"
                            />
                        ) : (
                            <InputForm
                                type="text"
                                label="Tahun Penyaluran"
                                name="tahun_penyaluran"
                                onChange={handleChange("tahun_penyaluran")}
                                value={formState.tahun_penyaluran}
                                readOnly
                                addClassLabel="text-primary-pumk fs-8"
                                className="fs-9"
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
                                value={detailAssessment[0].nama_file_assessment}
                                readOnly
                                addClassLabel="text-primary-pumk fs-8"
                                className="fs-9"
                            />
                        )}
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-12">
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
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nama File Memo Penyaluran"
                            name="nama_file_memo"
                            placeholder="Masukkan Nama File Memo Penyaluran"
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
                            addClassLabel="text-primary-pumk fs-8"
                            addClass="fs-9"
                            maxLength={500}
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
                            placeholder="Masukan file memo penyaluran"
                            onChange={handleFileChange}
                            acceptTypes={"pdf"}
                            errorMessage={errors.upload_file}
                            required={true}
                            value={formDetails.upload_file}
                            addClassLabel="text-primary-pumk fs-8"
                            addClassFile="fs-9"
                            multiple={false}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-4">
                    <div className="col-12">
                        <div className="form-group">
                            <CancelButton
                                addClass="fs-8"
                                redirect={`${RoutePUMK.DetailMemoPenyaluran}/${formDetails.id}`}
                            />
                            {formDetails.status === "draft" && (
                                <DraftButton
                                    data={{
                                        form: formState,
                                        id: formDetails.id,
                                        status: "draft",
                                    }}
                                    url={EndPointRoutePumk.MemoProposalEdit}
                                    addClass="ml-2 fs-8"
                                    requiredFields={[
                                        "tahun_penyaluran",
                                        "nama_file_assessment",
                                        "nama_file_memo",
                                    ]}
                                />
                            )}
                            <SubmitButton
                                data={{
                                    form: formState,
                                    status: "selesai",
                                    id: formDetails.id,
                                }}
                                url={EndPointRoutePumk.MemoProposalEdit}
                                addClass="ml-2 fs-8"
                                setFieldError={setFieldError}
                                requiredFields={[
                                    "nama_file_assessment",
                                    "nama_file_memo",
                                    "tahun_penyaluran",
                                    "nomor_memo",
                                    "perihal",
                                    "tanggal_memo",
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
