import { CancelButton } from "@/Components/PUMK/Components/Buttons/CancelButton";
import { DraftButton } from "@/Components/PUMK/Components/Buttons/DraftButtons";
import { SubmitButton } from "@/Components/PUMK/Components/Buttons/SubmitButton";
import { CardForm } from "@/Components/PUMK/Components/Cards/CardForm";
import FileInputForms from "@/Components/PUMK/Components/FormsAno/FileInputForms";
import InputForm from "@/Components/PUMK/Components/Forms/InputForms";
import SelectForm from "@/Components/PUMK/Components/Forms/SelectForms";
import TextAreaForm from "@/Components/PUMK/Components/Forms/TextAreaForm";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import { usePage } from "@inertiajs/inertia-react";
import Axios from "axios";
import React, { useState, useEffect } from "react";

interface DetailAssessment {
    id: string | number;
    nama_file_assessment: string;
}

interface FormState {
    nama_file_assessment: string | number;
    nama_file_memo: string;
    tahun_penyaluran: string;
    nomor_memo: string;
    perihal: string;
    tanggal_memo: string;
    upload_file: File[] | null;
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
    });

    const props = usePage().props;

    const detailAsessment = props.detailAsessment as DetailAssessment[];
    const formDetails = props.details as FormEditDetails;
    const items = detailAsessment.map((item: any) => ({
        value: item.id,
        label: item.nama_file_assessment,
    }));

    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        nama_file_assessment: null,
        nama_file_memo: null,
        tahun_penyaluran: null,
        nomor_memo: null,
        perihal: null,
        tanggal_memo: null,
        upload_file: null,
    });

    const setFieldError = (field: string, message: string) => {
        setErrors((prevErrors) => ({
            ...prevErrors,
            [field]: message,
        }));
    };

    const handleChange =
        (key: keyof FormState) => async (value: string | number) => {
            if (key === "nama_file_assessment") {
                try {
                    const response = await Axios.get(
                        EndPointRoutePumk.AssessmentDetail,
                        {
                            params: { id_assessment: value },
                        },
                    );
                    setFormState((prevState) => ({
                        ...prevState,
                        tahun_penyaluran: response.data.tahun_penyaluran, // Update the form state with fetched data
                    }));
                } catch (error) {
                    console.error("Error fetching data", error);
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
            upload_file: selectedFiles, // Update the upload files in the state
        }));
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
        }));
    }, [formDetails]);

    return (
        <MainPUMK title="Memo Penyalur" secondTitle="Edit Memo Penyalur">
            <CardForm formTitle="Edit Memo Penyalur">
                <div className="row justify-content-center">
                    <div className="col-8">
                        <SelectForm
                            label="File Assessment"
                            items={items} // Render dynamic select items
                            onChange={handleChange("nama_file_assessment")}
                            required={true}
                            value={formState.nama_file_assessment}
                            errorMessage={errors.nama_file_assessment}
                        />
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-8">
                        <InputForm
                            type="text"
                            label="Nama File Memo Penyaluran"
                            placeholder="Masukan Nama File Memo Penyaluran"
                            name="nama_file_memo"
                            onChange={handleChange("nama_file_memo")}
                            value={formState.nama_file_memo}
                            required={true}
                            errorMessage={errors.nama_file_memo}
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
                            required={true}
                            errorMessage={errors.tahun_penyaluran}
                        />
                    </div>
                    <div className="col-4">
                        <InputForm
                            type="text"
                            label="Nomor Memo"
                            placeholder="Masukan Nomor Memo"
                            name="nomor_memo"
                            onChange={handleChange("nomor_memo")}
                            value={formState.nomor_memo}
                            required={true}
                            errorMessage={errors.nomor_memo}
                        />
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-8">
                        <TextAreaForm
                            label="Perihal"
                            placeholder="Masukkan Perihal"
                            name="perihal"
                            onChange={handleChange("perihal")}
                            value={formState.perihal}
                            required={true}
                            errorMessage={errors.perihal}
                        />
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-4">
                        <InputForm
                            type="date"
                            label="Tanggal Memo"
                            placeholder="Pilih tanggal memo"
                            name="tanggal_memo"
                            onChange={handleChange("tanggal_memo")}
                            value={formState.tanggal_memo}
                            required={true}
                            errorMessage={errors.tanggal_memo}
                        />
                    </div>
                    <div className="col-4">
                        <FileInputForms
                            label="Upload File Memo Penyaluran"
                            placeholder="Please upload a PDF files"
                            onChange={handleFileChange}
                            acceptTypes={"pdf"}
                            errorMessage={errors.upload_file}
                            required={true}
                            value={formDetails.upload_file}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-4">
                    <div className="col-8">
                        <div className="form-group">
                            <CancelButton redirect={RoutePUMK.MemoPenyaluran} />
                            {formDetails.status === "draft" && (
                                <DraftButton
                                    data={{
                                        form: formState,
                                        id: formDetails.id,
                                        status: "draft",
                                    }}
                                    url={EndPointRoutePumk.MemoProposalEdit}
                                    addClass="ml-2"
                                />
                            )}
                            <SubmitButton
                                data={{
                                    form: formState,
                                    status: "selesai",
                                    id: formDetails.id,
                                }}
                                url={EndPointRoutePumk.MemoProposalEdit}
                                addClass="ml-2"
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

export default Edit;
