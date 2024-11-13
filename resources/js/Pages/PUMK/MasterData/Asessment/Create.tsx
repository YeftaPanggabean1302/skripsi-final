import { CancelButton } from "@/Components/PUMK/Components/Buttons/CancelButton";
import { DraftButton } from "@/Components/PUMK/Components/Buttons/DraftButtons";
import { SubmitButton } from "@/Components/PUMK/Components/Buttons/SubmitButton";
import { CardForm } from "@/Components/PUMK/Components/Cards/CardForm";
import FileInputForms from "@/Components/PUMK/Components/Forms/FileInputForms";
import InputDecimalNumber from "@/Components/PUMK/Components/Forms/InputDecimalNumber";
import InputForm from "@/Components/PUMK/Components/Forms/InputForms";
import SelectForm from "@/Components/PUMK/Components/Forms/SelectForms";
import { EndPointRoutePumk } from "@/Enums/RoutePUMK";
import { YearList } from "@/Enums/YearList";
import MainPUMK from "@/Layouts/MainPUMK";
import Axios from "axios";
import React, { useState } from "react";
import Select from "react-dropdown-select";

interface FormState {
    nama_file_assessment: string;
    tanggal_assessment: string;
    tahun_penyaluran: string;
    nama_lembaga: any;
    alamat_lembaga_penyalur: string;
    sektor_bantuan: string;
    jumlah_anggaran_pumk: string | number;
    jumlah_mitra_binaan: string;
    upload_file: File[] | null;
    nama_lembaga_fix: string;
    lembaga_penyaluran_details_id: string;
}

const jumlahMitraBinaan = [
    { value: "< 100", label: "< 100" },
    { value: "100 > 200", label: "100 > 200" },
    { value: "200 >=", label: "200 >=" },
];

const Create = () => {
    const [formState, setFormState] = useState<FormState>({
        nama_file_assessment: "",
        tanggal_assessment: "",
        tahun_penyaluran: "",
        nama_lembaga: [],
        alamat_lembaga_penyalur: "",
        sektor_bantuan: "PUMK",
        jumlah_anggaran_pumk: "",
        jumlah_mitra_binaan: "",
        upload_file: null,
        nama_lembaga_fix: "",
        lembaga_penyaluran_details_id: "",
    });

    const [lembagaOptions, setLembagaOptions] = useState<any[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        nama_file_assessment: null,
        tanggal_assessment: null,
        tahun_penyaluran: null,
        nama_lembaga: null,
        alamat_lembaga_penyalur: null,
        jumlah_anggaran_pumk: null,
        jumlah_mitra_binaan: null,
        upload_file: null,
        nama_lembaga_fix: null,
    });

    const setFieldError = (field: string, message: string) => {
        setErrors((prevErrors) => ({
            ...prevErrors,
            [field]: message,
        }));
    };

    const handleChange = (key: keyof FormState) => (value: any) => {
        if (key == "tahun_penyaluran") {
            handleTahunPenyaluranChange(value);
        }

        if (key == "nama_lembaga") {
            setFormState((prevState) => ({
                ...prevState,
                nama_lembaga_fix: value.label,
                lembaga_penyaluran_details_id: value.value,
                jumlah_anggaran_pumk: value.anggaran,
                alamat_lembaga_penyalur: value.address,
            }));

            setErrors((prevErrors) => ({
                ...prevErrors,
                jumlah_anggaran_pumk: null,
                alamat_lembaga_penyalur: null,
                nama_lembaga_fix: null,
            }));
        }

        setFormState((prevState) => ({
            ...prevState,
            [key]: Array.isArray(value) ? value : value.toString(),
        }));
    };

    const handleFileChange = (selectedFiles: File[] | null) => {
        setFormState((prevState) => ({
            ...prevState,
            upload_file: selectedFiles, // Update the upload_files in the state
        }));
    };

    const handleTahunPenyaluranChange = (value: string | number) => {
        handleChange("tahun_penyaluran");
        fetchLembagaOptions(value);
    };

    const fetchLembagaOptions = async (tahun: string | number) => {
        if (!tahun) return;

        setLoading(true);
        try {
            const response = await Axios.get(
                `${EndPointRoutePumk.LembagaPenyalurDetails}?tahun=${tahun}`,
            );
            setLembagaOptions(response.data || []);
        } catch (error) {
            setLembagaOptions([]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <MainPUMK
            title="Tambah Assessment"
            secondTitle="Tambah Baru Assessment"
        >
            <CardForm formTitle="Tambah Assessment">
                <div className="row justify-content-center">
                    <div className="col-8">
                        <InputForm
                            type="text"
                            label="Nama File Assessment"
                            placeholder="Masukan nama file assessment"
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
                            items={YearList}
                            onChange={handleChange("tahun_penyaluran")}
                            required={true}
                            value={formState.tahun_penyaluran}
                            errorMessage={errors.tahun_penyaluran}
                        />
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-8">
                        <div className="form-group">
                            <label>
                                <strong>Nama Lembaga</strong>
                                <span style={{ color: "red" }}> *</span>
                            </label>
                            <Select
                                placeholder="Pilih nama lembaga penyalur"
                                values={
                                    formState.nama_lembaga
                                        ? [formState.nama_lembaga]
                                        : []
                                } // Wrap in array since `react-dropdown-select` expects this
                                onChange={(selected) =>
                                    handleChange("nama_lembaga")(selected[0])
                                } // Store the entire object
                                options={lembagaOptions.map((option) => ({
                                    value: option.value, // Unique ID
                                    label: option.label, // Label for display
                                    address: option.address, // Add extra data
                                    anggaran: option.anggaran, // Add extra data
                                }))}
                                required={true}
                                loading={loading}
                            />
                        </div>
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
                            readOnly={true}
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
                            readOnly={true}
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
                                data={{ form: formState, status: "draft" }}
                                url={EndPointRoutePumk.AssessmentCreate}
                                addClass="ml-2"
                            />
                            <SubmitButton
                                data={{ form: formState, status: "selesai" }}
                                url={EndPointRoutePumk.AssessmentCreate}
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
                                    "nama_lembaga_fix",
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
