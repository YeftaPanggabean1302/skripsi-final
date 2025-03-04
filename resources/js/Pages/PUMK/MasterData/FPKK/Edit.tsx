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
import React, { useState, useEffect } from "react";
import { usePage } from "@inertiajs/inertia-react";
import { getLembagaPenyalurDetailsByAssessment } from "../../Traits/LembagaPenyalur";

interface DetailAssessment {
    id: string | number;
    nama_file_assessment: string;
}

interface FormEditDetails {
    id: number;
    assessment_id: string | number;
    nama_file_fpkk: string;
    tahun_penyaluran: string;
    nomor_fpkk: string;
    nama_fpkk: string;
    tanggal_fpkk: string;
    nama_pihak_kedua: string;
    estimasi_biaya: string;
}

interface EditForm {
    details: {
        id: number;
        assessment_pumk_id: number;
        nama_file_assessment: string;
        nama_file_fpkk: string;
        tanggal_fpkk: string;
        tahun_penyaluran: string;
        nomor_fpkk: string;
        nama_lembaga_penyalur: string;
        alamat_lembaga: string;
        nama_kegiatan: string;
        estimasi_biaya: number;
        status: string;
        waktu_pelaksanaan: string;
        upload_file: File[] | null;
    };
}

interface FormState {
    id: string | number;
    nama_file_assessment: string;
    nama_file_fpkk: string;
    tanggal_fpkk: string;
    tahun_penyaluran: string;
    nomor_fpkk: string;
    nama_kegiatan: string;
    estimasi_biaya: number;
    nama_lembaga_penyalur: string;
    waktu_pelaksanaan: string;
    upload_file: File[] | null;
}

interface AssessmentOption {
    value: string;
    label: string;
}

