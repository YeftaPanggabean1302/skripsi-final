import { CancelButton } from "@/Components/PUMK/Components/ButtonsAno/CancelButton";
// import { CancelButton } from "@/Components/PUMK/Components/Buttons/CancelButton";
import { DraftButton } from "@/Components/PUMK/Components/ButtonsAno/DraftButtons";
// import { DraftButton } from "@/Components/PUMK/Components/Buttons/DraftButtons";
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
import { usePage } from "@inertiajs/inertia-react";

interface DetailAssessment {
    id: string | number;
    nama_file_assessment: string;
}

interface FormEditDetails {
    // id: number;
    // assessment_id: string | number;
    // nama_file_pks: string;
    // tahun_penyaluran: string;
    // nomor_pks: string;
    // nama_pks: string;
    // tanggal_pks: string;
    // nama_pihak_kedua: string;
    id: number;
    assessment_pumk_id: number;
    nama_file_assessment: string;
    nama_file_verifikasi: string;
    tanggal_verifikasi: string;
    tahun_penyaluran: string;
    nama_lembaga: string;
    nomor_perjanjian: string;
    status: string;
    upload_file: File[] | null;
}

interface EditForm {
    details: {
        id: number;
        assessment_pumk_id: number;
        nama_file_assessment: string;
        nama_file_verifikasi: string;
        tanggal_verifikasi: string;
        tahun_penyaluran: string;
        nama_lembaga: string;
        nomor_perjanjian: string;
        status: string;
        upload_file: File[] | null;
    };
}

interface FormState {
    nama_file_assessment: string;
    nama_file_verifikasi: string;
    tanggal_verifikasi: string;
    tahun_penyaluran: string;
    nama_lembaga: string;
    nomor_perjanjian: string;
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
        nama_file_verifikasi: "",
        tanggal_verifikasi: "",
        tahun_penyaluran: "",
        nama_lembaga: "",
        nomor_perjanjian: "",
        upload_file: null,
    });

    const props = usePage().props;

    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        nama_file_assessment: null,
        nama_file_verifikasi: null,
        tanggal_verifikasi: null,
        tahun_penyaluran: null,
        nama_lembaga: null,
        nomor_perjanjian: null,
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
        url = `${EndPointRoutePumk.VerifikasiDetailAssessment}`,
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
            nama_file_assessment: details.nama_file_assessment || "",
            nama_file_verifikasi: details.nama_file_verifikasi || "",
            tanggal_verifikasi: details.tanggal_verifikasi || "",
            tahun_penyaluran: details.tahun_penyaluran || "",
            nama_lembaga: details.nama_lembaga || "",
            nomor_perjanjian: details.nomor_perjanjian || "",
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
                        nama_lembaga: response.data.nama_lembaga, // Update the upload_files in the state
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
    console.log(formState);
    return (
        <MainPUMK title="Edit Verifikasi" secondTitle="Edit Baru Verifikasi">
            <CardForm formTitle="Edit Verifikasi">
                <div className="row justify-content-center">
                    <div className="col-8">
                        <SelectForm
                            label="File Assessment"
                            items={items}
                            onChange={handleChange("nama_file_assessment")}
                            required={true}
                            value={formState.nama_file_assessment}
                            errorMessage={errors.nama_file_assessment}
                        />
                    </div>
                    <div className="col-8">
                        <InputForm
                            type="text"
                            label="Nama File"
                            placeholder="Masukan nama file fpkk"
                            name="nama_file_verifikasi"
                            onChange={handleChange("nama_file_verifikasi")}
                            value={formState.nama_file_verifikasi}
                            required={true}
                            errorMessage={errors.nama_file_verifikasi}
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
                            type="text"
                            label="Nama lembaga Penyalur"
                            name="nama_lembaga"
                            onChange={handleChange("nama_lembaga")}
                            value={formState.nama_lembaga}
                            required={true}
                            readOnly={true}
                        />
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-4">
                        <InputForm
                            type="text"
                            label="Nomor Perjanjian"
                            placeholder="Masukan nomor perjanjian"
                            name="nomor_perjanjian"
                            onChange={handleChange("nomor_perjanjian")}
                            value={formState.nomor_perjanjian}
                            required={true}
                            errorMessage={errors.nomor_perjanjian}
                        />
                    </div>
                    <div className="col-4">
                        <InputForm
                            type="date"
                            label="Tanggal Verifikasi"
                            placeholder="Masukan tanggal Verifikasi"
                            name="tanggal_verifikasi"
                            onChange={handleChange("tanggal_verifikasi")}
                            value={formState.tanggal_verifikasi}
                            required={true}
                            errorMessage={errors.tanggal_verifikasi}
                        />
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-8">
                        <FileInputForms
                            label="Upload File Verifikasi"
                            placeholder={"Upload pdf only"}
                            onChange={handleFileChange}
                            required={true}
                            acceptTypes="pdf"
                            // value='["Print Label - 24 Apr 2024 (2).pdf"]'
                            value={formState.upload_file}
                            errorMessage={errors.upload_file}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-4">
                    <div className="col-8">
                        <div className="form-group">
                            <CancelButton url={RoutePUMK.Verifikasi}/>
                            {details.status !== "selesai" ?
                                <DraftButton
                                    data={{
                                        form: formState,
                                        status: "draft",
                                        id: details.id,
                                    }}
                                    url={EndPointRoutePumk.VerifikasiEdit}
                                    addClass="ml-2"
                                    requiredFields={[
                                        "nama_file_assessment",
                                    ]}
                                /> :''
                             }
                            <SubmitButton
                                data={{
                                    form: formState,
                                    status: "selesai",
                                    id: details.id,
                                }}
                                url={EndPointRoutePumk.VerifikasiEdit}
                                addClass="ml-2"
                                setFieldError={setFieldError}
                                requiredFields={[
                                    // "tahun_penyaluran",
                                    // "nama_lembaga",
                                    "nomor_perjanjian",
                                    "tanggal_verifikasi",
                                    "nama_file_assessment",
                                    "nama_file_verifikasi",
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
