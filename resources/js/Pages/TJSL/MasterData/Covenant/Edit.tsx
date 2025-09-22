import AddDataButton from "@/Components/PUMK/Components/Buttons/AddDataButton";
import { CancelButton } from "@/Components/PUMK/Components/Buttons/CancelButton";
import { DraftButton } from "@/Components/PUMK/Components/Buttons/DraftButtons";
import { SubmitButton } from "@/Components/PUMK/Components/Buttons/SubmitButton";
import { SubmitCovenantButton } from "@/Components/PUMK/Components/Buttons/SubmitCovenantButton";
import { CardForm } from "@/Components/PUMK/Components/Cards/CardForm";
import { CardNested } from "@/Components/PUMK/Components/Cards/CardNested";
import InputForm from "@/Components/PUMK/Components/Forms/InputForms";
import SelectForm from "@/Components/PUMK/Components/Forms/SelectForms";
import { EndPointRoutePumk, RoutePUMK } from "@/Enums/RoutePUMK";
import { YearList } from "@/Enums/YearList";
import MainPUMK from "@/Layouts/MainPUMK";
import Axios from "axios";
import moment from "moment";
import React, { useState, useEffect, useCallback } from "react";
import Select from "react-dropdown-select";

interface EditForm {
    detail: {
        id: number;
        nama_covenant: string;
        tahun_penyaluran: string;
        nama_lembaga: string;
        lembaga_penyaluran_details_pumk_id: number;
        sektor_penyaluran_pumk_id: number;
        perjanjian_kerjasama_pumk_id: number;
        nomor_pks: string;
        tanggal_pks: string;
        pasal: string;
        periode: string;
        nama_dokumen: string;
        tanggal_mulai: string;
        tanggal_akhir: string;
        tanggal_akhir_min: string;
        tanggal_jatuh_tempo: string;
        batas_waktu: string;
        status: string;
        covenant_details: any[];
    };
    reminderHasUploadedFile: boolean;
}