const Edit = ({ details }: EditForm) => {
    const [assessment, setAssessment] = useState<AssessmentOption[]>([]);
    const [loading, setLoading] = useState(false);
    const [formState, setFormState] = useState<FormState>({
        id: "",
        nama_file_assessment: "",
        nama_file_fpkk: "",
        tanggal_fpkk: "",
        tahun_penyaluran: "",
        nomor_fpkk: "",
        nama_kegiatan: "",
        estimasi_biaya: null,
        nama_lembaga_penyalur: null,
        waktu_pelaksanaan: "",
        upload_file: null,
    });

    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        nama_file_assessment: null,
        tanggal_assessment: null,
        tahun_penyaluran: null,
        nama_lembaga: null,
        alamat_lembaga_penyalur: null,
        nama_lembaga_penyalur: null,
        jumlah_anggaran_pumk: null,
        jumlah_mitra_binaan: null,
        upload_file: null,
    });

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async (
        url = `${EndPointRoutePumk.FPKKDetailAssessment}`,
    ) => {
        setLoading(true);
        try {
            const response = await Axios.get(url, {
                params: {
                    // id_assessment: details.id,
                    // search: searchTerm,
                    // year: yearFilter,
                    // per_page:perpage
                },
            });

            const assessmentData = response.data.data.map((item) => ({
                value: item.id,
                label: item.nama_file_assessment,
            }));
            setAssessment(assessmentData);
            const defaultSelection = assessmentData.find(
                (item) => item.value == details.assessment_pumk_id,
            );
            if (defaultSelection) {
                setFormState((prevState) => ({
                    ...prevState,
                    nama_file_assessment: defaultSelection.value,
                }));
            }
        } catch (error) {
            console.error("Error fetching data", error);
        } finally {
            setLoading(false);
        }
    };

    const props = usePage().props;
    const detailAsessment = props.detailAsessment as DetailAssessment[];
    const formDetails = props.details as FormEditDetails;
    const items = detailAsessment.map((item: any) => ({
        value: item.id,
        label: item.nama_file_assessment,
    }));

    // Populate form with details when component mounts
    useEffect(() => {
        setFormState((prevState) => ({
            ...prevState,
            id: details.id || "",
            nama_file_assessment: details.nama_file_assessment || "",
            nama_file_fpkk: details.nama_file_fpkk || "",
            tanggal_fpkk: details.tanggal_fpkk || "",
            tahun_penyaluran: details.tahun_penyaluran || "",
            nomor_fpkk: details.nomor_fpkk || "",
            nama_kegiatan: details.nama_kegiatan || "",
            estimasi_biaya: details.estimasi_biaya || 0,
            waktu_pelaksanaan: details.waktu_pelaksanaan || "",
            upload_file: details.upload_file || null,
            nama_lembaga_penyalur: details.nama_lembaga_penyalur || "",
        }));
    }, [details]);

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
                        nama_lembaga_penyalur:
                            lembagaResponse.nama_lembaga_penyalur, // Update the upload_files in the state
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
        <MainPUMK
            header="FPKK"
            title="Daftar FPKK"
            secondTitle={["Lihat Detil FPKK", "Edit FPKK"]}
            titleLinks={[
                `${RoutePUMK.FPKK}`,
                `${RoutePUMK.DetailFPKK}/${formState.id}`,
            ]}
        >
            <CardForm formTitle="Edit FPKK">
                <div className="row justify-content-center">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Tahun Penyaluran"
                            placeholder="Tahun Penyaluran"
                            name="tahun_penyaluran"
                            onChange={handleChange("tahun_penyaluran")}
                            value={formState.tahun_penyaluran}
                            readOnly={true}
                            errorMessage={errors.tahun_penyaluran}
                        />
                    </div>
                    <div className="col-6">
                        <SelectForm
                            label="Nama File Assessment"
                            items={items}
                            onChange={handleChange("nama_file_assessment")}
                            value={formState.nama_file_assessment}
                            required={true}
                            errorMessage={errors.nama_file_assessment}
                            addClassSelect={`px-2 fs-9 ${
                                errors.nama_file_assessment
                                    ? "form-control is-invalid"
                                    : ""
                            }`}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nama Lembaga Penyalur"
                            name="nama_lembaga_penyalur"
                            placeholder="Nama lembaga penyalur"
                            onChange={handleChange("nama_lembaga_penyalur")}
                            value={formState.nama_lembaga_penyalur}
                            required={true}
                            readOnly
                            errorMessage={errors.nama_lembaga_penyalur}
                            maxLength={150}
                        />
                    </div>
                    <div className="col-6">
                        <InputDecimalNumber
                            label="Nilai Penyaluran"
                            placeholder="Masukan jumalh nilai penyaluran"
                            name="estimasi_biaya"
                            onChange={handleChange("estimasi_biaya")}
                            value={formState.estimasi_biaya}
                            required={true}
                            readOnly={true}
                            errorMessage={errors.estimasi_biaya}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nama File FPKK"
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
                            placeholder="Masukan nama kegiatan"
                            name="nama_kegiatan"
                            onChange={handleChange("nama_kegiatan")}
                            value={formState.nama_kegiatan}
                            required={true}
                            errorMessage={errors.nama_kegiatan}
                        />
                    </div>
                    <div className="col-6">
                        <InputForm
                            type="date"
                            label="Tanggal FPKK"
                            placeholder="Masukan tanggal FPKK"
                            name="tanggal_fpkk"
                            onChange={handleChange("tanggal_fpkk")}
                            value={formState.tanggal_fpkk}
                            required={true}
                            errorMessage={errors.tanggal_fpkk}
                        />
                    </div>
                </div>

                <div className="row justify-content-start mt-3">
                    <div className="col-6">
                        <FileInputForms
                            label="Upload File FPKK"
                            placeholder={"Please upload a .pdf file"}
                            onChange={handleFileChange}
                            required={true}
                            value={formState.upload_file}
                            acceptTypes="pdf"
                            errorMessage={errors.upload_file}
                            multiple={false}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-4">
                    <div className="col-12">
                        <div className="form-group">
                            <CancelButton
                                redirect={`${RoutePUMK.DetailFPKK}/${formState.id}`}
                            />
                            {details.status !== "selesai" ? (
                                <DraftButton
                                    data={{
                                        form: formState,
                                        status: "draft",
                                        id: details.id,
                                    }}
                                    url={EndPointRoutePumk.FPKKEdit}
                                    addClass="ml-2"
                                    requiredFields={[
                                        "nama_file_fpkk",
                                        "tahun_penyaluran",
                                        "nama_file_assessment",
                                    ]}
                                />
                            ) : (
                                ""
                            )}
                            <SubmitButton
                                data={{
                                    form: formState,
                                    status: "selesai",
                                    id: details.id,
                                }}
                                url={EndPointRoutePumk.FPKKEdit}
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

export default Edit;
