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
    tahun_penyaluran: string;
    nama_lembaga: string;
    lembaga_penyaluran_details_id: string;
    sektor_penyaluran_id: string;
    perjanjian_kerjasama_id: string,
    nomor_pks: string;
    tanggal_pks: string;
    pasal: string;
    periode: string;
    nama_dokumen: string;
}

const periodeOptions = [
    { value: "Bulanan", label: "Bulanan" },
    { value: "Triwulan (Per 3 Bulan)", label: "Triwulan (Per 3 Bulan)" },
    { value: "Semester (Per 6 Bulan)", label: "Semester (Per 6 Bulan)" },
    { value: "Tahunan", label: "Tahunan" },
    { value: "Custom", label: "Custom" },
];

const namaDokumenOptions = [
    { value: "Laporan Monitoring Triwulan Penyaluran Dana Program PUMK", label: "Laporan Monitoring Triwulan Penyaluran Dana Program PUMK" },
    { value: "Laporan Monitoring dan Kegiatan Pendampingan Mitra Binaan lengkap beserta Foto (Tahunan)", label: "Laporan Monitoring dan Kegiatan Pendampingan Mitra Binaan lengkap beserta Foto (Tahunan)" },
    { value: "Laporan Realisasi Pencairan Dana Program PUMK", label: "Laporan Realisasi Pencairan Dana Program PUMK" },
];

