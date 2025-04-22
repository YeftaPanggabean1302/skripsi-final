import { CancelButton } from "@/Components/PUMK/Components/Buttons/CancelButton";
import { DraftButton } from "@/Components/PUMK/Components/Buttons/DraftButtons";
import { SubmitButton } from "@/Components/PUMK/Components/Buttons/SubmitButton";
import { CardForm } from "@/Components/PUMK/Components/Cards/CardForm";
import FileInputForms from "@/Components/PUMK/Components/Forms/FileInputForms";
import InputDecimalNumber from "@/Components/PUMK/Components/Forms/InputDecimalNumber";
import InputForm from "@/Components/PUMK/Components/Forms/InputForms";
import SelectForm from "@/Components/PUMK/Components/Forms/SelectForms";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import { YearList } from "@/Enums/YearList";
import MainPUMK from "@/Layouts/MainPUMK";
import Axios from "axios";
import React, { useState, useEffect } from "react";
import Select from "react-dropdown-select";

interface FormState {
    nama_file_assessment: string;
    tanggal_assessment: string;
    tahun_penyaluran: string;
    nama_lembaga: string;
    alamat_lembaga_penyalur: string;
    sektor_bantuan: string;
    jumlah_anggaran_pumk: string | number;
    jumlah_mitra_binaan: string;
    upload_file: File[] | null;
    lembaga_penyaluran_details_id: string;
}

const jumlahMitraBinaan = [
    { value: "< 50", label: "< 50" },
    { value: "50 > 100", label: "50 > 100" },
    { value: "101 >= 150", label: "101 >= 150" },
    { value: "151 >=", label: "151 >=" },
];

