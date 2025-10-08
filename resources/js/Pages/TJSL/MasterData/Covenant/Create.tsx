import { CancelButton } from "@/Components/TJSL/Components/Buttons/CancelButton";
import { DraftButton } from "@/Components/TJSL/Components/Buttons/DraftButtons";
import { SubmitCovenantButton } from "@/Components/TJSL/Components/Buttons/SubmitCovenantButton";
import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import { CardNested } from "@/Components/TJSL/Components/Cards/CardNested";
import InputForm from "@/Components/TJSL/Components/Forms/InputForms";
import SelectForm from "@/Components/TJSL/Components/Forms/SelectForms";
import MainTJSL from "@/Layouts/MainTJSL";
import React, { useState, useEffect, useCallback } from "react";
import Select from "react-dropdown-select";
import AddDataButton from "@/Components/TJSL/Components/Buttons/AddDataButton";
import moment from "moment";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import { usePage } from "@inertiajs/inertia-react";

interface FormState {
    nama_covenant: string;
    nama_covenant_lainnya: string;
    tahun_penyaluran: string;
    nama_lembaga_penerima: string;
    nomor_pks: string;
    tanggal_pks: string;
    pasal: string;
    periode: string;
    jenis_dokumen: string;
    tanggal_mulai: string;
    tanggal_akhir: string;
    tanggal_akhir_min: string;
    batas_waktu: string;
    nama_dokumen: string;
    proposal_id: string;
    nama_proposal: string;
    sektor_penyaluran: string;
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
        value: "Laporan Monitoring Penyaluran Bantuan",
        label: "Laporan Monitoring Penyaluran Bantuan",
    },
    {
        value: "Laporan Penyelesaian Kegiatan Serta Dokumentasi",
        label: "Laporan Penyelesaian Kegiatan Serta Dokumentasi",
    },
    {
        value: "Lainnya",
        label: "Lainnya",
    },
];

const namaDokumenOptions = [
    { value: "Laporan Monitoring", label: "Laporan Monitoring" },
    { value: "Laporan Akhir", label: "Laporan Akhir" },
    { value: "Lainnya", label: "Lainnya" },
];

