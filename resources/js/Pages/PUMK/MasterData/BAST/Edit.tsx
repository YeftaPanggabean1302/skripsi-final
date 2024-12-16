import { CancelButton } from "@/Components/PUMK/Components/ButtonsAno/CancelButton";
// import { CancelButton } from "@/Components/PUMK/Components/Buttons/CancelButton";
import { DraftButton } from "@/Components/PUMK/Components/Buttons/DraftButtons";
import { SubmitButton } from "@/Components/PUMK/Components/Buttons/SubmitButton";
import { CardForm } from "@/Components/PUMK/Components/Cards/CardForm";
import FileInputForms from "@/Components/PUMK/Components/FormsAno/FileInputForms";
// import FileInputForms from "@/Components/PUMK/Components/Forms/FileInputForms";
import InputDecimalNumber from "@/Components/PUMK/Components/Forms/InputDecimalNumber";
import InputForm from "@/Components/PUMK/Components/Forms/InputForms";
import SelectForm from "@/Components/PUMK/Components/Forms/SelectForms";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import Axios from "axios";
import React, { useState, useEffect } from "react";

interface EditForm {
    details: {
        id: number;
        assessment_pumk_id: number;
        nama_file_assessment: string;
        nama_file_bast: string;
        tanggal_bast: string;
        tahun_penyaluran: string;
        pihak_pertama: string;

        pihak_kedua: string;
        jumlah_anggaran_pumk: number;
        status: string;
        waktu_pelaksanaan: string;
        upload_file: File[] | null;
    };
}

interface FormState {
    nama_file_assessment: string;
    nama_file_bast: string;
    tanggal_bast: string;
    tahun_penyaluran: string;
    pihak_pertama: string;
    pihak_kedua: string;
    // sektor_bantuan: string;
    jumlah_anggaran_pumk: number;
    waktu_pelaksanaan: string;
    upload_file: File[] | null;
}