const Create = () => {
    const [formState, setFormState] = useState<FormState>({
        nama_file_assessment: "",
        tanggal_assessment: "",
        tahun_penyaluran: "",
        nama_lembaga: "",
        alamat_lembaga_penyalur: "",
        sektor_bantuan: "PUMK",
        jumlah_anggaran_pumk: "",
        jumlah_mitra_binaan: "",
        upload_file: null,
        lembaga_penyaluran_details_id: "",
    });

    const [selectedNamaLembaga, setSelectedNamaLembaga] = useState([]);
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
    });

    useEffect(() => {
        if (formState.tahun_penyaluran) {
            fetchLembagaOptions(formState.tahun_penyaluran);
        }
    }, [formState.tahun_penyaluran]);

    const setFieldError = (field: string, message: string) => {
        setErrors((prevErrors) => ({
            ...prevErrors,
            [field]: message,
        }));
    };

    const handleChange = (key: keyof FormState) => (value: any) => {
        if (key === "tahun_penyaluran") {
            setFormState((prevState) => ({
                ...prevState,
                alamat_lembaga_penyalur: "",
                jumlah_anggaran_pumk: "",
                nama_lembaga: "",
                lembaga_penyaluran_details_id: "",
                tahun_penyaluran: value,
            }));
        } else if (key === "nama_lembaga" && value.length > 0) {
            const selected = value[0];
            setSelectedNamaLembaga(value);
            setFormState((prevState) => ({
                ...prevState,
                alamat_lembaga_penyalur: selected.address,
                jumlah_anggaran_pumk: selected.anggaran,
                nama_lembaga: selected.label,
                lembaga_penyaluran_details_id: selected.value,
            }));

            setFieldError("nama_lembaga", null);
            setFieldError("jumlah_anggaran_pumk", null);
            setFieldError("alamat_lembaga_penyalur", null);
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
            upload_file: selectedFiles,
        }));
    };

    const fetchLembagaOptions = async (tahun: string | number) => {
        if (!tahun) return;

        setLoading(true);
        try {
            const response = await Axios.get(
                `${EndPointRoutePumk.LembagaPenyalurDetails}?tahun=${tahun}`,
            );
            setLembagaOptions(response.data || []);
            setSelectedNamaLembaga([]);
        } catch (error) {
            setLembagaOptions([]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <MainPUMK
            header="Assessment"
            title="Daftar Assessment"
            secondTitle="Tambah Baru Assessment"
            titleLinks={[RoutePUMK.Asessment]}
        >
            <CardForm formTitle="Tambah Baru Assessment">
                <div className="row justify-content-center">
                    <div className="col-12">
                        <InputForm
                            type="text"
                            label="Nama File Assessment"
                            placeholder={"Masukan nama file assessment"}
                            name="nama_file_assessment"
                            onChange={handleChange("nama_file_assessment")}
                            value={formState.nama_file_assessment}
                            required={true}
                            errorMessage={errors.nama_file_assessment}
                            maxLength={150}
                            addClassLabel="text-primary-pumk fs-8"
                            className="fs-9"
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        <InputForm
                            type="date"
                            label="Tanggal Assessment"
                            placeholder="Masukan tanggal assessment"
                            name="tanggal_assessment"
                            onChange={handleChange("tanggal_assessment")}
                            value={formState.tanggal_assessment}
                            required={true}
                            errorMessage={errors.tanggal_assessment}
                            addClassLabel="text-primary-pumk fs-8"
                            className="fs-9"
                        />
                    </div>
                    <div className="col-6">
                        <SelectForm
                            label="Tahun Penyaluran PUMK"
                            items={YearList}
                            onChange={handleChange("tahun_penyaluran")}
                            placeholderOptions="Pilih tahun penyaluran PUMK"
                            required={true}
                            value={formState.tahun_penyaluran}
                            errorMessage={errors.tahun_penyaluran}
                            addClassLabel="text-primary-pumk fs-8"
                            addClassSelect="fs-9"
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-12">
                        <div className="form-group mb-0">
                            <label className="text-primary-pumk fs-8">
                                <span>Nama Lembaga Penyalur</span>
                                <span style={{ color: "red" }}> *</span>
                            </label>
                            <Select
                                multi={false}
                                placeholder="Pilih nama lembaga penyalur"
                                values={selectedNamaLembaga}
                                onChange={(selected) =>
                                    handleChange("nama_lembaga")(selected)
                                }
                                options={lembagaOptions}
                                required={true}
                                loading={loading}
                                clearOnBlur={true}
                                style={{ borderRadius: "8px" }}
                                className={`${
                                    errors.nama_lembaga
                                        ? "form-control is-invalid"
                                        : ""
                                }`}
                            />
                            {errors.nama_lembaga && (
                                <div
                                    className="fs-10"
                                    style={{
                                        width: "100%",
                                        color: "#dc3545",
                                        marginTop: ".25rem",
                                        fontSize: "80%",
                                    }}
                                >
                                    "Nama Lembaga Penyalur" dibutuhkan.
                                </div>
                            )}
                        </div>
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-12">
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
                            maxLength={250}
                            addClassLabel="text-primary-pumk fs-8"
                            className="fs-9"
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Sektor Bantuan"
                            placeholder="Sektor Bantuan"
                            name="sektor_bantuan"
                            value={formState.sektor_bantuan}
                            readOnly={true}
                            required={true}
                            errorMessage={errors.sektor_bantuan}
                            addClassLabel="text-primary-pumk fs-8"
                            className="fs-9"
                        />
                    </div>
                    <div className="col-6">
                        <InputDecimalNumber
                            label="Jumlah Anggaran PUMK (Rp)"
                            placeholder="Masukan Jumlah Anggaran PUMK"
                            name="jumlah_anggaran_pumk"
                            onChange={handleChange("jumlah_anggaran_pumk")}
                            value={formState.jumlah_anggaran_pumk}
                            required={true}
                            errorMessage={errors.jumlah_anggaran_pumk}
                            readOnly={true}
                            addClassLabel="text-primary-pumk fs-8"
                            className="fs-9"
                            withBadge={true}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        <SelectForm
                            label="Jumlah Mitra Binaan"
                            items={jumlahMitraBinaan}
                            onChange={handleChange("jumlah_mitra_binaan")}
                            placeholderOptions="Pilih jumlah mitra binaan"
                            required={true}
                            value={formState.jumlah_mitra_binaan}
                            errorMessage={errors.jumlah_mitra_binaan}
                            addClassLabel="text-primary-pumk fs-8"
                            addClassSelect="fs-9"
                        />
                    </div>
                    <div className="col-6">
                        <FileInputForms
                            label="Upload File Assessment"
                            placeholder={"Masukkan file Assessment"}
                            onChange={handleFileChange}
                            acceptTypes={"pdf"}
                            required={true}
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
                                url={EndPointRoutePumk.AssessmentCreate}
                                addClass="ml-2 fs-8"
                                requiredFields={[
                                    "nama_file_assessment",
                                    "tahun_penyaluran",
                                    "nama_lembaga",
                                ]}
                            />
                            <SubmitButton
                                data={{ form: formState, status: "selesai" }}
                                url={EndPointRoutePumk.AssessmentCreate}
                                addClass="ml-2 fs-8"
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

export default Create;
