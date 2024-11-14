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
    id: number;
    assessment_id: string | number;
    nama_file_fpkk: string;
    tahun_penyaluran: string;
    nomor_fpkk: string;
    nama_fpkk: string;
    tanggal_fpkk: string;
    nama_pihak_kedua: string;
    estimasi_biaya:string
}

interface EditForm {
    details: {
        id: number;
        assessment_pumk_id:number;
        nama_file_assessment: string;
        nama_file_fpkk: string;
        tanggal_fpkk: string;
        tahun_penyaluran: string;
        nomor_fpkk: string;
        alamat_lembaga: string;
        nama_kegiatan: string;
        estimasi_biaya: number;
        status: string;
        waktu_pelaksanaan: string;
        upload_file: File[] | null;
    };
}

interface FormState {
    nama_file_assessment: string;
    nama_file_fpkk:string;
    tanggal_fpkk: string;
    tahun_penyaluran: string;
    nomor_fpkk: string;
    nama_kegiatan: string;
    // sektor_bantuan: string;
    estimasi_biaya: number;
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
        nama_file_fpkk:"",
        tanggal_fpkk: "",
        tahun_penyaluran: "",
        nomor_fpkk: "",
        nama_kegiatan: "",
        estimasi_biaya: 0,
        waktu_pelaksanaan: "",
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

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async (url = `${EndPointRoutePumk.FPKKDetailAssessment}`) => {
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
            const assessmentData = response.data.data.map(item => ({
                value: item.id,
                label: item.nama_file_assessment,
            }));
            setAssessment(assessmentData);
            const defaultSelection = assessmentData.find(
                (item) => item.value == details.assessment_pumk_id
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
            nama_file_assessment: details.nama_file_assessment || "",
            nama_file_fpkk: details.nama_file_fpkk || "",
            tanggal_fpkk: details.tanggal_fpkk || "",
            tahun_penyaluran: details.tahun_penyaluran || "",
            nomor_fpkk: details.nomor_fpkk || "",
            nama_kegiatan: details.nama_kegiatan || "",
            // sektor_bantuan: details.sektor_bantuan || "PUMK",
            estimasi_biaya: details.estimasi_biaya || 0,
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

    const handleChange = (key: keyof FormState) => async (value: string | number) => {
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
        <MainPUMK title="Edit FPKK" secondTitle="Edit Baru FPKK">
            <CardForm formTitle="Edit FPKK">
                <div className="row justify-content-center">
                    <div className="col-8">
                        <SelectForm
                            label="File Assessment"
                            items={items}
                            onChange={handleChange("nama_file_assessment")}
                            value={formState.nama_file_assessment}
                            required={true}
                            // disabled
                            errorMessage={errors.nama_file_assessment}
                        />
                    </div>
                    <div className="col-8">
                        <InputForm
                            type="text"
                            label="Nama File"
                            placeholder="Masukan nama file fpkk"
                            name="nama_file_fpkk"
                            onChange={handleChange("nama_file_fpkk")}
                            value={formState.nama_file_fpkk}
                            required={true}
                            errorMessage={errors.nama_file_fpkk}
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
                            errorMessage={errors.tahun_penyaluran}
                        />
                    </div>
                    <div className="col-4">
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
                <div className="row justify-content-center">
                    <div className="col-4">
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
                    <div className="col-4">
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
                <div className="row justify-content-center">
                    <div className="col-4">
                        <InputDecimalNumber
                            label="Estimasi Biaya"
                            placeholder="Masukan jumalh estimasi biaya"
                            name="estimasi_biaya"
                            onChange={handleChange("estimasi_biaya")}
                            value={formState.estimasi_biaya}
                            required={true}
                            errorMessage={errors.estimasi_biaya}
                        />
                    </div>
                    <div className="col-4">
                        <InputForm
                            type="date"
                            label="Waktu Pelaksanaan"
                            placeholder="Sektor Bantuan"
                            name="waktu_pelaksanaan"
                            onChange={handleChange("waktu_pelaksanaan")}
                            value={formState.waktu_pelaksanaan}
                            // readOnly={true}
                            required={true}
                            errorMessage={errors.waktu_pelaksanaan}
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
                    <div className="col-8">
                        <FileInputForms
                            label="Upload File Assessment"
                            placeholder={"Upload pdf only"}
                            onChange={handleFileChange}
                            required={true}
                            value={formState.upload_file}
                            acceptTypes="pdf"
                            errorMessage={errors.upload_file}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-4">
                    <div className="col-8">
                        <div className="form-group">
                            <CancelButton url={RoutePUMK.FPKK}/>
                            {details.status !== "selesai" ?
                                <DraftButton
                                    data={{
                                        form: formState,
                                        status: "draft",
                                        id: details.id,
                                    }}
                                    url={EndPointRoutePumk.FPKKEdit}
                                    addClass="ml-2"
                                    requiredFields={[
                                        "nama_file_assessment",
                                        ]}
                                />:""
                            }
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
                                    "nama_file_fpkk",
                                    "tahun_penyaluran",
                                    "waktu_pelaksanaan",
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
