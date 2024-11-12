import { CancelButton } from "@/Components/PUMK/Components/Buttons/CancelButton";
import { DraftButton } from "@/Components/PUMK/Components/Buttons/DraftButtons";
import { SubmitButton } from "@/Components/PUMK/Components/Buttons/SubmitButton";
import { CardForm } from "@/Components/PUMK/Components/Cards/CardForm";
import FileInputForms from "@/Components/PUMK/Components/Forms/FileInputForms";
import InputDecimalNumber from "@/Components/PUMK/Components/Forms/InputDecimalNumber";
import InputForm from "@/Components/PUMK/Components/Forms/InputForms";
import SelectForm from "@/Components/PUMK/Components/Forms/SelectForms";
import { EndPointRoutePumk } from "@/Enums/RoutePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import React, { useState, useEffect } from "react";

interface EditForm {
    details: {
        id: number;
        nama_file_assessment: string;
        tanggal_assessment: string;
        tahun_penyaluran: string;
        nama_lembaga: string;
        alamat_lembaga: string;
        sektor_bantuan: string;
        jumlah_anggaran: number;
        status: string;
        jumlah_mitra_binaan: string;
        upload_file: File[] | null;
    };
}

interface FormState {
    nama_file_assessment: string;
    tanggal_assessment: string;
    tahun_penyaluran: string;
    nama_lembaga: string;
    alamat_lembaga_penyalur: string;
    sektor_bantuan: string;
    jumlah_anggaran_pumk: number;
    jumlah_mitra_binaan: string;
    upload_file: File[] | null;
}

const tahunPenyaluranList = [
    { value: "2024", label: "2024" },
    { value: "2025", label: "2025" },
    { value: "2026", label: "2026" },
    { value: "2027", label: "2027" },
];

const jumlahMitraBinaan = [
    { value: "< 100", label: "< 100" },
    { value: "100 > 200", label: "100 > 200" },
    { value: "200 >=", label: "200 >=" },
];