interface RequiredState {
    fields: string[];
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

const namaCovenantOptions = [
    {
        value: "Laporan Monitoring Triwulan Penyaluran Dana Program PUMK",
        label: "Laporan Monitoring Triwulan Penyaluran Dana Program PUMK",
    },
    {
        value: "Laporan Monitoring dan Kegiatan Pendampingan Mitra Binaan lengkap beserta Foto (Tahunan)",
        label: "Laporan Monitoring dan Kegiatan Pendampingan Mitra Binaan lengkap beserta Foto (Tahunan)",
    },
    {
        value: "Laporan Realisasi Pencairan Dana Program PUMK",
        label: "Laporan Realisasi Pencairan Dana Program PUMK",
    },
];

const namaDokumenOptions = [
    { value: "Laporan Monitoring", label: "Laporan Monitoring" },
    { value: "Laporan Realisasi", label: "Laporan Realisasi" },
];

const Edit = ({ detail, reminderHasUploadedFile }: EditForm) => {
    const [formState, setFormState] = useState({
        id: detail.id || "",
        nama_covenant: detail.nama_covenant || "",
        tahun_penyaluran: detail.tahun_penyaluran || "",
        nama_lembaga: detail.nama_lembaga || "",
        lembaga_penyaluran_details_id:
            detail.lembaga_penyaluran_details_pumk_id || "",
        perjanjian_kerjasama_id: detail.perjanjian_kerjasama_pumk_id || "",
        nomor_pks: detail.nomor_pks || "",
        tanggal_pks: detail.tanggal_pks || "",
        pasal: detail.pasal || "",
        periode: detail.periode || "",
        jenis_dokumen: detail.nama_dokumen || "",
        tanggal_mulai: detail.tanggal_mulai || "",
        tanggal_akhir: detail.tanggal_akhir || "",
        tanggal_akhir_min: detail.tanggal_mulai || "",
        batas_waktu:
            detail.tanggal_akhir ||
            detail.covenant_details[0].tanggal_jatuh_tempo ||
            "",
        status: detail.status || "",
        reminderHasUploadedFile: reminderHasUploadedFile || false,
        nama_dokumen: detail.nama_dokumen || "",
    });

    const [requiredState, setRequiredState] = useState<RequiredState>(
        detail.periode === "Custom"
            ? {
                  fields: [
                      "nama_covenant",
                      "tahun_penyaluran",
                      "nama_lembaga",
                      "lembaga_penyaluran_details_id",
                      "perjanjian_kerjasama_id",
                      "nomor_pks",
                      "tanggal_pks",
                      "pasal",
                      "periode",
                      "jenis_dokumen",
                      "nama_dokumen",
                      "batas_waktu",
                  ],
              }
            : {
                  fields: [
                      "nama_covenant",
                      "tahun_penyaluran",
                      "nama_lembaga",
                      "lembaga_penyaluran_details_id",
                      "perjanjian_kerjasama_id",
                      "nomor_pks",
                      "tanggal_pks",
                      "pasal",
                      "periode",
                      "jenis_dokumen",
                      "tanggal_mulai",
                      "tanggal_akhir",
                  ],
              },
    );

    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        nama_covenant: null,
        tahun_penyaluran: null,
        nama_lembaga: null,
        lembaga_penyaluran_details_id: null,
        perjanjian_kerjasama_id: null,
        nomor_pks: null,
        tanggal_pks: null,
        pasal: null,
        periode: null,
        jenis_dokumen: null,
        tanggal_mulai: null,
        tanggal_akhir: null,
        tanggal_akhir_min: null,
        batas_waktu: null,
        nama_dokumen: null,
    });

    const setFieldError = (field: string, message: string) => {
        if (field.includes("rows")) {
            const match = field.match(/rows\[(\d+)\]\.(\w+)/);
            if (match) {
                const [_, rowIndex, fieldName] = match;

                setReminderErrors((prevErrors) => ({
                    rows: prevErrors.rows.map((row, index) =>
                        index === parseInt(rowIndex)
                            ? { ...row, [fieldName]: message }
                            : row,
                    ),
                }));
            }
        } else {
            setErrors((prevErrors) => ({
                ...prevErrors,
                [field]: message,
            }));
        }
    };

    const [reminderErrors, setReminderErrors] = useState({
        rows: detail.covenant_details.map(() => ({
            nama_dokumen: null,
            batas_waktu: null,
        })),
    });

    const [state, setState] = useState<State>({
        showReminderCustom: detail.periode === "Custom" || false,
    });

    const [loading, setLoading] = useState<boolean>(false);

    const [selectedNamaLembaga, setSelectedNamaLembaga] = useState([]);

    const [lembagaOptions, setLembagaOptions] = useState<any[]>([]);

    // Populate lembaga options when year changes or details prop updates
    useEffect(() => {
        fetchLembagaOptions(formState.tahun_penyaluran);
    }, [formState.tahun_penyaluran]);

    const fetchLembagaOptions = async (tahun: string | number) => {
        if (!tahun) return;

        setLoading(true);
        try {
            const response = await Axios.get(
                `${EndPointRoutePumk.LembagaPenyalurDetailsCovenant}?tahun=${tahun}`,
            );
            setLembagaOptions(response.data || []);
            setSelectedNamaLembaga([]);

            if (tahun == detail.tahun_penyaluran) {
                setSelectedNamaLembaga([
                    {
                        value: detail.lembaga_penyaluran_details_pumk_id,
                        label: detail.nama_lembaga,
                    },
                ]);
            } else {
                setSelectedNamaLembaga([]);
            }
        } catch (error) {
            setLembagaOptions([]);
        } finally {
            setLoading(false);
        }
    };

    const [sectors, setSectors] = useState<any[]>([]);

    useEffect(() => {
        const loadSector = async () => {
            const data = await fetchSector();
            setSectors(data);
        };
        loadSector();
    }, []);

    const fetchSector = async () => {
        try {
            const response = await Axios.get(
                EndPointRoutePumk.SektorPenyalurList2,
            );
            const data = response.data || [];
            return data;
        } catch (error) {
            console.error("Error fetching data:", error);
            return [];
        }
    };

    const [selectedYears, setSelectedYears] = useState<string[]>([]);

    const [rows, setRows] = useState(
        detail.covenant_details.map((item, index) => ({
            id: index,
            active: false,
            nama_dokumen: item.nama_dokumen,
            batas_waktu: item.tanggal_jatuh_tempo,
        })),
    );

    const handleAddRow = () => {
        setRows([
            ...rows,
            {
                id: 0,
                active: false,
                nama_dokumen: formState.nama_covenant,
                batas_waktu: "",
            },
        ]);

        setFormState((prevState) => ({
            ...prevState,
            batas_waktu: "",
        }));

        setReminderErrors((prevErrors) => ({
            rows: [
                ...prevErrors.rows,
                {
                    nama_dokumen: null,
                    batas_waktu: null,
                },
            ],
        }));
    };

    const handleRemoveRow = (index: number) => {
        const updatedRows = rows.filter((_, i) => i !== index);
        setRows(updatedRows);
    };

    const handleChangeRow = useCallback(
        (index: number, field: string) => (value: string | number | any) => {
            const updatedRows = [...rows];
            updatedRows[index][field] = value;
            setRows(updatedRows);

            setFormState((prevState) => ({
                ...prevState,
                [field]: value,
            }));
        },
        [rows, selectedYears],
    );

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
                    tanggal_pks: moment(data.tanggal_pks).format("DD-MM-YYYY"),
                }));
            }

            return data;
        } catch (error) {
            console.error("Error fetching data:", error);
            return [];
        }
    };

    const handleChange = (key: string) => (value: string | number | any) => {
        if (key === "nama_covenant") {
            setFormState((prevState) => ({
                ...prevState,
                [key]: value,
            }));

            setRows(
                rows.map((row) => ({
                    ...row,
                    ["nama_dokumen"]: value,
                })),
            );
        } else if (key === "tahun_penyaluran") {
            setFormState((prevState) => ({
                ...prevState,
                tahun_penyaluran: value,
                nama_lembaga: "",
                lembaga_penyaluran_details_id: "",
                perjanjian_kerjasama_id: "",
                nomor_pks: "",
                tanggal_pks: "",
                pasal: "",
                periode: "",
                jenis_dokumen: "",
                tanggal_mulai: "",
                tanggal_akhir: "",
                tanggal_akhir_min: "",
            }));

            setFormState((prevState) => ({
                ...prevState,
                [key]: value,
                tanggal_mulai: "",
                tanggal_akhir: "",
                tanggal_akhir_min: "",
            }));

            setRows([
                {
                    id: 0,
                    active: false,
                    nama_dokumen: "",
                    batas_waktu: "",
                },
            ]);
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
                showReminderCustom: value === "Custom",
            }));

            setFormState((prevState) => ({
                ...prevState,
                [key]: value,
                tanggal_mulai: "",
                tanggal_akhir: "",
                tanggal_akhir_min: "",
                nama_dokumen: formState.nama_covenant,
            }));

            setRows([
                {
                    id: 0,
                    active: false,
                    nama_dokumen: formState.nama_covenant,
                    batas_waktu: "",
                },
            ]);

            if (value === "Custom") {
                setRequiredState((prevState) => ({
                    ...prevState,
                    fields: [
                        "nama_covenant",
                        "tahun_penyaluran",
                        "nama_lembaga",
                        "lembaga_penyaluran_details_id",
                        "perjanjian_kerjasama_id",
                        "nomor_pks",
                        "tanggal_pks",
                        "pasal",
                        "periode",
                        "nama_dokumen",
                        "batas_waktu",
                    ],
                }));

                setRows([
                    {
                        id: 0,
                        active: false,
                        nama_dokumen: formState.nama_covenant,
                        batas_waktu: "",
                    },
                ]);

                setReminderErrors((prevErrors) => ({
                    rows: [
                        ...prevErrors.rows,
                        {
                            nama_dokumen: null,
                            batas_waktu: null,
                        },
                    ],
                }));
            } else {
                setRequiredState((prevState) => ({
                    ...prevState,
                    fields: [
                        "nama_covenant",
                        "tahun_penyaluran",
                        "nama_lembaga",
                        "lembaga_penyaluran_details_id",
                        "perjanjian_kerjasama_id",
                        "nomor_pks",
                        "tanggal_pks",
                        "pasal",
                        "periode",
                        "jenis_dokumen",
                        "tanggal_mulai",
                        "tanggal_akhir",
                    ],
                }));
            }
        } else if (key === "jenis_dokumen") {
            setFormState((prevState) => ({
                ...prevState,
                [key]: value,
            }));

            setRows(
                rows.map((row) => ({
                    ...row,
                    [key]: value,
                })),
            );
        } else if (key === "tanggal_mulai") {
            setFormState((prevState) => ({
                ...prevState,
                [key]: value,
                tanggal_akhir: "",
                tanggal_akhir_min: moment(value, "YYYY-MM-DD")
                    .add(1, "days")
                    .format("YYYY-MM-DD"),
            }));
        } else {
            setFormState((prevState) => ({
                ...prevState,
                [key]: value,
            }));
        }
    };

    return (
        <MainPUMK
            header="Covenant"
            title="Daftar Covenant"
            secondTitle={["Lihat Detil Covenant", "Edit Covenant"]}
            titleLinks={[
                `${RoutePUMK.Covenant}`,
                `${RoutePUMK.DetailCovenant}/${formState.id}`,
            ]}
        >
            <CardForm formTitle="Edit Covenant">
                <div className="row justify-content-center">
                    <div className="col-12">
                        <div className="form-group">
                            <SelectForm
                                label="Nama Covenant"
                                items={namaCovenantOptions}
                                onChange={handleChange("nama_covenant")}
                                placeholderOptions="Pilih Nama Covenant"
                                required={true}
                                value={formState.nama_covenant}
                                errorMessage={errors.nama_covenant}
                                addClassLabel="text-primary-pumk fs-8"
                                addClassSelect="fs-9"
                                disabled={reminderHasUploadedFile}
                            />
                        </div>
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-6">
                        <div className="form-group">
                            <SelectForm
                                label="Tahun Penyaluran PUMK"
                                items={YearList}
                                onChange={handleChange("tahun_penyaluran")}
                                placeholderOptions="Pilih tahun penyaluran PUMK"
                                required={true}
                                value={formState.tahun_penyaluran}
                                errorMessage={errors.tahun_penyaluran}
                                addClassLabel="text-primary-pumk fs-8"
                                disabled={reminderHasUploadedFile}
                            />
                        </div>
                    </div>
                    <div className="col-6">
                        <div className="form-group">
                            <label className="text-primary-pumk fs-8">
                                <span>Nama Lembaga Penyalur</span>
                                <span style={{ color: "red" }}> *</span>
                            </label>
                            {reminderHasUploadedFile ? (
                                <InputForm
                                    name="nama_lembaga"
                                    readOnly
                                    value={formState.nama_lembaga}
                                />
                            ) : (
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
                                    className={`fs-9
                                            ${
                                                errors.nama_lembaga
                                                    ? "form-control is-invalid"
                                                    : ""
                                            }
                                            ${
                                                reminderHasUploadedFile
                                                    ? "disabled"
                                                    : ""
                                            }
                                        `}
                                />
                            )}
                            {errors.nama_lembaga && (
                                <div
                                    className="fs-10"
                                    style={{
                                        width: "100%",
                                        color: "#ff0000",
                                        marginTop: ".25rem",
                                        fontSize: "80%",
                                    }}
                                >
                                    "Nama Lembaga Penyalur" dibutuhkan.
                                </div>
                            )}
                        </div>
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-6">
                        <div className="form-group">
                            <SelectForm
                                label="Jenis Dokumen"
                                items={namaDokumenOptions}
                                onChange={handleChange("jenis_dokumen")}
                                placeholderOptions="Pilih Jenis Dokumen"
                                required={true}
                                value={formState.jenis_dokumen}
                                errorMessage={errors.jenis_dokumen}
                                addClassLabel="text-primary-pumk fs-8"
                                addClassSelect="fs-9"
                            />
                        </div>
                    </div>
                    <div className="col-6">
                        <div className="form-group">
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
                </div>
                <div className="row justify-content-center">
                    <div className="col-6">
                        <div className="form-group">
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
                    </div>
                    <div className="col-6">
                        <div className="form-group">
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
                </div>
                <div className="row justify-content-start">
                    <div className="col-6">
                        <div className="form-group">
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
                                disabled={reminderHasUploadedFile}
                            />
                        </div>
                    </div>
                </div>

                <div className="mt-2">
                    <CardNested
                        formTitle="Reminder"
                        toolbar={
                            state.showReminderCustom &&
                            !reminderHasUploadedFile ? (
                                <AddDataButton onClick={handleAddRow} />
                            ) : (
                                ""
                            )
                        }
                    >
                        {!state.showReminderCustom && (
                            <div className="row justify-content-center">
                                <div className="col-6">
                                    <div className="form-group">
                                        <InputForm
                                            type="date"
                                            label="Tanggal Mulai"
                                            placeholder="Pilih tanggal mulai"
                                            name="tanggal_mulai"
                                            onChange={handleChange(
                                                "tanggal_mulai",
                                            )}
                                            value={formState.tanggal_mulai}
                                            required={true}
                                            errorMessage={errors.tanggal_mulai}
                                            addClassLabel="text-primary-pumk fs-8"
                                            className="fs-9"
                                            readOnly={reminderHasUploadedFile}
                                        />
                                    </div>
                                </div>
                                <div className="col-6">
                                    <div className="form-group">
                                        <InputForm
                                            type="date"
                                            label="Tanggal Akhir"
                                            placeholder="Pilih tanggal akhir"
                                            name="tanggal_akhir"
                                            onChange={handleChange(
                                                "tanggal_akhir",
                                            )}
                                            value={formState.tanggal_akhir}
                                            required={true}
                                            errorMessage={errors.tanggal_akhir}
                                            addClassLabel="text-primary-pumk fs-8"
                                            className="fs-9"
                                            readOnly={reminderHasUploadedFile}
                                        />
                                    </div>
                                </div>
                            </div>
                        )}
                        {!!state.showReminderCustom &&
                            rows.map((row, index) => (
                                <div
                                    className="row justify-content-center"
                                    key={index}
                                >
                                    <div className="col-6">
                                        <div className="form-group">
                                            <InputForm
                                                type="text"
                                                label="Nama Dokumen"
                                                placeholder="Nama Dokumen"
                                                name="row.nama_dokumen"
                                                value={row.nama_dokumen}
                                                readOnly={true}
                                                required={true}
                                                maxLength={150}
                                                errorMessage={
                                                    errors.nama_dokumen
                                                }
                                                addClassLabel="text-primary-pumk fs-8"
                                                className="fs-9"
                                            />
                                        </div>
                                    </div>
                                    <div className="col-5">
                                        <div className="form-group">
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
                                                errorMessage={
                                                    reminderErrors.rows[index]
                                                        .batas_waktu
                                                }
                                                addClassLabel="text-primary-pumk fs-8"
                                                className="fs-9"
                                                readOnly={
                                                    reminderHasUploadedFile
                                                }
                                            />
                                        </div>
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
                                                        onClick={() =>
                                                            handleRemoveRow(
                                                                index,
                                                            )
                                                        }
                                                    ></i>
                                                </button>
                                            )
                                        )}
                                    </div>
                                </div>
                            ))}
                    </CardNested>
                </div>

                {/* Action Buttons */}
                <div className="row justify-content-center mt-4">
                    <div className="col-12">
                        <div className="form-group">
                            <CancelButton
                                addClass="fs-8"
                                redirect={`${RoutePUMK.DetailCovenant}/${detail.id}`}
                            />
                            {detail.status === "draft" && (
                                <DraftButton
                                    data={{
                                        id: detail.id,
                                        form: formState,
                                        status: "draft",
                                        rows: rows,
                                    }}
                                    url={EndPointRoutePumk.CovenantEdit}
                                    addClass="ml-2 fs-8"
                                    requiredFields={[
                                        "nama_covenant",
                                        "tahun_penyaluran",
                                        "nama_lembaga",
                                    ]}
                                />
                            )}
                            <SubmitCovenantButton
                                data={{
                                    id: detail.id,
                                    form: formState,
                                    status: "selesai",
                                    rows: rows,
                                }}
                                url={EndPointRoutePumk.CovenantEdit}
                                addClass="ml-2 fs-8"
                                setFieldError={setFieldError}
                                requiredFields={requiredState.fields}
                            />
                        </div>
                    </div>
                </div>
            </CardForm>
        </MainPUMK>
    );
};

export default Edit;
