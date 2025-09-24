import { CancelButton } from "@/Components/TJSL/Components/Buttons/CancelButton";
import { SubmitCovenantButton } from "@/Components/TJSL/Components/Buttons/SubmitCovenantButton";
import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import { CardNested } from "@/Components/TJSL/Components/Cards/CardNested";
import InputForm from "@/Components/TJSL/Components/Forms/InputForms";
import SelectForm from "@/Components/TJSL/Components/Forms/SelectForms";
import MainTJSL from "@/Layouts/MainTJSL";
import React, { useState, useEffect, useCallback } from "react";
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

const namaDokumenOptions = [
    { value: "Laporan Monitoring", label: "Laporan Monitoring" },
    { value: "Laporan Akhir", label: "Laporan Akhir" },
    { value: "Lainnya", label: "Lainnya" },
];

const Edit = () => {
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
        fields: ["pasal", "jenis_dokumen", "periode"],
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

    const [state, setState] = useState<State>({
        showReminderCustom: false,
    });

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
                nama_dokumen: formState.nama_covenant,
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
        // keep reminderErrors in sync
        setReminderErrors((prev) => ({
            rows: prev.rows.filter((_, i) => i !== index),
        }));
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
        [rows],
    );

    // get proposals + edit detail from Inertia props
    const { props } = usePage<any>();

    // populate form when opening Edit page
    useEffect(() => {
        const d = props?.detail;
        if (!d) return;

        setFormState((prev) => ({
            ...prev,
            nama_covenant: d.nama_covenant || "",
            nama_covenant_lainnya: d.nama_covenant_lainnya || "",
            tahun_penyaluran: d.tahun_penyaluran || "",
            nama_lembaga_penerima: d.nama_lembaga_penerima || "",
            nomor_pks: d.nomor_pks || "",
            tanggal_pks: d.tanggal_pks || "",
            pasal: d.pasal || "",
            periode: d.periode || "",
            jenis_dokumen: d.jenis_dokumen || "",
            tanggal_mulai: d.tanggal_mulai || "",
            tanggal_akhir: d.tanggal_akhir || "",
            tanggal_akhir_min: d.tanggal_mulai
                ? moment(d.tanggal_mulai, "YYYY-MM-DD")
                      .add(1, "days")
                      .format("YYYY-MM-DD")
                : "",
            batas_waktu: "",
            nama_dokumen:
                d.nama_covenant === "Lainnya"
                    ? d.nama_covenant_lainnya
                    : d.nama_covenant,
            proposal_id: d.proposal_id || "",
            nama_proposal: d.nama_proposal || "",
            sektor_penyaluran: d.sektor_penyaluran || "",
        }));

        // show custom reminder rows if periode is Custom
        setState((prev) => ({
            ...prev,
            showReminderCustom: d.periode === "Custom",
        }));

        // initialize rows if provided
        if (d.periode === "Custom" && Array.isArray(props?.rows)) {
            const initRows = (props.rows as any[]).map((r) => ({
                id: r.id ?? 0,
                active: false,
                nama_dokumen:
                    r.nama_dokumen ??
                    (d.nama_covenant === "Lainnya"
                        ? d.nama_covenant_lainnya
                        : d.nama_covenant),
                batas_waktu: r.batas_waktu ?? "",
            }));
            const targetRows =
                initRows.length > 0
                    ? initRows
                    : [
                          {
                              id: 0,
                              active: false,
                              nama_dokumen:
                                  d.nama_covenant === "Lainnya"
                                      ? d.nama_covenant_lainnya
                                      : d.nama_covenant,
                              batas_waktu: "",
                          },
                      ];
            setRows(targetRows);
            // initialize reminderErrors to match rows length
            setReminderErrors({
                rows: targetRows.map(() => ({
                    nama_dokumen: null,
                    batas_waktu: null,
                })),
            });
        } else {
            const targetRows = [
                {
                    id: 0,
                    active: false,
                    nama_dokumen:
                        d.nama_covenant === "Lainnya"
                            ? d.nama_covenant_lainnya
                            : d.nama_covenant,
                    batas_waktu: "",
                },
            ];
            setRows(targetRows);
            setReminderErrors({
                rows: targetRows.map(() => ({
                    nama_dokumen: null,
                    batas_waktu: null,
                })),
            });
        }

        // clear any proposal related errors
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
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [props?.detail, props?.rows]);

    // fetch and populate form when a proposal is selected
    const fetchProposalInfo = (selected: any[]) => {
        if (!selected || selected.length === 0) {
            // clear values if nothing selected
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

            const resetRows = [
                {
                    id: 0,
                    active: false,
                    nama_dokumen: formState.nama_covenant,
                    batas_waktu: "",
                },
            ];
            setRows(resetRows);
            // reset reminderErrors to match resetRows
            setReminderErrors({
                rows: resetRows.map(() => ({
                    nama_dokumen: null,
                    batas_waktu: null,
                })),
            });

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
            title="Edit Covenant"
            secondTitle={["Lihat Detil Covenant", "Edit Covenant"]}
            titleLinks={[
                RouteTJSL.Covenant,
                `${RouteTJSL.DetailCovenant}/${props?.detail?.id}`,
            ]}
        >
            <CardForm formTitle="Edit Covenant">
                <div className="row justify-content-center">
                    <div className="col-12">
                        <div className="form-group">
                            <InputForm
                                type="text"
                                label="Nama Covenant"
                                placeholder="Nama Covenant"
                                name="nama_covenant"
                                required={true}
                                value={formState.nama_covenant}
                                errorMessage={errors.nama_covenant}
                                addClassLabel="text-primary-tjsl fs-8"
                                className="fs-9"
                                readOnly={true}
                                onChange={handleChange("nama_covenant")} // added onChange so input updates state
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
                                    )}
                                />
                            </div>
                        </div>
                    </div>
                )}

                <div className="row justify-content-center">
                    <div className="col-6">
                        <div className="form-group">
                            <InputForm
                                type="text"
                                label="Proposal"
                                placeholder="Nama Proposal"
                                name="nama_proposal"
                                value={formState.nama_proposal}
                                required={true}
                                errorMessage={errors.nama_proposal}
                                addClassLabel="text-primary-tjsl fs-8"
                                className="fs-9"
                                readOnly={true}
                                onChange={handleChange("nama_proposal")} // added onChange so input updates state
                            />
                        </div>
                    </div>
                    <div className="col-6">
                        <div className="form-group">
                            <InputForm
                                type="text"
                                label="Nama Lembaga Penerima"
                                placeholder="Nama Lembaga Penerima"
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
                </div>
                <div className="row justify-content-center">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Sektor Penyaluran"
                            placeholder="Sektor Penyaluran"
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
                                placeholder="Nomor PKS / Surat Pernyataan"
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
                                placeholder="Tahun Penyaluran"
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
                                placeholder="Tanggal PKS"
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
                                disabled={!props?.detail?.change_periode}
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
                                    <div className="col-6">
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
                                                    reminderErrors.rows?.[index]
                                                        ?.batas_waktu || null
                                                }
                                                addClassLabel="text-primary-tjsl fs-8"
                                                className="fs-9"
                                            />
                                        </div>
                                    </div>
                                    {/* <div className="col-1 text-center align-middle fs-6">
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
                                    </div> */}
                                </div>
                            ))}
                    </CardNested>
                </div>

                <div className="row justify-content-center mt-4">
                    <div className="col-12">
                        <div className="form-group">
                            <CancelButton addClass="fs-8" />
                            <SubmitCovenantButton
                                data={{
                                    form: formState,
                                    status: props?.detail?.status,
                                    rows: rows,
                                }}
                                url={`${EndPointRouteTJSL.CovenantUpdate}/${props?.detail?.id}`} // ensure posting to /update/{id}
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

export default Edit;