const Edit = ({ details }: EditForm) => {
    const [formState, setFormState] = useState<FormState>({
        nama_file_assessment: "",
        tanggal_assessment: "",
        tahun_penyaluran: "",
        nama_lembaga: "",
        alamat_lembaga_penyalur: "",
        sektor_bantuan: "PUMK",
        jumlah_anggaran_pumk: 0,
        jumlah_mitra_binaan: "",
        upload_file: null,
    });

    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        nama_file_assessment: null,
        tanggal_assessment: null,
        tahun_penyaluran: null,
        nama_lembaga: null,
        alamat_lembaga_penyalur: null,
        jumlah_anggaran_pumk: null,
        jumlah_mitra_binaan: null,
        upload_file: null,
    });

    // Populate form with details when component mounts
    useEffect(() => {
        setFormState((prevState) => ({
            ...prevState,
            nama_file_assessment: details.nama_file_assessment || "",
            tanggal_assessment: details.tanggal_assessment || "",
            tahun_penyaluran: details.tahun_penyaluran || "",
            nama_lembaga: details.nama_lembaga || "",
            alamat_lembaga_penyalur: details.alamat_lembaga || "",
            sektor_bantuan: details.sektor_bantuan || "PUMK",
            jumlah_anggaran_pumk: details.jumlah_anggaran || 0,
            jumlah_mitra_binaan: details.jumlah_mitra_binaan || "",
            // upload_file: details.upload_file || null,
        }));
    }, [details]);

    const handleChange = (key: keyof FormState) => (value: string | number) => {
        setFormState((prevState) => ({
            ...prevState,
            [key]: value,
        }));
    };

    const handleFileChange = (selectedFiles: File[] | null) => {
        setFormState((prevState) => ({
            ...prevState,
            upload_file: selectedFiles, // Update the upload_files in the state
        }));
    };

    const setFieldError = (field: string, message: string) => {
        setErrors((prevErrors) => ({
            ...prevErrors,
            [field]: message,
        }));
    };

    return (
        <MainPUMK title="Edit Assessment" secondTitle="Edit Baru Assessment">
            <CardForm formTitle="Edit Assessment">
                <div className="row justify-content-center">
                    <div className="col-8">
                        <InputForm
                            type="text"
                            label="Nama File Assessment"
                            placeholder="Masukan nama file memo penyaluran"
                            name="nama_file_assessment"
                            onChange={handleChange("nama_file_assessment")}
                            value={formState.nama_file_assessment}
                            required={true}
                            errorMessage={errors.nama_file_assessment}
                        />
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-4">
                        <InputForm
                            type="date"
                            label="Tanggal Assessment"
                            placeholder="Masukan tanggal assessment"
                            name="tanggal_assessment"
                            onChange={handleChange("tanggal_assessment")}
                            value={formState.tanggal_assessment}
                            required={true}
                            errorMessage={errors.tanggal_assessment}
                        />
                    </div>
                    <div className="col-4">
                        <SelectForm
                            label="Tahun Penyaluran PUMK"
                            items={tahunPenyaluranList}
                            onChange={handleChange("tahun_penyaluran")}
                            value={formState.tahun_penyaluran}
                            required={true}
                            errorMessage={errors.tahun_penyaluran}
                        />
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-8">
                        <InputForm
                            type="text"
                            label="Nama Lembaga Penyalur"
                            placeholder="Masukan tanggal assessment"
                            name="nama_lembaga"
                            onChange={handleChange("nama_lembaga")}
                            value={formState.nama_lembaga}
                            required={true}
                            errorMessage={errors.nama_lembaga}
                        />
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-8">
                        <InputForm
                            type="text"
                            label="Alamat lembaga penyalur"
                            placeholder="Masukan alamat lembaga penyaluran"
                            name="alamat_lembaga_penyalur"
                            onChange={handleChange("alamat_lembaga_penyalur")}
                            value={formState.alamat_lembaga_penyalur}
                            required={true}
                            errorMessage={errors.alamat_lembaga_penyalur}
                        />
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-4">
                        <InputForm
                            type="text"
                            label="Nama Lembaga Penyalur"
                            placeholder="Sektor Bantuan"
                            name="sektor_bantuan"
                            value={formState.sektor_bantuan}
                            readOnly={true}
                            required={true}
                            errorMessage={errors.sektor_bantuan}
                        />
                    </div>
                    <div className="col-4">
                        <InputDecimalNumber
                            label="Jumlah Anggaran PUMK"
                            placeholder="Masukan Jumlah Anggaran PUMK"
                            name="jumlah_anggaran_pumk"
                            onChange={handleChange("jumlah_anggaran_pumk")}
                            value={formState.jumlah_anggaran_pumk}
                            required={true}
                            errorMessage={errors.jumlah_anggaran_pumk}
                        />
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-4">
                        <SelectForm
                            label="Jumlah Mitra Binaan"
                            items={jumlahMitraBinaan}
                            onChange={handleChange("jumlah_mitra_binaan")}
                            required={true}
                            value={formState.jumlah_mitra_binaan}
                            errorMessage={errors.jumlah_mitra_binaan}
                        />
                    </div>
                    <div className="col-4">
                        <FileInputForms
                            label="Upload File Assessment"
                            placeholder={"Please upload a PDF file"}
                            onChange={handleFileChange}
                            acceptTypes={"pdf"}
                            required={true}
                            errorMessage={errors.upload_file}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-4">
                    <div className="col-8">
                        <div className="form-group">
                            <CancelButton />
                            <DraftButton
                                data={{
                                    form: formState,
                                    status: "draft",
                                    id: details.id,
                                }}
                                url={EndPointRoutePumk.AssessmentEdit}
                                addClass="ml-2"
                            />
                            <SubmitButton
                                data={{
                                    form: formState,
                                    status: "selesai",
                                    id: details.id,
                                }}
                                url={EndPointRoutePumk.AssessmentEdit}
                                addClass="ml-2"
                                setFieldError={setFieldError}
                                requiredFields={[
                                    "nama_file_assessment",
                                    "tanggal_assessment",
                                    "tahun_penyaluran",
                                    "nama_lembaga",
                                    "alamat_lembaga_penyalur",
                                    "sektor_bantuan",
                                    "jumlah_anggaran_pumk",
                                    "jumlah_mitra_binaan",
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