const Create = () => {
    const [formState, setFormState] = useState<FormState>({
        tahun_penyaluran: "",
        nama_lembaga: "",
        lembaga_penyaluran_details_id: "",
        sektor_penyaluran_id: "",
        perjanjian_kerjasama_id: "",
        nomor_pks: "",
        tanggal_pks: "",
        pasal: "",
        periode: "",
        nama_dokumen: "",
    });

    const [selectedNamaLembaga, setSelectedNamaLembaga] = useState([]);
    const [lembagaOptions, setLembagaOptions] = useState<any[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        tahun_penyaluran: null,
        nama_lembaga: null,
        lembaga_penyaluran_details_id: null,
        sektor_penyaluran_id: null,
        perjanjian_kerjasama_id: null,
        nomor_pks: null,
        tanggal_pks: null,
        pasal: null,
        periode: null,
        nama_dokumen: null,
    });

    const [sektors, setSektors] = useState<any[]>([]);
    const [selectedYears, setSelectedYears] = useState<string[]>([]);

    useEffect(() => {
        const loadSector = async () => {
            const data = await fetchSektor();
            setSektors(data);
        };
        loadSector();
    }, []);

    useEffect(() => {
        if (formState.tahun_penyaluran) {
            fetchLembagaOptions(formState.tahun_penyaluran);
        }
        /* console.log('object');
        if (formState.nama_lembaga) {
            console.log('lembaega');
            fetchPks(formState.lembaga_penyaluran_details_id);
        } */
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
                tahun_penyaluran: value,
                nama_lembaga: "",
                lembaga_penyaluran_details_id: "",
                sektor_penyaluran_id: "",
                perjanjian_kerjasama_id: "",
                nomor_pks: "",
                tanggal_pks: "",
                pasal: "",
                periode: "",
                nama_dokumen: "",
            }));
        } else if (key === "nama_lembaga" && value.length > 0) {
            const selected = value[0];
            setSelectedNamaLembaga(value);
            setFormState((prevState) => ({
                ...prevState,
                nama_lembaga: selected.label,
                lembaga_penyaluran_details_id: selected.value,
            }));

            setFieldError("nama_lembaga", null);

            fetchPks(selected.value);
        } else {
            setFormState((prevState) => ({
                ...prevState,
                [key]: value,
            }));
        }
    };

    const fetchLembagaOptions = async (tahun: string | number) => {
        if (!tahun) return;

        setLoading(true);
        try {
            const response = await Axios.get(
                `${EndPointRoutePumk.LembagaPenyalurDetailsCovenant}?tahun=${tahun}`,
            );
            setLembagaOptions(response.data || []);
            setSelectedNamaLembaga([]);
        } catch (error) {
            setLembagaOptions([]);
        } finally {
            setLoading(false);
        }
    };

    const fetchSektor = async () => {
        try {
            const response = await Axios.get(EndPointRoutePumk.SektorPenyalurList2);
            const data = response.data || [];
            return data;
        } catch (error) {
            console.error("Error fetching data:", error);
            return [];
        }
    };

    const fetchPks = async (lembagaPenyaluranDetailId: string | number) => {
        try {
            const response = await Axios.get(
                `${EndPointRoutePumk.CovenantPks}/${lembagaPenyaluranDetailId}`,
            );

            const data = response.data;
            if (data) {
                console.log(data);
                setFormState((prevState) => ({
                    ...prevState,
                    perjanjian_kerjasama_id: data.id,
                    nomor_pks: data.nomor_pks,
                    tanggal_pks: data.tanggal_pks.split('-').reverse().join('-'),
                }));
            }


            return data;
        } catch (error) {
            console.error("Error fetching data:", error);
            return [];
        }
    };

    return (
        <MainPUMK
            header="Covenant"
            title="Daftar Covenant"
            secondTitle="Tambah Baru Covenant"
            titleLinks={[RoutePUMK.Covenant]}
        >
            <CardForm formTitle="Tambah Baru Covenant">
                <div className="row justify-content-center">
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
                    <div className="col-6">
                        <div className="form-group">
                            <label className="text-primary-pumk fs-8">
                                <span>Nama Lembaga</span>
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
                                    errors.nama_lembaga ? "is-invalid" : ""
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
                                    "Nama Lembaga" is required.
                                </div>
                            )}
                        </div>
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-6">
                        <SelectForm
                            label="Sektor Penyaluran"
                            items={sektors}
                            onChange={handleChange("sektor_penyaluran_id")}
                            placeholderOptions="Pilih sektor penyaluran PUMK"
                            required={true}
                            value={formState.sektor_penyaluran_id}
                        />
                    </div>
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nomor PKS / Surat Pernyataan"
                            placeholder="Nomor PKS / Surat Pernyataan"
                            name="nomor_pks"
                            value={formState.nomor_pks}
                            readOnly={true}
                            required={true}
                            errorMessage={errors.nomor_pks}
                            addClassLabel="text-primary-pumk fs-8"
                            className="fs-9"
                        />
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Tanggal PKS"
                            placeholder="Tanggal PKS"
                            name="tanggal_pks"
                            value={formState.tanggal_pks}
                            readOnly={true}
                            required={true}
                            errorMessage={errors.tanggal_pks}
                            addClassLabel="text-primary-pumk fs-8"
                            className="fs-9"
                        />
                    </div>
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Pasal / Nomor"
                            placeholder="Pasal / Nomor"
                            name="pasal"
                            onChange={handleChange("pasal")}
                            value={formState.pasal}
                            required={true}
                            errorMessage={errors.pasal}
                            addClassLabel="text-primary-pumk fs-8"
                            className="fs-9"
                        />
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-6">
                        <SelectForm
                            label="Periode"
                            items={periodeOptions}
                            onChange={handleChange("periode")}
                            placeholderOptions="Pilih Periode"
                            required={true}
                            value={formState.periode}
                            errorMessage={errors.periode}
                            addClassLabel="text-primary-pumk fs-8"
                            addClassSelect="fs-9"
                        />
                    </div>
                    <div className="col-6">
                        <SelectForm
                            label="Nama Dokumen"
                            items={namaDokumenOptions}
                            onChange={handleChange("nama_dokumen")}
                            placeholderOptions="Pilih Nama Dokumen"
                            required={true}
                            value={formState.nama_dokumen}
                            errorMessage={errors.nama_dokumen}
                            addClassLabel="text-primary-pumk fs-8"
                            addClassSelect="fs-9"
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-4">
                    <div className="col-12">
                        <div className="form-group">
                            <CancelButton addClass="fs-8" />
                            <DraftButton
                                data={{ form: formState, status: "draft" }}
                                url={EndPointRoutePumk.CovenantCreate}
                                addClass="ml-2 fs-8"
                            />
                            <SubmitButton
                                data={{ form: formState, status: "selesai" }}
                                url={EndPointRoutePumk.CovenantCreate}
                                addClass="ml-2 fs-8"
                                setFieldError={setFieldError}
                                requiredFields={[
                                    "tahun_penyaluran",
                                    "nama_lembaga",
                                    "sektor_penyaluran_id",
                                    "perjanjian_kerjasama_id",
                                    "nomor_pks",
                                    "tanggal_pks",
                                    "pasal",
                                    "periode",
                                    "nama_dokumen",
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