const Create = () => {
    const [formState, setFormState] = useState<FormState>({
        nama_covenant: "",
        nama_covenant_lainnya: "",
        tahun_penyaluran: "",
        nama_lembaga_penerima: "",
        nomor_pks: "",
        tanggal_pks: "",
        pasal: "",
        periode: "",
        jenis_dokumen: "",
        tanggal_mulai: "",
        tanggal_akhir: "",
        tanggal_akhir_min: "",
        batas_waktu: "",
        nama_dokumen: "",
        proposal_id: "",
        nama_proposal: "",
        sektor_penyaluran: "",
    });

    const [requiredState, setRequiredState] = useState<RequiredState>({
        fields: [
            "proposal",
            "nama_covenant",
            "tahun_penyaluran",
            "proposal_id",
            "nomor_pks",
            "tanggal_pks",
            "pasal",
            "periode",
            "jenis_dokumen",
            "tanggal_mulai",
            "tanggal_akhir",
            "sektor_penyaluran",
            "nama_lembaga_penerima",
        ],
    });

    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        nama_covenant: null,
        tahun_penyaluran: null,
        nomor_pks: null,
        tanggal_pks: null,
        pasal: null,
        periode: null,
        jenis_dokumen: null,
        tanggal_mulai: null,
        tanggal_akhir: null,
        tanggal_akhir_min: null,
        nama_covenant_lainnya: null, // added so this field can hold validation errors
    });

    const [reminderErrors, setReminderErrors] = useState<{
        [key: string]: any;
    }>({
        rows: [
            {
                id: 0,
                nama_dokumen: null, // "Nama Dokumen" dibutuhkan.
                batas_waktu: null, // "Batas Waktu" dibutuhkan.
            },
        ],
    });

    const setFieldError = (field: string, message: string | null) => {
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

    const [state, setState] = useState<State>({
        showReminderCustom: false,
    });

    const [loading, setLoading] = useState<boolean>(false);

    const [proposalOptions, setProposalOptions] = useState<any[]>([]);

    const [selectedProposal, setSelectedProposal] = useState<any[]>([]);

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
                nama_dokumen: formState.nama_covenant_lainnya
                    ? formState.nama_covenant_lainnya
                    : formState.nama_covenant,
                batas_waktu: "",
            },
        ]);

        setFormState((prevState) => ({
            ...prevState,
            batas_waktu: "",
            nama_dokumen: formState.nama_covenant,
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
            // Clear row-specific error for this field when user edits it
            setFieldError(`rows[${index}].${field}`, null);
        },
        [rows],
    );

    // get proposals from Inertia props
    const { props } = usePage<any>();
    useEffect(() => {
        if (props && props.proposals) {
            setProposalOptions(props.proposals);
        }

        if (props && props.covenantNameSettings) {
            namaCovenantOptions.splice(0, namaCovenantOptions.length); // clear existing options
            namaCovenantOptions.push(...props.covenantNameSettings);
        }

        if (props && props.covenantDokumentTypeSettings) {
            namaDokumenOptions.splice(0, namaDokumenOptions.length); // clear existing options
            namaDokumenOptions.push(...props.covenantDokumentTypeSettings);
        }
    }, [props]);

    // fetch and populate form when a proposal is selected
    const fetchProposalInfo = (selected: any[]) => {
        if (!selected || selected.length === 0) {
            // clear values if nothing selected
            setSelectedProposal([]);
            setFormState((prev) => ({
                ...prev,
                proposal_id: "",
                nama_proposal: "",
                nama_lembaga_penerima: "",
                tahun_penyaluran: "",
                nomor_pks: "",
                tanggal_pks: "",
                sektor_penyaluran: "",
            }));
            return;
        }
        const p = selected[0];
        setSelectedProposal(selected);
        setFormState((prev) => ({
            ...prev,
            proposal_id: p.value ?? "",
            nama_proposal: p.label ?? "",
            nama_lembaga_penerima: p.nama_lembaga_penerima ?? "",
            tahun_penyaluran: p.tahun_penyaluran ?? "",
            nomor_pks: p.nomor_pks ?? "",
            tanggal_pks: p.tanggal_pks ?? "",
            sektor_penyaluran: p.sektor_penyaluran ?? "",
        }));

        setErrors((prevErrors) => ({
            ...prevErrors,
            proposal_id: null,
            nama_proposal: null,
            nama_lembaga_penerima: null,
            tahun_penyaluran: null,
            nomor_pks: null,
            tanggal_pks: null,
            sektor_penyaluran: null,
        }));
    };

    const handleChange = (key: keyof FormState) => (value: any) => {
        // Clear error for this field when user edits it so UI and validation stay in sync
        setFieldError(String(key), null);

        if (key === "nama_covenant") {
            setFormState((prevState) => ({
                ...prevState,
                [key]: value,
                nama_dokumen: value,
            }));

            setRows(
                rows.map((row) => ({
                    ...row,
                    ["nama_dokumen"]: value,
                })),
            );
            setFieldError("nama_dokumen", null);
        } else if (key === "nama_covenant_lainnya") {
            // keep custom covenant name in sync with nama_dokumen and rows
            setFormState((prevState) => ({
                ...prevState,
                [key]: value,
                nama_dokumen: value,
            }));

            setRows(
                rows.map((row) => ({
                    ...row,
                    nama_dokumen: value,
                })),
            );
            setFieldError("nama_dokumen", null);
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
                    nama_dokumen: formState.nama_covenant_lainnya
                        ? formState.nama_covenant_lainnya
                        : formState.nama_covenant,
                    batas_waktu: "",
                },
            ]);
            // clear related date & reminder errors when periode changes
            setFieldError("tanggal_mulai", null);
            setFieldError("tanggal_akhir", null);
            setFieldError("nama_dokumen", null);

            if (value === "Custom") {
                setRequiredState((prevState) => ({
                    ...prevState,
                    fields: [
                        "nama_covenant",
                        "tahun_penyaluran",
                        "nomor_pks",
                        "tanggal_pks",
                        "pasal",
                        "periode",
                        "jenis_dokumen",
                        "nama_dokumen",
                        "batas_waktu",
                    ],
                }));
            } else {
                setRequiredState((prevState) => ({
                    ...prevState,
                    fields: [
                        "nama_covenant",
                        "tahun_penyaluran",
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
        } else if (key === "tanggal_mulai") {
            setFormState((prevState) => ({
                ...prevState,
                [key]: value,
                tanggal_akhir: "",
                tanggal_akhir_min: moment(value, "YYYY-MM-DD")
                    .add(1, "days")
                    .format("YYYY-MM-DD"),
            }));
            // clear date errors when user edits start date
            setFieldError("tanggal_mulai", null);
            setFieldError("tanggal_akhir", null);
        } else if (key === "tanggal_akhir") {
            // update end date and clear start-date related errors so previous validation messages disappear
            setFormState((prevState) => ({
                ...prevState,
                [key]: value,
            }));
            setFieldError("tanggal_mulai", null);
            setFieldError("tanggal_akhir", null);
        } else if (key === "nama_proposal") {
            fetchProposalInfo(value);
        } else {
            setFormState((prevState) => ({
                ...prevState,
                [key]: value,
            }));
        }
    };

    return (
        <MainTJSL
            header="Covenant"
            title="Daftar Covenant"
            secondTitle="Tambah Baru Covenant"
            titleLinks={[RouteTJSL.Covenant]}
        >
            <CardForm formTitle="Tambah Baru Covenant">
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
                                addClassLabel="text-primary-tjsl fs-8"
                                addClassSelect="fs-9"
                            />
                        </div>
                    </div>
                </div>

                {formState.nama_covenant === "Lainnya" && (
                    <div className="row justify-content-center">
                        <div className="col-12">
                            <div className="form-group">
                                <InputForm
                                    type="text"
                                    label="Nama Covenant Lainnya"
                                    placeholder="Nama Covenant Lainnya"
                                    name="nama_covenant_lainnya"
                                    value={formState.nama_covenant_lainnya}
                                    required={true}
                                    errorMessage={errors.nama_covenant_lainnya}
                                    addClassLabel="text-primary-tjsl fs-8"
                                    className="fs-9"
                                    onChange={handleChange(
                                        "nama_covenant_lainnya",
                                    )} // added onChange so input updates state
                                />
                            </div>
                        </div>
                    </div>
                )}

                <div className="row justify-content-center">
                    <div className="col-6">
                        <div className="form-group">
                            <label className="text-primary-tjsl fs-8">
                                <span>Proposal</span>
                                <span style={{ color: "red" }}> *</span>
                            </label>
                            <Select
                                multi={false}
                                placeholder="Pilih Proposal"
                                values={selectedProposal}
                                onChange={(selected) =>
                                    fetchProposalInfo(selected)
                                }
                                options={proposalOptions}
                                required={true}
                                loading={loading}
                                clearOnBlur={true}
                                style={{ borderRadius: "8px" }}
                                className={`fs-9 ${
                                    errors.proposal_id
                                        ? "form-control is-invalid"
                                        : ""
                                }`}
                            />
                            {errors.proposal_id && (
                                <div
                                    className="fs-10"
                                    style={{
                                        width: "100%",
                                        color: "#ff0000",
                                        marginTop: ".25rem",
                                        fontSize: "80%",
                                    }}
                                >
                                    "Proposal" dibutuhkan.
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nama Lembaga Penerima"
                            placeholder=""
                            name="nama_lembaga_penerima"
                            value={formState.nama_lembaga_penerima}
                            required={true}
                            readOnly={true}
                            errorMessage={errors.nama_lembaga_penerima}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                        />
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Sektor TJSL"
                            placeholder=""
                            name="sektor_penyaluran"
                            value={formState.sektor_penyaluran}
                            readOnly={true}
                            required={true}
                            errorMessage={errors.sektor_penyaluran}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                        />
                    </div>
                    <div className="col-6">
                        <div className="form-group">
                            <InputForm
                                type="text"
                                label="Nomor PKS / Surat Pernyataan"
                                placeholder=""
                                name="nomor_pks"
                                value={formState.nomor_pks}
                                readOnly={true}
                                required={true}
                                errorMessage={errors.nomor_pks}
                                addClassLabel="text-primary-tjsl fs-8"
                                className="fs-9"
                            />
                        </div>
                    </div>
                </div>
                <div className="row justify-content-center">
                    <div className="col-3">
                        <div className="form-group">
                            <InputForm
                                type="text"
                                label="Tahun Penyaluran"
                                placeholder=""
                                name="tahun_penyaluran"
                                value={formState.tahun_penyaluran}
                                readOnly={true}
                                required={true}
                                errorMessage={errors.tahun_penyaluran}
                                addClassLabel="text-primary-tjsl fs-8"
                                className="fs-9"
                            />
                        </div>
                    </div>
                    <div className="col-3">
                        <div className="form-group">
                            <InputForm
                                type="text"
                                label="Tanggal PKS"
                                placeholder=""
                                name="tanggal_pks"
                                value={formState.tanggal_pks}
                                readOnly={true}
                                required={true}
                                errorMessage={errors.tanggal_pks}
                                addClassLabel="text-primary-tjsl fs-8"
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
                                addClassLabel="text-primary-tjsl fs-8"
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
                                addClassLabel="text-primary-tjsl fs-8"
                                addClassSelect="fs-9"
                            />
                        </div>
                    </div>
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
                                addClassLabel="text-primary-tjsl fs-8"
                                addClassSelect="fs-9"
                            />
                        </div>
                    </div>
                </div>

                <div className="mt-2">
                    <CardNested
                        formTitle="Reminder"
                        toolbar={
                            state.showReminderCustom ? (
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
                                            addClassLabel="text-primary-tjsl fs-8"
                                            className="fs-9"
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
                                            addClassLabel="text-primary-tjsl fs-8"
                                            className="fs-9"
                                            min={formState.tanggal_akhir_min}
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
                                                addClassLabel="text-primary-tjsl fs-8"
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
                                                addClassLabel="text-primary-tjsl fs-8"
                                                className="fs-9"
                                            />
                                        </div>
                                    </div>
                                    <div className="col-1 text-center align-middle fs-6">
                                        <label className="text-primary-tjsl fs-8 d-block invisible">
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

                <div className="row justify-content-center mt-4">
                    <div className="col-12">
                        <div className="form-group">
                            <CancelButton addClass="fs-8" />
                            <DraftButton
                                data={{
                                    form: formState,
                                    status: "draft",
                                    rows: rows,
                                }}
                                url={EndPointRouteTJSL.CovenantStore}
                                addClass="ml-2 fs-8"
                                requiredFields={[
                                    "nama_covenant",
                                    "tahun_penyaluran",
                                    "proposal_id",
                                ]}
                                disabled={!formState.proposal_id} // disable when proposal not selected
                            />
                            <SubmitCovenantButton
                                data={{
                                    form: formState,
                                    status: "Diproses",
                                    rows: rows,
                                }}
                                url={EndPointRouteTJSL.CovenantStore}
                                addClass="ml-2 fs-8"
                                setFieldError={setFieldError}
                                requiredFields={requiredState.fields}
                            />
                        </div>
                    </div>
                </div>
            </CardForm>
        </MainTJSL>
    );
};

export default Create;
