import { CancelButton } from "@/Components/PUMK/Components/Buttons/CancelButton";
import { DraftButton } from "@/Components/PUMK/Components/Buttons/DraftButtons";
import { SubmitButton } from "@/Components/PUMK/Components/Buttons/SubmitButton";
import { CardForm } from "@/Components/PUMK/Components/Cards/CardForm";
import FileInputForms from "@/Components/PUMK/Components/Forms/FileInputForms";
import InputDecimalNumber from "@/Components/PUMK/Components/Forms/InputDecimalNumber";
import InputForm from "@/Components/PUMK/Components/Forms/InputForms";
import SelectForm from "@/Components/PUMK/Components/Forms/SelectForms";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import Axios from "axios";
import React, { useEffect, useState } from "react";
import { getLembagaPenyalurDetailsByAssessment } from "../../Traits/LembagaPenyalur";
import Select from "react-dropdown-select";
import { YearList } from "@/Enums/YearList";

interface DetailAsessment {
    detailAsessment?: {
        id: number;
        nama_file_assessment: string;
    }[];
}

interface FormState {
    file_assessment: string;
    nama_file_fpkk: string;
    tahun_penyaluran: string | number;
    nomor_fpkk: string;
    tanggal_fpkk: string;
    nama_kegiatan: string;
    estimasi_biaya: number;
    waktu_pelaksanaan: string;
    nama_lembaga_penyalur: string;
    nama_file_assessment: string;
    upload_file: File[] | null;
}

interface AssessmentOption {
    value: string;
    label: string;
}

