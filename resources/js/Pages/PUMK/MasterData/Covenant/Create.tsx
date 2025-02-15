import { CancelButton } from "@/Components/PUMK/Components/Buttons/CancelButton";
import { DraftButton } from "@/Components/PUMK/Components/Buttons/DraftButtons";
import { SubmitCovenantButton } from "@/Components/PUMK/Components/Buttons/SubmitCovenantButton";
import { CardForm } from "@/Components/PUMK/Components/Cards/CardForm";
import { CardNested } from "@/Components/PUMK/Components/Cards/CardNested";
import InputForm from "@/Components/PUMK/Components/Forms/InputForms";
import SelectForm from "@/Components/PUMK/Components/Forms/SelectForms";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import { YearList } from "@/Enums/YearList";
import MainPUMK from "@/Layouts/MainPUMK";
import Axios from "axios";
import React, { useState, useEffect, useCallback } from "react";
import Select from "react-dropdown-select";
import AddDataButton from "@/Components/PUMK/Components/Buttons/AddDataButton";
import moment from "moment";

interface FormState {
    nama_covenant: string;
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
    tanggal_mulai: string;
    tanggal_akhir: string;
}

interface State {
    showReminderCustom: boolean;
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
        nama_covenant: "",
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
        tanggal_mulai: "",
        tanggal_akhir: "",
    });

    const [state, setState] = useState<State>({
        showReminderCustom: false,
    });

    const [selectedNamaLembaga, setSelectedNamaLembaga] = useState([]);
    const [lembagaOptions, setLembagaOptions] = useState<any[]>([]);
    const [loading, setLoading] = useState<boolean>(false);
    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        nama_covenant: null,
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
        tanggal_mulai: null,
        tanggal_akhir: null,
        batas_waktu: null,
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
                tanggal_mulai: "",
                tanggal_akhir: "",
            }));

            setFormState((prevState) => ({
                ...prevState,
                [key]: value,
                tanggal_mulai: "",
                tanggal_akhir: "",
            }));

            setRows([
                {
                    id: 0,
                    active: false,
                    nama_dokumen: "",
                    batas_waktu: "",
                },
            ]);

            setReminders([]);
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
        } else if (key === "periode") {
            setState((prevState) => ({
                ...prevState,
                showReminderCustom: value === "Custom"
            }));

            setFormState((prevState) => ({
                ...prevState,
                [key]: value,
                tanggal_mulai: "",
                tanggal_akhir: "",
            }));

            setRows([
                {
                    id: 0,
                    active: false,
                    nama_dokumen: "",
                    batas_waktu: "",
                },
            ]);

            setReminders([]);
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
                setFormState((prevState) => ({
                    ...prevState,
                    perjanjian_kerjasama_id: data.id,
                    nomor_pks: data.nomor_pks,
                    tanggal_pks: moment(data.tanggal_pks).format('DD-MM-YYYY'),
                }));
            }

            return data;
        } catch (error) {
            console.error("Error fetching data:", error);
            return [];
        }
    };

    const [rows, setRows] = useState([
        {
            id: 0,
            active: false,
            nama_dokumen: "",
            batas_waktu: "",
        },
    ]);

    const handleAddRow = () => {
        setRows([
            ...rows,
            {
                id: 0,
                active: false,
                nama_dokumen: "",
                batas_waktu: "",
            },
        ]);
    };

    const handleRemoveRow = (index: number) => {
        const updatedRows = rows.filter((_, i) => i !== index);
        setRows(updatedRows);
    };

    const handleChangeRow = useCallback(
        (index: number, field: string) => (value: string | number | any) => {
            const updatedRows = [...rows];
            updatedRows[index][field] = value;

            /* if (field === "tahunPenyaluran") {
                const updatedSelectedYears = [...selectedYears];
                updatedSelectedYears[index] = value;
                const filteredYears = updatedSelectedYears.filter(
                    (item) =>
                        item !== "" && item !== null && item !== undefined,
                );

                setSelectedYears(filteredYears);
            } */

            setRows(updatedRows);
        },
        [rows, selectedYears],
    );

    const [reminders, setReminders] = useState([]);

    const isEndOfMonth = (date) => {
        const inputDate = moment(date);
        const endOfMonth = moment(date).endOf('month');

        return inputDate.isSame(endOfMonth, 'day');
      };

    const handleGenerateDocuments = () => {
        setReminders([]);
        moment.locale('id');
        const documentName = formState.nama_dokumen;
        const start = moment(formState.tanggal_mulai);
        const end = moment(formState.tanggal_akhir);
        const docs = [];
        const subEndOfMonth = isEndOfMonth(end) ? 0 : 1;
        const monthDiff = end.month() - start.month() - subEndOfMonth + (12 * (end.year() - start.year()));
        console.log(monthDiff);

        const isMonthly = formState.periode === 'Bulanan';
        const isQuarterly = formState.periode === 'Triwulan (Per 3 Bulan)';
        const isSemesterly = formState.periode === 'Semester (Per 6 Bulan)';
        const isYearly = formState.periode === 'Tahunan';

        let increment = 1;
        let minimum = 0;
        if (isQuarterly) {
            increment = 3;
            minimum = 2;
        } else if (isSemesterly) {
            increment = 6;
            minimum = 5;
        } else if (isYearly) {
            increment = 12;
            minimum = 11;
        }

        let currentNumber = 1;
        for (let i = 0; i <= monthDiff; i += increment) {
            let month = start.clone().add(i, 'months');
            let name = `${documentName} - ${month.format('MMMM')} ${month.year()}`;

            const monthMinimum = monthDiff - i;

            if (!isMonthly) {
                if (monthMinimum < minimum) {
                    break;
                }

                const endPeriodMonth = i + minimum;
                month = start.clone().add(endPeriodMonth, 'months');
            }

            if (isQuarterly) {
                name = `${documentName} - Q${currentNumber} ${month.year()}`;
            } else if (isSemesterly) {
                name = `${documentName} - S${currentNumber} ${month.year()}`;
            } else if (isYearly) {
                name = `${documentName} - ${month.year()}`;
            }

            let dueDate = moment(`${month.format('YYYY-MM')}-${end.format('DD')}`, 'YYYY-MM-DD');
            if (!dueDate.isValid()) {
                dueDate = month.endOf('month');
            }

            docs.push({
                name: name,
                dueDate: dueDate.format('YYYY-MM-DD')
            });

            currentNumber++;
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
                    <div className="col-12">
                        <InputForm
                            type="text"
                            label="Nama Covenant"
                            placeholder="Masukan nama covenant"
                            name="nama_covenant"
                            onChange={handleChange("nama_covenant")}
                            value={formState.nama_covenant}
                            required={true}
                            errorMessage={errors.nama_covenant}
                            addClassLabel="text-primary-pumk fs-8"
                            className="fs-9"
                            maxLength={150}
                        />
                    </div>
                </div>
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
                        {errors.sektor_penyaluran_id && (
                            <div
                                className="fs-10"
                                style={{
                                    width: "100%",
                                    color: "#dc3545",
                                    marginTop: ".25rem",
                                    fontSize: "80%",
                                }}
                            >
                                "Sektor Penyaluran" is required.
                            </div>
                        )}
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

                <div className="mt-2">
                    <CardNested
                        formTitle="Reminder"
                        toolbar={
                            <AddDataButton onClick={handleAddRow} />
                        }
                    >
                        {!state.showReminderCustom && (
                            <div className="row justify-content-center">
                                <div className="col-6">
                                    <InputForm
                                        type="date"
                                        label="Tanggal Mulai"
                                        placeholder="Pilih tanggal mulai"
                                        name="tanggal_mulai"
                                        onChange={handleChange("tanggal_mulai")}
                                        value={formState.tanggal_mulai}
                                        required={true}
                                        errorMessage={errors.tanggal_mulai}
                                        addClassLabel="text-primary-pumk fs-8"
                                        className="fs-9"
                                    />
                                </div>
                                <div className="col-6">
                                    <InputForm
                                        type="date"
                                        label="Tanggal Akhir"
                                        placeholder="Pilih tanggal akhir"
                                        name="tanggal_akhir"
                                        onChange={handleChange("tanggal_akhir")}
                                        value={formState.tanggal_akhir}
                                        required={true}
                                        errorMessage={errors.tanggal_akhir}
                                        addClassLabel="text-primary-pumk fs-8"
                                        className="fs-9"
                                    />
                                </div>
                            </div>
                        )}
                        {/* {!!state.showReminderCustom && rows.map((row, index) => (
                            <div className="row justify-content-center" key={index}>
                                <div className="col-6">
                                    <InputForm
                                        type="text"
                                        label="Nama Dokumen"
                                        placeholder="Nama Dokumen"
                                        name="row.nama_dokumen"
                                        value={row.nama_dokumen}
                                        readOnly={true}
                                        required={true}
                                        errorMessage={errors.nama_dokumen}
                                        addClassLabel="text-primary-pumk fs-8"
                                        className="fs-9"
                                    />
                                </div>
                                <div className="col-5">
                                    <InputForm
                                        type="date"
                                        label="Batas Waktu"
                                        placeholder="Pilih batas waktu"
                                        name="row.batas_waktu"
                                        value={row.batas_waktu}
                                        onChange={handleChangeRow(
                                            index,
                                            "batas_waktu",
                                        )}
                                        required={true}
                                        errorMessage={errors.batas_waktu}
                                        addClassLabel="text-primary-pumk fs-8"
                                        className="fs-9"
                                    />
                                </div>
                                <div className="col-1 text-center align-middle fs-6">
                                    <label className="text-primary-pumk fs-8 d-block invisible">
                                        <span>Hapus</span>
                                    </label>
                                    {index === 0 && !row.active ? (
                                        <button className="btn btn-danger rounded disabled">
                                            <i className="fa fa-trash-o"></i>
                                        </button>
                                    ) : (
                                        row.active != true && (
                                            <button className="btn btn-danger rounded">
                                                <i
                                                    className="fa fa-trash"
                                                    onClick={() => handleRemoveRow(index)}
                                                ></i>
                                            </button>
                                        )
                                    )}
                                </div>
                            </div>
                        ))} */}
                    </CardNested>
                </div>

                <div className="row justify-content-center mt-4">
                    <div className="col-12">
                        <div className="form-group">
                            <CancelButton addClass="fs-8" />
                            <DraftButton
                                data={{ form: formState, status: "draft", rows: rows }}
                                url={EndPointRoutePumk.CovenantCreate}
                                addClass="ml-2 fs-8"
                            />
                            <SubmitCovenantButton
                                data={{ form: formState, status: "selesai", rows: rows }}
                                url={EndPointRoutePumk.CovenantCreate}
                                addClass="ml-2 fs-8"
                                setFieldError={setFieldError}
                                onClick={handleGenerateDocuments}
                                requiredFields={[
                                    "nama_covenant",
                                    "tahun_penyaluran",
                                    "nama_lembaga",
                                    "sektor_penyaluran_id",
                                    "perjanjian_kerjasama_id",
                                    "nomor_pks",
                                    "tanggal_pks",
                                    "pasal",
                                    "periode",
                                    "nama_dokumen",
                                    // "tanggal_mulai",
                                    // "tanggal_akhir",
                                    // "batas_waktu"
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