interface AssessmentOption {
    value: string;
    label: string;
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
    const [assessment, setAssessment] = useState<AssessmentOption[]>([]);
    const [loading, setLoading] = useState(false);
    const [formState, setFormState] = useState<FormState>({
        nama_file_assessment: "",
        nama_file_bast: "",
        tanggal_bast: "",
        tahun_penyaluran: "",
        pihak_pertama: "",
        pihak_kedua: "",
        jumlah_anggaran_pumk: 0,
        waktu_pelaksanaan: "",
        upload_file: null,
    });

    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        nama_file_assessment: null,
        nama_file_bast: null,
        tanggal_bast: null,
        tahun_penyaluran: null,
        pihak_pertama: null,
        pihak_kedua: null,
        jumlah_anggaran_pumk: null,
        waktu_pelaksanaan: null,
        upload_file: null,
    });

    const setFieldError = (field: string, message: string) => {
        setErrors((prevErrors) => ({
            ...prevErrors,
            [field]: message,
        }));
    };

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
            console.log(response);
            console.log(details);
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

    // Populate form with details when component mounts
    useEffect(() => {
        setFormState((prevState) => ({
            ...prevState,
            nama_file_assessment: details.nama_file_assessment || "",
            nama_file_bast: details.nama_file_bast || "",
            tanggal_bast: details.tanggal_bast || "",
            tahun_penyaluran: details.tahun_penyaluran || "",
            pihak_pertama: details.pihak_pertama || "",
            pihak_kedua: details.pihak_kedua || "",
            // sektor_bantuan: details.sektor_bantuan || "PUMK",
            jumlah_anggaran_pumk: details.jumlah_anggaran_pumk || 0,
            waktu_pelaksanaan: details.waktu_pelaksanaan || "",
            upload_file: details.upload_file || null,
        }));
    }, [details]);

    // const handleChange = (key: keyof FormState) => (value: string | number) => {
    //     setFormState((prevState) => ({
    //         ...prevState,
    //         [key]: value,
    //     }));
    // };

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

                    setFormState((prevState) => ({
                        ...prevState,
                        tahun_penyaluran: response.data.tahun_penyaluran, // Update the upload_files in the state
                        jumlah_anggaran_pumk: response.data.jumlah_anggaran, // Update the upload_files in the state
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

    return (
        <MainPUMK title="Edit BAST" secondTitle="Edit Baru BAST">
            <CardForm formTitle="Edit BAST">
                <div className="row justify-content-center">
                    <div className="col-8">
                        <SelectForm
                            label="File Assessment"
                            items={assessment}
                            onChange={handleChange("nama_file_assessment")}
                            value={formState.nama_file_assessment}
                            required={true}
                            errorMessage={errors.nama_file_assessment}
                        />
                    </div>
                    <div className="col-8">
                        <InputForm
                            type="text"
                            label="Nama File BAST"
                            name="nama_file_bast"
                            onChange={handleChange("nama_file_bast")}
                            value={formState.nama_file_bast}
                            required={true}
                            errorMessage={errors.nama_file_bast}
                            maxLength={150}
                        />
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-4">
                        <InputForm
                            type="text"
                            label="Tahun Penyaluran"
                            name="nama_lembaga"
                            value={formState.tahun_penyaluran}
                            required={true}
                            readOnly={true}
                        />
                    </div>
                    <div className="col-4">
                        <InputForm
                            type="date"
                            label="Tanggal BAST"
                            name="tanggal_bast"
                            onChange={handleChange("tanggal_bast")}
                            value={formState.tanggal_bast}
                            required={true}
                            errorMessage={errors.tanggal_bast}
                        />
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-4">
                        <InputForm
                            type="text"
                            label="Pihak Pertama"
                            placeholder="Masukan pihak pertama"
                            name="pihak_pertama"
                            onChange={handleChange("pihak_pertama")}
                            value={formState.pihak_pertama}
                            required={true}
                            errorMessage={errors.pihak_pertama}
                        />
                    </div>
                    <div className="col-4">
                        <InputForm
                            type="text"
                            label="Pihak Kedua"
                            placeholder="Masukan pihak kedua"
                            name="pihak_kedua"
                            onChange={handleChange("pihak_kedua")}
                            value={formState.pihak_kedua}
                            required={true}
                            errorMessage={errors.pihak_kedua}
                        />
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-4">
                        <InputDecimalNumber
                            label="Jumlah Anggaran PUMK"
                            placeholder="Masukan jumlah anggaran"
                            name="jumlah_anggaran_pumk"
                            onChange={handleChange("jumlah_anggaran_pumk")}
                            value={formState.jumlah_anggaran_pumk}
                            required={true}
                            readOnly={true}
                        />
                    </div>
                    <div className="col-4">
                        <FileInputForms
                            label="Upload File BAST"
                            placeholder={"Please upload a .pdf file"}
                            onChange={handleFileChange}
                            required={true}
                            value={formState.upload_file}
                            acceptTypes="pdf"
                            errorMessage={errors.upload_file}
                        />
                    </div>
                </div>
                <div className="row justify-content-center">
                    {/* <div className="col-4">
                        <SelectForm
                            label="Jumlah Mitra Binaan"
                            items={jumlahMitraBinaan}
                            onChange={handleChange("jumlah_mitra_binaan")}
                            required={true}
                            value={formState.jumlah_mitra_binaan}
                        />
                    </div> */}
                    {/* <div className="col-8">
                        <FileInputForms
                            label="Upload File Assessment"
                            placeholder={"Please upload a PDF or image file"}
                            onChange={handleFileChange}
                            required={true}
                        />
                    </div> */}
                </div>
                <div className="row justify-content-center mt-4">
                    <div className="col-8">
                        <div className="form-group">
                            <CancelButton url={RoutePUMK.BAST} />
                            {details.status !== "selesai" ? (
                                <DraftButton
                                    data={{
                                        form: formState,
                                        status: "draft",
                                        id: details.id,
                                    }}
                                    url={EndPointRoutePumk.BASTEdit}
                                    addClass="ml-2"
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
                                url={EndPointRoutePumk.BASTEdit}
                                addClass="ml-2"
                                setFieldError={setFieldError}
                                requiredFields={[
                                    "nama_file_assessment",
                                    "nama_file_bast",
                                    // "tahun_penyaluran",
                                    "pihak_pertama",
                                    "pihak_kedua",
                                    // "jumlah_anggaran_pumk",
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