const Create = ({ detailAsessment }: DetailAsessment) => {
    const [assessment, setAssessment] = useState<AssessmentOption[]>([]);
    const [loading, setLoading] = useState(false);
    const [formState, setFormState] = useState<FormState>({
        file_assessment: "",
        nama_file_fpkk: "",
        tahun_penyaluran: "",
        nomor_fpkk: "",
        tanggal_fpkk: "",
        nama_kegiatan: "",
        estimasi_biaya: null,
        waktu_pelaksanaan: "",
        nama_lembaga_penyalur: "",
        upload_file: null,
        nama_file_assessment: "",
    });

    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        file_assessment: null,
        nama_file_fpkk: null,
        nomor_fpkk: null,
        tanggal_fpkk: null,
        nama_kegiatan: null,
        estimasi_biaya: null,
        waktu_pelaksanaan: null,
        nama_lembaga_penyalur: null,
        upload_file: null,
        nama_file_assessment: null,
    });

    const [selectedAssessment, setSelectedAssessment] = useState<any[]>([]);

    const [assessmentOptions, setAssessmentOptions] = useState<any[]>([]);

    const [loadingAssessment, setLoadingAssessment] = useState<boolean>(false);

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
                tahun_penyaluran: value,
                nama_assessment: null,
                nama_file_assessment: null,
            }));
        } else if (key == "file_assessment" && value.length > 0) {
            try {
                setSelectedAssessment(value);
                setFormState((prevState) => ({
                    ...prevState,
                    file_assessment: value[0].id,
                    nama_lembaga_penyalur: value[0].nama_lembaga_penyalur, // Update the upload_files in the state
                    estimasi_biaya: value[0].jumlah_anggaran_pumk,
                    nama_file_assessment: value[0].id,
                }));
                setErrors((prevState) => ({
                    ...prevState,
                    nama_file_assessment: null,
                    nama_assessment: null,
                }));
            } catch (error) {
                console.error("Error fetching data", error);
            } finally {
                // setLoading(false);
            }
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
                `${EndPointRoutePumk.AssessmentListYearFpkk}/${tahun}`,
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

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async (
        url = `${EndPointRoutePumk.FPKKGetAssessment}`,
    ) => {
        setLoading(true);
        try {
            const response = await Axios.get(url, {
                params: {
                    // search: searchTerm,
                    // year: yearFilter,
                    // per_page:perpage
                },
            });
            const assessmentData = response.data.map((item) => ({
                value: item.id,
                label: item.nama_file_assessment,
            }));
            setAssessment(assessmentData);
        } catch (error) {
            console.error("Error fetching data", error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <MainPUMK
            header="FPKK"
            title="Daftar FPKK"
            secondTitle="Tambah Baru FPKK"
            titleLinks={[RoutePUMK.FPKK]}
        >
            <CardForm formTitle="Tambah FPKK">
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
                                    handleChange("file_assessment")(selected);
                                }}
                                valueField="id"
                                labelField="nama_file_assessment"
                                searchBy="nama_file_assessment"
                                options={assessmentOptions}
                                required={true}
                                loading={loadingAssessment}
                                clearOnBlur={true}
                                className={`px-2 fs-9 ${
                                    errors.nama_file_assessment
                                        ? "form-control is-invalid"
                                        : ""
                                }`}
                                style={{ borderRadius: "8px" }}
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
                            label="Nama File FPKK"
                            placeholder="Nama File FPKK"
                            name="nama_file_fpkk"
                            onChange={handleChange("nama_file_fpkk")}
                            value={formState.nama_file_fpkk}
                            required={true}
                            errorMessage={errors.nama_file_fpkk}
                            maxLength={150}
                        />
                    </div>
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nomor FPKK"
                            placeholder="Masukkan nomor FPKK"
                            name="nomor_fpkk"
                            onChange={handleChange("nomor_fpkk")}
                            value={formState.nomor_fpkk}
                            required={true}
                            errorMessage={errors.nomor_fpkk}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nama Kegiatan"
                            placeholder="Masukkan nama kegiatan"
                            name="nama_kegiatan"
                            onChange={handleChange("nama_kegiatan")}
                            value={formState.nama_kegiatan}
                            required={true}
                            errorMessage={errors.nama_kegiatan}
                            maxLength={150}
                        />
                    </div>
                    <div className="col-6">
                        <InputForm
                            type="date"
                            label="Tanggal FPKK"
                            placeholder="Masukkan tanggal FPKK"
                            name="tanggal_fpkk"
                            onChange={handleChange("tanggal_fpkk")}
                            value={formState.tanggal_fpkk}
                            required={true}
                            errorMessage={errors.tanggal_fpkk}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-12">
                        <InputForm
                            type="text"
                            label="Nama Lembaga Penyalur"
                            name="nama_lembaga_penyalur"
                            onChange={handleChange("nama_lembaga_penyalur")}
                            placeholder="Nama Lembaga Penyalur"
                            value={formState.nama_lembaga_penyalur}
                            required={true}
                            readOnly
                            errorMessage={errors.nama_lembaga_penyalur}
                            maxLength={150}
                        />
                    </div>
                </div>

                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        <InputDecimalNumber
                            label="Nilai Penyaluran"
                            placeholder="Masukkan Nilai Penyaluran"
                            name="estimasi_biaya"
                            onChange={handleChange("estimasi_biaya")}
                            value={formState.estimasi_biaya}
                            required={true}
                            readOnly
                            errorMessage={errors.estimasi_biaya}
                        />
                    </div>
                    <div className="col-6">
                        <FileInputForms
                            label="Upload File FPKK"
                            placeholder={"Please upload a .pdf file"}
                            onChange={handleFileChange}
                            required={true}
                            acceptTypes="pdf"
                            errorMessage={errors.upload_file}
                            multiple={false}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-4">
                    <div className="col-12">
                        <div className="form-group">
                            <CancelButton />
                            <DraftButton
                                data={{ form: formState, status: "draft" }}
                                url={EndPointRoutePumk.FPKKCreate}
                                addClass="ml-2"
                                requiredFields={[
                                    "nama_file_fpkk",
                                    "tahun_penyaluran",
                                    "nama_file_assessment",
                                ]}
                            />
                            <SubmitButton
                                data={{ form: formState, status: "selesai" }}
                                url={EndPointRoutePumk.FPKKCreate}
                                addClass="ml-2"
                                setFieldError={setFieldError}
                                requiredFields={[
                                    "nama_file_assessment",
                                    "nama_lembaga_penyalur",
                                    "nama_file_fpkk",
                                    "tahun_penyaluran",
                                    "nama_kegiatan",
                                    "estimasi_biaya",
                                    "nomor_fpkk",
                                    "tanggal_fpkk",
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
