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
import Axios from "axios";
import React, { useState } from "react";
import { getLembagaPenyalurDetailsByAssessment } from "../../Traits/LembagaPenyalur";

interface DetailAsessment {
    detailAsessment?: {
        id: number;
        nama_file_assessment: string;
    }[];
}

interface FormState {
    nama_file_assessment: string;
    nama_file_pks: string;
    tahun_penyaluran: string;
    nomor_pks: string;
    nama_pks: string;
    tanggal_pks: string;
    nama_pihak_kedua: string;
    nomor_pihak_kedua: string;
    nama_lembaga_penyalur: string;
    upload_file_legal_review: File[] | null;
    upload_file_pks: File[] | null;
}

const Create = ({ detailAsessment }: DetailAsessment) => {
    const [formState, setFormState] = useState<FormState>({
        nama_file_assessment: "",
        nama_file_pks: "",
        tahun_penyaluran: "",
        nomor_pks: "",
        nama_pks: "",
        tanggal_pks: "",
        nama_pihak_kedua: "",
        nomor_pihak_kedua: "",
        nama_lembaga_penyalur: "",
        upload_file_legal_review: null,
        upload_file_pks: null,
    });

    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        nama_file_assessment: null,
        nama_file_pks: null,
        tahun_penyaluran: null,
        nomor_pks: null,
        nama_pks: null,
        tanggal_pks: null,
        nama_pihak_kedua: null,
        nomor_pihak_kedua: null,
        nama_lembaga_penyalur: null,
        upload_file_legal_review: null,
        upload_file_pks: null,
    });

    const setFieldError = (field: string, message: string) => {
        setErrors((prevErrors) => ({
            ...prevErrors,
            [field]: message,
        }));
    };

    const handleChange =
        (key: keyof FormState) => async (value: string | number) => {
            if (key == "nama_file_assessment") {
                try {
                    const response = await Axios.get(
                        EndPointRoutePumk.AssessmentDetail,
                        {
                            params: {
                                id_assessment: value,
                            },
                        },
                    );

                    const lembagaResponse =
                        await getLembagaPenyalurDetailsByAssessment(value);

                    setFormState((prevState) => ({
                        ...prevState,
                        tahun_penyaluran: response.data.tahun_penyaluran,
                        nama_pihak_kedua: lembagaResponse.nama_lembaga_penyalur, // Update the upload_files in the state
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

    const itemsAssessment = detailAsessment.map((item) => ({
        value: item.id,
        label: item.nama_file_assessment,
    }));

    return (
        <MainPUMK title="Perjanjian Kerjasama" secondTitle="Tambah PKS">
            <CardForm formTitle="Tambah PKS">
                <div className="row justify-content-center">
                    <div className="col-8">
                        <SelectForm
                            label="File Assessment"
                            items={itemsAssessment}
                            onChange={handleChange("nama_file_assessment")}
                            required={true}
                            value={formState.nama_file_assessment}
                            errorMessage={errors.nama_file_assessment}
                        />
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-4">
                        <InputForm
                            type="text"
                            label="Nama File PKS"
                            placeholder="Nama File PKS"
                            name="nama_file_pks"
                            onChange={handleChange("nama_file_pks")}
                            value={formState.nama_file_pks}
                            required={true}
                            errorMessage={errors.nama_file_pks}
                            maxLength={150}
                        />
                    </div>
                    <div className="col-4">
                        <InputForm
                            type="text"
                            label="Tahun Penyaluran"
                            placeholder={"Tahun Penyaluran"}
                            name="tahun_penyaluran"
                            onChange={handleChange("tahun_penyaluran")}
                            value={formState.tahun_penyaluran}
                            readOnly={true}
                            required={true}
                            errorMessage={errors.tahun_penyaluran}
                        />
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-4">
                        <InputForm
                            type="text"
                            label="Nama PKS"
                            placeholder="Masukan Nama PKS"
                            name="nama_pks"
                            onChange={handleChange("nama_pks")}
                            value={formState.nama_pks}
                            required={true}
                            errorMessage={errors.nama_pks}
                            maxLength={150}
                        />
                    </div>
                    <div className="col-4">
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
                </div>
                <div className="row justify-content-center">
                    <div className="col-4">
                        <InputForm
                            type="text"
                            label="Nama Pihak Kedua"
                            placeholder="Masukkan nama pihak kedua ( Lembaga Penyalur )"
                            name="nama_pihak_kedua"
                            onChange={handleChange("nama_pihak_kedua")}
                            value={formState.nama_pihak_kedua}
                            required={true}
                            readOnly
                            errorMessage={errors.nama_pihak_kedua}
                        />
                    </div>
                    <div className="col-4">
                        <InputForm
                            type="text"
                            label="Nomor Pihak Kedua"
                            placeholder="Masukkan nomor pihak kedua"
                            name="nomor_pihak_kedua"
                            onChange={handleChange("nomor_pihak_kedua")}
                            value={formState.nomor_pihak_kedua}
                            required={true}
                            errorMessage={errors.nomor_pihak_kedua}
                            maxLength={50}
                        />
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-4">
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
                    <div className="col-2">
                        <FileInputForms
                            label="Upload File Legal Review"
                            placeholder={"Please upload .pdf file"}
                            onChange={handleFileChangeLegalReview}
                            acceptTypes={"pdf"}
                            required={true}
                            errorMessage={errors.upload_file_legal_review}
                        />
                    </div>
                    <div className="col-2">
                        <FileInputForms
                            label="Upload File File PKS"
                            placeholder={"Please upload a .pdf file"}
                            onChange={handleFileChangeFilePks}
                            acceptTypes={"pdf"}
                            required={true}
                            errorMessage={errors.upload_file_pks}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-4">
                    <div className="col-8">
                        <div className="form-group">
                            <CancelButton />
                            <DraftButton
                                data={{ form: formState, status: "draft" }}
                                url={EndPointRoutePumk.PksCreate}
                                addClass="ml-2"
                            />
                            <SubmitButton
                                data={{ form: formState, status: "selesai" }}
                                url={EndPointRoutePumk.PksCreate}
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
                                    "nomor_pihak_kedua",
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

export default Create;
