import { CancelButton } from "@/Components/PUMK/Components/Buttons/CancelButton";
import { DraftButton } from "@/Components/PUMK/Components/Buttons/DraftButtons";
import { SubmitButton } from "@/Components/PUMK/Components/Buttons/SubmitButton";
import { CardForm } from "@/Components/PUMK/Components/Cards/CardForm";
import FileInputForms from "@/Components/PUMK/Components/FormsAno/FileInputForms";
import InputDecimalNumber from "@/Components/PUMK/Components/Forms/InputDecimalNumber";
import InputForm from "@/Components/PUMK/Components/Forms/InputForms";
import SelectForm from "@/Components/PUMK/Components/Forms/SelectForms";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import { YearList } from "@/Enums/YearList";
import MainPUMK from "@/Layouts/MainPUMK";
import Axios from "axios";
import React, { useState, useEffect } from "react";
import Select from "react-dropdown-select";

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
        lembaga_penyaluran_details_pumk_id: string | number;
        lembaga_penyaluran_details_pumk: any;
        lembaga_penyaluran: any;
    };
}

const jumlahMitraBinaan = [
    { value: "< 100", label: "< 100" },
    { value: "100 > 200", label: "100 > 200" },
    { value: "200 >=", label: "200 >=" },
];

const Edit = ({ details }: EditForm) => {
    const [formState, setFormState] = useState({
        nama_file_assessment: details.nama_file_assessment || "",
        tanggal_assessment: details.tanggal_assessment || "",
        tahun_penyaluran: details.tahun_penyaluran || "",
        nama_lembaga: details.nama_lembaga || "",
        alamat_lembaga_penyalur: details.alamat_lembaga || "",
        sektor_bantuan: details.sektor_bantuan || "PUMK",
        jumlah_anggaran_pumk: details.jumlah_anggaran || "",
        jumlah_mitra_binaan: details.jumlah_mitra_binaan || "",
        upload_file: details.upload_file || null,
        lembaga_penyaluran_details_id:
            details.lembaga_penyaluran_details_pumk_id || "",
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

    // Populate lembaga options when year changes or details prop updates
    useEffect(() => {
        fetchLembagaOptions(formState.tahun_penyaluran);
    }, [formState.tahun_penyaluran]);

    const handleChange = (key: string) => (value: string | number | any) => {
        if (key === "nama_lembaga" && value.length > 0) {
            const selected = value[0];
            setSelectedNamaLembaga(value);
            setFormState((prevState) => ({
                ...prevState,
                nama_lembaga: selected.label,
                alamat_lembaga_penyalur: selected.address || "",
                jumlah_anggaran_pumk: selected.anggaran || "",
                lembaga_penyaluran_details_id: selected.value || "",
            }));
            setErrors((prevState) => ({
                ...prevState,
                nama_lembaga: null,
                alamat_lembaga_penyalur: null,
                jumlah_anggaran_pumk: null,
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
            upload_file: selectedFiles,
        }));
    };

    const setFieldError = (field: string, message: string) => {
        setErrors((prevErrors) => ({
            ...prevErrors,
            [field]: message,
        }));
    };

    const fetchLembagaOptions = async (tahun: string | number) => {
        if (!tahun) return;

        setLoading(true);
        setSelectedNamaLembaga([]);

        try {
            const response = await Axios.get(
                `${EndPointRoutePumk.LembagaPenyalurDetails}?tahun=${tahun}&mode=edit`,
            );
            setLembagaOptions(response.data || []);

            // If tahun_penyaluran is the same as before, auto-select the lembaga
            if (details.tahun_penyaluran === tahun) {
                setSelectedNamaLembaga([
                    {
                        value: details.lembaga_penyaluran_details_pumk_id,
                        label: details.nama_lembaga,
                        address: details.alamat_lembaga,
                        anggaran: details.jumlah_anggaran,
                    },
                ]);
            } else {
                setFormState((prevState) => ({
                    ...prevState,
                    alamat_lembaga_penyalur: "",
                    jumlah_anggaran_pumk: "",
                    nama_lembaga: "",
                    lembaga_penyaluran_details_id: "",
                }));
            }
        } catch (error) {
            setLembagaOptions([]);
        } finally {
            setLoading(false);
        }
    };

    return (
        <MainPUMK title="Edit Assessment" secondTitle="Edit Assessment">
            <CardForm formTitle="Edit Assessment">
                {/* File Assessment */}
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
                            maxLength={40}
                        />
                    </div>
                </div>

                {/* Assessment Date and Year */}
                <div className="row justify-content-center">
                    <div className="col-4">
                        <InputForm
                            type="date"
                            label="Tanggal Assessment"
                            name="tanggal_assessment"
                            onChange={handleChange("tanggal_assessment")}
                            value={formState.tanggal_assessment}
                            required={true}
                            errorMessage={errors.tanggal_assessment}
                        />
                    </div>
                    <div className="col-4">
                        {details.status === "draft" ? (
                            <SelectForm
                                label="Tahun Penyaluran PUMK"
                                items={YearList}
                                onChange={handleChange("tahun_penyaluran")}
                                value={formState.tahun_penyaluran}
                                required={true}
                                errorMessage={errors.tahun_penyaluran}
                            />
                        ) : (
                            <InputForm
                                type="text"
                                name={"tahun_penyaluran"}
                                label="Tahun Penyaluran PUMK"
                                value={formState.tahun_penyaluran}
                                readOnly={true}
                                errorMessage={errors.tahun_penyaluran}
                            />
                        )}
                    </div>
                </div>

                {/* Lembaga Details */}
                <div className="row justify-content-center">
                    <div className="col-8">
                        {details.status === "selesai" ? (
                            <InputForm
                                type="text"
                                name={"nama_lembaga"}
                                label="Nama Lembaga Penyalur"
                                value={formState.nama_lembaga}
                                readOnly={true}
                                required={true}
                                errorMessage={errors.nama_lembaga}
                            />
                        ) : (
                            <div className="form-group">
                                <label>
                                    <strong>Nama Lembaga</strong>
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
                                    loading={loading}
                                    required={true}
                                />
                                {errors.nama_lembaga && (
                                    <div
                                        style={{
                                            width: "100%",
                                            color: "#dc3545",
                                            marginTop: ".25rem",
                                            fontSize: "80%",
                                        }}
                                    >
                                        "Nama Lembaga" is required.
                                    </div>
                                )}
                            </div>
                        )}
                    </div>
                </div>

                {/* Other Fields */}
                <div className="row justify-content-center">
                    <div className="col-8">
                        <InputForm
                            type="text"
                            name={"alamat_lembaga"}
                            label="Alamat lembaga penyalur"
                            placeholder={"Masukan alamat lembaga penyaluran..."}
                            value={formState.alamat_lembaga_penyalur}
                            readOnly={true}
                            required={true}
                            errorMessage={errors.alamat_lembaga_penyalur}
                            maxLength={40}
                        />
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-4">
                        <InputForm
                            type="text"
                            name={"sektor_bantuan"}
                            label="Sektor bantuan"
                            value={formState.sektor_bantuan}
                            readOnly={true}
                            required={true}
                            errorMessage={errors.sektor_bantuan}
                        />
                    </div>
                    <div className="col-4">
                        <InputDecimalNumber
                            name={"jumlah_anggaran"}
                            label="Jumlah Anggaran PUMK"
                            placeholder={"Masukan Jumlah Anggaran PUMK"}
                            value={formState.jumlah_anggaran_pumk}
                            readOnly={true}
                            required={true}
                            errorMessage={errors.jumlah_anggaran_pumk}
                        />
                    </div>
                </div>

                {/* Mitra and File Input */}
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
                            placeholder={"Please upload PDF File"}
                            onChange={handleFileChange}
                            acceptTypes="pdf"
                            required={true}
                            errorMessage={errors.upload_file}
                            value={details.upload_file}
                        />
                    </div>
                </div>

                {/* Action Buttons */}
                <div className="row justify-content-center mt-4">
                    <div className="col-8">
                        <div className="form-group">
                            <CancelButton redirect={RoutePUMK.Asessment} />
                            {details.status === "draft" && (
                                <DraftButton
                                    data={{
                                        form: formState,
                                        status: "draft",
                                        id: details.id,
                                    }}
                                    url={EndPointRoutePumk.AssessmentEdit}
                                    addClass="ml-2"
                                />
                            )}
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
