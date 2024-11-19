import { CardForm } from "@/Components/PUMK/Components/Cards/CardForm";
import InputDecimalNumber from "@/Components/PUMK/Components/Forms/InputDecimalNumber";
import { EndPointRoutePumk } from "@/Enums/RoutePUMK";
import MainPUMK from "@/Layouts/MainPUMK";
import Axios from "axios";
import React, { useState, useEffect } from "react";
import "../../../../css/tab-pane.css";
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
    { value: "< 100", label: "< 100" },
    { value: "100 > 200", label: "100 > 200" },
    { value: "200 >=", label: "200 >=" },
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
            title="Kalkulator Ekonomi"
            secondTitle="Tambah Baru Kalkulator Ekonomi"
        >
            <CardForm formTitle="Tambah Baru Kalkulator Ekonomi">
                <div className="row">
                    <div className="col-4">
                        <div className="form-group">
                            <label>
                                <strong>Nama Lembaga Penyalur</strong>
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
                    </div>
                </div>
                <div className="row">
                    <div className="col-12">
                        <div className="tabbable-panel">
                            <div className="tabbable-line">
                                <ul className="nav nav-tabs ">
                                    <li className="active">
                                        <a
                                            href="#tab_default_1"
                                            data-toggle="tab"
                                        >
                                            Tabel Kalkulator Ekonomi
                                        </a>
                                    </li>
                                    <li>
                                        <a
                                            href="#tab_default_2"
                                            data-toggle="tab"
                                        >
                                            Tabel Output
                                        </a>
                                    </li>
                                </ul>
                                <div className="tab-content">
                                    <div
                                        className="tab-pane active"
                                        id="tab_default_1"
                                    >
                                        <p>I'm in Tab 1.</p>
                                        <p>
                                            Duis autem eum iriure dolor in
                                            hendrerit in vulputate velit esse
                                            molestie consequat. Ut wisi enim ad
                                            minim veniam, quis nostrud exerci
                                            tation ullamcorper suscipit lobortis
                                            nisl ut aliquip ex ea commodo
                                            consequat. Duis autem vel eum iriure
                                            dolor in hendrerit in vulputate
                                            velit esse molestie consequat. Duis
                                            autem vel eum iriure dolor in
                                            hendrerit in vulputate velit esse
                                            molestie consequat.
                                        </p>
                                        <p>
                                            <a
                                                className="btn btn-success"
                                                href="http://j.mp/metronictheme"
                                                target="_blank"
                                            >
                                                Learn more...
                                            </a>
                                        </p>
                                    </div>
                                    <div
                                        className="tab-pane"
                                        id="tab_default_2"
                                    >
                                        <p>Howdy, I'm in Tab 2.</p>
                                        <p>
                                            Ut wisi enim ad minim veniam, quis
                                            nostrud exerci tation ullamcorper
                                            suscipit lobortis nisl ut aliquip ex
                                            ea commodo consequat. Duis autem vel
                                            eum iriure dolor in hendrerit in
                                            vulputate velit esse molestie
                                            consequat. Ut wisi enim ad minim
                                            veniam, quis nostrud exerci tation.
                                        </p>
                                        <p>
                                            <a
                                                className="btn btn-warning"
                                                href="http://j.mp/metronictheme"
                                                target="_blank"
                                            >
                                                Click for more features...
                                            </a>
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </CardForm>
        </MainPUMK>
    );
};

export default Create;
