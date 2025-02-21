import { CardForm } from "@/Components/PUMK/Components/Cards/CardForm";
import MainPUMK from "@/Layouts/MainPUMK";
import React, { useState, useCallback, useEffect } from "react";
import Select from "react-dropdown-select";
import FormKalkulator from "@/Components/PUMK/Components/Forms/Kalkulator/FormKalkulator";
import InputForm from "@/Components/PUMK/Components/Forms/InputForms";
import { CancelButton } from "@/Components/PUMK/Components/Buttons/CancelButton";
import { DraftButton } from "@/Components/PUMK/Components/Buttons/KalkulatorEkonomi/DraftButton";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import { SubmitButton } from "@/Components/PUMK/Components/Buttons/KalkulatorEkonomi/SubmitButton";
import Axios from "axios";
import { extractDateComponents } from "@/Utils/Date";
import SelectForm from "@/Components/PUMK/Components/Forms/SelectForms";
import { YearList } from "@/Enums/YearList";

interface FormKalkulator {
    tanggal: string;
    nama_lembaga: any[] | null; // Adjusted to allow null
    kalkulator: any;
    tahun_penyaluran: string | number;
}

const currentYear = new Date().getFullYear();

const Create = () => {
    const [selectedNamaLembaga, setSelectedNamaLembaga] = useState<any[]>([]);
    const [lembagaOptions, setLembagaOptions] = useState<any[]>([]);
    const [loadingNamaLembaga, setLoadingNamaLembaga] =
        useState<boolean>(false);
    const [formState, setFormState] = useState<FormKalkulator>({
        tanggal: "",
        nama_lembaga: null,
        kalkulator: {}, // Changed to an object instead of an array
        tahun_penyaluran: currentYear,
    });

    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        nama_lembaga: null,
        tanggal: null,
        tahun_penyaluran: null,
    });

    const [activeTab, setActiveTab] = useState("kalkulator_ekonomi");

    const handleChange = useCallback(
        (key: keyof FormKalkulator) => (value: any) => {
            if (key === "tahun_penyaluran") {
                fetchLembagaOptions(value);
                setFormState((prevState) => ({
                    ...prevState,
                    nama_lembaga: null,
                    tahun_penyaluran: value,
                    kalkulator: {
                        ...prevState.kalkulator,
                        rasio: value,
                    },
                }));
            } else if (key === "nama_lembaga" && value.length > 0) {
                setSelectedNamaLembaga(value);
                setFormState((prevState) => ({
                    ...prevState,
                    nama_lembaga: value,
                }));
                setErrors((prevState) => ({
                    ...prevState,
                    nama_lembaga: null,
                }));
            } else {
                setFormState((prevState) => ({
                    ...prevState,
                    [key]: value,
                }));
            }
        },
        [],
    );

    const fetchLembagaOptions = async (tahun: string | number) => {
        if (!tahun) return;

        setLoadingNamaLembaga(true);
        try {
            const response = await Axios.get(
                `${EndPointRoutePumk.KalkulatorLembagaPenyalur}?tahun=${tahun}`,
            );
            setLembagaOptions(response.data || []);
            setSelectedNamaLembaga([]);
        } catch (error) {
            console.error("Error fetching lembaga options:", error);
            setLembagaOptions([]);
        } finally {
            setLoadingNamaLembaga(false);
        }
    };

    const setFieldError = (field: string, message: string) => {
        setErrors((prevErrors) => ({
            ...prevErrors,
            [field]: message,
        }));
    };

    useEffect(() => {
        fetchLembagaOptions(currentYear);
        setFormState((prevState) => ({
            ...prevState,
            kalkulator: {
                ...prevState.kalkulator,
                rasio: currentYear,
            },
        }));
    }, []);

    return (
        <MainPUMK
            header="Kalkulator Ekonomi"
            title="Data Kalkulator Ekonomi"
            secondTitle="Tambah Baru Kalkulator Ekonomi"
            titleLinks={[RoutePUMK.Kalkulator]}
        >
            <CardForm formTitle="Tambah Baru Kalkulator Ekonomi">
                <div className="row">
                    <div className="col-6 pl-3">
                        <SelectForm
                            label="Tahun Penyaluran PUMK"
                            items={YearList}
                            onChange={handleChange("tahun_penyaluran")}
                            required={true}
                            value={formState.tahun_penyaluran}
                            errorMessage={errors.tahun_penyaluran}
                        />
                    </div>
                    <div className="col-6 pl-3">
                        <div className="form-group">
                            <label className="text-primary-pumk fs-8">
                                <span>Nama Lembaga Penyalur</span>
                                <span style={{ color: "red" }}> *</span>
                            </label>
                            <Select
                                multi={false}
                                placeholder="Pilih nama lembaga penyalur"
                                values={selectedNamaLembaga}
                                onChange={(selected) => {
                                    handleChange("nama_lembaga")(selected);
                                }}
                                options={lembagaOptions}
                                required={true}
                                loading={loadingNamaLembaga}
                                clearOnBlur={true}
                                style={{ borderRadius: "8px" }}
                                className={`fs-9 ${
                                    errors.nama_lembaga
                                        ? "form-control is-invalid"
                                        : ""
                                }`}
                            />
                            {errors.nama_lembaga && (
                                <div
                                    style={{
                                        width: "100%",
                                        color: "#dc3545",
                                        marginTop: ".25rem",
                                        fontSize: "80%",
                                    }}
                                    className="fs-10"
                                >
                                    "Nama Lembaga Penyalur" is required.
                                </div>
                            )}
                        </div>
                    </div>
                </div>
                <div className="row">
                    <div className="col-6">
                        <InputForm
                            name="tanggal"
                            type="date"
                            placeholder="Pilih tanggal"
                            required
                            label="Tanggal Laporan Keuangan"
                            onChange={handleChange("tanggal")}
                            value={formState.tanggal}
                            errorMessage={errors.tanggal}
                        />
                    </div>
                </div>
                <div className="row">
                    <div className="col-12">
                        <FormKalkulator
                            formState={formState}
                            setFormState={setFormState}
                            activeTab={activeTab}
                            setActiveTab={setActiveTab}
                        />
                    </div>
                </div>
                <div className="d-flex justify-content-start">
                    <CancelButton />
                    <DraftButton
                        data={{
                            form: formState,
                            year: formState.kalkulator.rasio,
                            status: "draft",
                        }}
                        url={EndPointRoutePumk.KalkulatorCreate}
                        addClass="ml-2"
                        setFieldError={setFieldError}
                        requiredFields={["nama_lembaga", "tanggal"]}
                    />

                    {activeTab == "tabel_output" ? (
                        <SubmitButton
                            data={{
                                form: formState,
                                year: formState.kalkulator.rasio,
                                status: "selesai",
                            }}
                            url={EndPointRoutePumk.KalkulatorCreate}
                            addClass="ml-2"
                            setFieldError={setFieldError}
                            requiredFields={["nama_lembaga", "tanggal"]}
                        />
                    ) : (
                        <button
                            className="btn btn-primary-pumk mx-2 fs-8"
                            onClick={() => setActiveTab("tabel_output")}
                            style={{
                                borderRadius: "8px",
                                minWidth: "120px",
                                minHeight: "40px",
                            }}
                        >
                            Lanjut
                        </button>
                    )}
                </div>
            </CardForm>
        </MainPUMK>
    );
};

export default Create;
