import { CancelButton } from "@/Components/TJSL/Components/Buttons/CancelButton";
import { SubmitButton } from "@/Components/TJSL/Components/Buttons/SubmitButton";
import { CardForm } from "@/Components/TJSL/Components/Cards/CardForm";
import FileInputForms from "@/Components/TJSL/Components/Forms/FileInputForms";
import InputForm from "@/Components/TJSL/Components/Forms/InputForms";
import { EndPointRouteTJSL, RouteTJSL } from "@/Enums/TJSL/RouteTJSL";
import MainTJSL from "@/Layouts/MainTJSL";
import Axios from "axios";
import React, { useState, useEffect, memo } from "react";
import Select from "react-dropdown-select";
import InputDecimalNumber from "@/Components/TJSL/Components/Forms/InputDecimalNumber";
import SDGsSelect from "@/Components/TJSL/Components/Forms/SDGsSelect";
import InputValidationJumlah from "@/Components/TJSL/Components/Forms/InputValidationJumlah";
import Swal from "sweetalert2";
import { number } from "prop-types";

interface FormState {
    id: number | string;
    proposal_id?: number | string;
    tahun: string;
    no_proposal: string;
    nama_lembaga: string;
    pic_pt_smi: string;
    users_pic_id: number | string;
    tema: string;
    tanggal_fsa: string;
    jumlah_bantuan_diajukan: string;
    tahapan: string;
    program_kegiatan: string;
    dokument: File[];
    nama_file_assessment: string;
    memo_penyaluran_ke: string;
    termin_pencairan: string;
    jumlah_bantuan_disetujui: string;
    alamat: string;
    tanggal_assessment: string;
    status: string;
    images: number[];
    sdgs?: number[];
    tahun_penyaluran?: string;
    nama_sektor?: string;
}

interface EditForm {
    details: any;
    proposals?: any[];
    dokument: File[];
    sdgs_tjsl: Array<{ id: number; nama: string; image_url: string }>;
    sektor_tjsl?: any[];
    tahun_penyaluran?: Array<{ value: string; label: string }>;
    memo_penyaluran?: boolean;
    penyaluran_done?: number[];
}

const Edit = ({
    details,
    proposals = [],
    sdgs_tjsl = [],
    sektor_tjsl = [],
    tahun_penyaluran = [],
    memo_penyaluran = false,
    penyaluran_done = [], // <-- add this prop
}: EditForm) => {
    const dokumentParsed = Array.isArray(details.dokument)
        ? details.dokument
        : [];
    const [errors, setErrors] = useState<{ [key: string]: string | null }>({
        tahun: null,
        no_proposal: null,
        nama_lembaga: null,
        pic_pt_smi: null,
        tema: null,
        tanggal_fsa: null,
        jumlah_bantuan_diajukan: null,
        tahapan: null,
        program_kegiatan: null,
        dokument: null,
        memo_penyaluran_ke: null,
        termin_pencairan: null,
        nama_file_assessment: null,
        jumlah_bantuan_disetujui: null,
        alamat: null,
        tanggal_assessment: null,
        status: null,
        images: null,
        sdgs: null,
        tahun_penyaluran: null,
    });

    const getSektorIdByTema = (tema: string) => {
        const sektor = sektor_tjsl.find((s) => s.tema === tema);

        return sektor ? sektor.id : "";
    };

    const [formState, setFormState] = useState<FormState>({
        id: details.id || "",
        proposal_id: details.proposal_id || "",
        tahun: details.tahun || "",
        no_proposal: details.no_proposal || "",
        nama_lembaga: details.nama_lembaga || "",
        pic_pt_smi: details.pic_pt_smi || "",
        users_pic_id: details.users_pic_id || "",
        tema: details.tema ? getSektorIdByTema(details.tema) : "",
        tanggal_fsa: details.tanggal_fsa || "",
        jumlah_bantuan_diajukan: details.jumlah_bantuan_diajukan || "",
        tahapan: details.tahapan || "",
        program_kegiatan: details.program_kegiatan || "",
        dokument: dokumentParsed.length > 0 ? dokumentParsed : [],
        memo_penyaluran_ke: details.memo_penyaluran_ke || "",
        termin_pencairan: details.termin_pencairan || "",
        nama_file_assessment: details.nama_file_assessment || "",
        jumlah_bantuan_disetujui: details.jumlah_bantuan_disetujui || "",
        alamat: details.alamat || "",
        tanggal_assessment: details.tanggal_assessment || "",
        status: details.status || "",
        images: Array.isArray(details.sdgs_ids) ? details.sdgs_ids : [],
        sdgs: Array.isArray(details.sdgs_ids) ? details.sdgs_ids : [],
        tahun_penyaluran: details.tahun_penyaluran || details.tahun || "",
    });

    const [selectedSektor, setSelectedSektor] = useState<any>(null);
    const [selectedTahunPenyaluran, setSelectedTahunPenyaluran] = useState<any>(
        [],
    );

    // NEW: Anggaran checking states
    const [checkingAnggaran, setCheckingAnggaran] = useState(false);
    const [anggaranError, setAnggaranError] = useState<string | null>(null);
    const [hasSisaAnggaran, setHasSisaAnggaran] = useState(true);
    const lastCheckedRef = React.useRef<{ sektor: any; amount: number | null }>(
        {
            sektor: null,
            amount: null,
        },
    );
    const [hasAnggaran, setHasAnggaran] = useState(true);

    // NEW: track user edits for debounce
    const [jumlahDisetujuiDirty, setJumlahDisetujuiDirty] = useState(false);

    // helper
    const parseNumber = (val: any): number =>
        Number(
            String(val ?? 0)
                .replace(/\./g, "")
                .replace(/,/g, ""),
        );

    const [__, setProposalList] = useState<any>([]);

    const setFieldError = (field: string, message: string) => {
        setErrors((prevErrors) => ({
            ...prevErrors,
            [field]: message,
        }));
    };

    // NEW: check sisa anggaran
    const checkSisaAnggaran = async () => {
        const sektorId = formState.tema;
        const amount = parseNumber(formState.jumlah_bantuan_disetujui);
        if (!sektorId || !amount) return;
        if (
            lastCheckedRef.current.sektor === sektorId &&
            lastCheckedRef.current.amount === amount
        ) {
            return;
        }
        lastCheckedRef.current = { sektor: sektorId, amount };
        setCheckingAnggaran(true);
        setAnggaranError(null);
        try {
            const resp = await Axios.post(
                EndPointRouteTJSL.AssessmentCheckAnggaranEdit,
                {
                    sektor_tjsl_id: sektorId,
                    jumlah_bantuan_disetujui: amount,
                    proposal_id: formState.proposal_id,
                    assessment_id: formState.id,
                    tahun:
                        selectedTahunPenyaluran.value ||
                        selectedTahunPenyaluran,
                },
            );
            const { has_sisa_anggaran, message } = resp.data || {};

            if (!has_sisa_anggaran) {
                setHasSisaAnggaran(false);
                setAnggaranError(
                    message || "Sisa anggaran untuk sektor ini tidak tersedia.",
                );
            } else {
                setAnggaranError(null);
            }
        } catch (e) {
            setHasSisaAnggaran(false);
            setAnggaranError("Gagal memeriksa sisa anggaran.");
        } finally {
            setCheckingAnggaran(false);
        }
    };

    const directButtonCheck = async () => {
        const sektorId = formState.tema;
        const amount = parseNumber(formState.jumlah_bantuan_disetujui);
        if (!sektorId || !amount) return false;
        if (
            lastCheckedRef.current.sektor === sektorId &&
            lastCheckedRef.current.amount === amount
        ) {
            return hasSisaAnggaran;
        }
        lastCheckedRef.current = { sektor: sektorId, amount };
        setCheckingAnggaran(true);
        setAnggaranError(null);
        try {
            const resp = await Axios.post(
                EndPointRouteTJSL.AssessmentCheckAnggaranEdit,
                {
                    sektor_tjsl_id: sektorId,
                    jumlah_bantuan_disetujui: amount,
                    proposal_id: formState.proposal_id,
                    assessment_id: formState.id,
                    tahun:
                        selectedTahunPenyaluran.value ||
                        selectedTahunPenyaluran,
                },
            );
            const { has_sisa_anggaran, message } = resp.data || {};

            if (!has_sisa_anggaran) {
                setHasSisaAnggaran(false);
                setAnggaranError(
                    message || "Sisa anggaran untuk sektor ini tidak tersedia.",
                );
                return false;
            } else {
                setAnggaranError(null);
                setHasSisaAnggaran(true);
                return true;
            }
        } catch (e) {
            setHasSisaAnggaran(false);
            setAnggaranError("Gagal memeriksa sisa anggaran.");
            return false;
        } finally {
            setCheckingAnggaran(false);
        }
    };

    const handleChange = (key: keyof FormState) => (value: any) => {
        setFormState((prevState) => ({
            ...prevState,
            [key]: value,
        }));
    };

    const handleFileChange = (selectedFiles: File[] | null) => {
        setFormState((prevState) => ({
            ...prevState,
            dokument: selectedFiles,
        }));
    };

    const terminOptions = Array.from({ length: 4 }, (_, i) => ({
        label: ` ${i + 1}`,
        value: String(i + 1),
    }));

    // Memo Penyaluran Options (filtered if memo_penyaluran is false)
    const allMemoPenyaluranOptions = Array.from({ length: 10 }, (_, i) => ({
        label: `${i + 1}`,
        value: String(i + 1),
    }));

    // Filtered options if memo_penyaluran is false
    const filteredMemoPenyaluranOptions =
        !memo_penyaluran &&
        Array.isArray(penyaluran_done) &&
        penyaluran_done.length > 0
            ? allMemoPenyaluranOptions.filter(
                  (opt) =>
                      !penyaluran_done.map(Number).includes(Number(opt.value)),
              )
            : allMemoPenyaluranOptions;

    const handleBlurJumlahDisetujui = () => {
        if (formState.tema && formState.jumlah_bantuan_disetujui) {
            checkSisaAnggaran();
        }
    };

    const checkAnggaranExist = async (tahun: string) => {
        // Check through backend the Anggaran TJSL is exist on current year
        // If not then submit button make it disabled
        try {
            const resp = await Axios.post(
                EndPointRouteTJSL.AssessmentCheckAnggaranExist,
                {
                    tahun: tahun,
                },
            );

            const { has_anggaran, message } = resp.data || {};

            if (!has_anggaran) {
                setHasAnggaran(false);
                setAnggaranError(
                    message || "Anggaran untuk tahun ini tidak tersedia.",
                );
            } else {
                setAnggaranError(null);
                setHasAnggaran(true);
            }
        } catch (e: any) {
            setHasSisaAnggaran(false);
            setAnggaranError(
                e?.response?.data?.message || "Gagal memeriksa anggaran.",
            );
        }
    };

    useEffect(() => {
        if (tahun_penyaluran) {
            const selected = tahun_penyaluran.find(
                (t) => String(t.value) === String(formState.tahun_penyaluran),
            );
            setSelectedTahunPenyaluran(selected || null);
        }
    }, [tahun_penyaluran]);

    useEffect(() => {
        if (
            (selectedSektor === null ||
                String(selectedSektor?.id) !== String(formState.tema)) &&
            sektor_tjsl.length > 0 &&
            formState.tema
        ) {
            const sektor = sektor_tjsl.find(
                (s) => String(s.id) === String(formState.tema),
            );
            setSelectedSektor(sektor || null);
        }
    }, [sektor_tjsl, formState.tema]);

    useEffect(() => {
        if (proposals && proposals.length > 0) {
            setProposalList(
                proposals.map((p) => ({
                    id: p.proposal_id ?? p.id,
                    no_proposal: p.no_proposal,
                })),
            );
        }
    }, [proposals]);

    useEffect(() => {
        const disetujui = parseNumber(formState.jumlah_bantuan_disetujui || 0);
        const diajukan = parseNumber(formState.jumlah_bantuan_diajukan || 0);
        if (disetujui > diajukan) {
            setErrors((prev) => ({
                ...prev,
                jumlah_bantuan_disetujui:
                    "Jumlah bantuan yang disetujui tidak boleh melebihi dari bantuan yang diajukan",
            }));
        } else {
            setErrors((prev) => {
                const { jumlah_bantuan_disetujui, ...rest } = prev;
                return rest;
            });
        }
    }, [formState.jumlah_bantuan_disetujui, formState.jumlah_bantuan_diajukan]);

    // NEW (replaces previous immediate effect): debounced auto-check
    useEffect(() => {
        if (!jumlahDisetujuiDirty) return;
        if (formState.tema && formState.jumlah_bantuan_disetujui) {
            const timer = setTimeout(() => {
                checkSisaAnggaran();
            }, 600); // debounce delay
            return () => clearTimeout(timer);
        }
    }, [
        formState.jumlah_bantuan_disetujui,
        formState.tema,
        jumlahDisetujuiDirty,
    ]);

    useEffect(() => {
        if (
            selectedTahunPenyaluran &&
            selectedTahunPenyaluran !== null &&
            selectedTahunPenyaluran !== undefined &&
            selectedTahunPenyaluran !== "" &&
            !(
                Array.isArray(selectedTahunPenyaluran) &&
                selectedTahunPenyaluran.length === 0
            ) &&
            memo_penyaluran == false
        ) {
            checkAnggaranExist(
                selectedTahunPenyaluran.value || selectedTahunPenyaluran,
            );
        }
    }, [selectedTahunPenyaluran]);

    useEffect(() => {
        if (!hasAnggaran && details.status !== "Selesai") {
            Swal.fire({
                title: "<span class='fs-5'><b>Data Assessment Tidak Dapat Dibuat</b></span>",
                text: "Anggaran Bantuan TJSL di tahun ini harus dibuat terlebih dahulu.",
                imageUrl: "/images/alert/alert-tidak-ada-anggaran.svg",
                imageWidth: 250,
                imageHeight: 250,
                imageAlt: "Custom Image",
                showCancelButton: false,
                confirmButtonColor: "#0096F2",
                cancelButtonColor: "#E7242A",
                confirmButtonText: "Tutup",
            });
        }
    }, [hasAnggaran]);

    return (
        <MainTJSL
            header="Assessment"
            title="Edit Assessment"
            secondTitle={["Lihat Detil Assessment", "Edit Assessment"]}
            titleLinks={[
                RouteTJSL.Assessment,
                `${RouteTJSL.DetailAssessment}/${details.id}`,
            ]}
        >
            <CardForm formTitle="Edit Assessment">
                <div className="row justify-content-center">
                    <div className="col-3">
                        <InputForm
                            type="text"
                            label="Tahun Usulan Proposal"
                            value={formState.tahun}
                            name="tahun"
                            maxLength={4}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            readOnly={true}
                        />
                    </div>

                    <div className="col-3">
                        {details.status == "Draft" ? (
                            <>
                                <label className="text-primary-tjsl fs-8">
                                    <span>Tahun Penyaluran</span>
                                    <span style={{ color: "red" }}> *</span>
                                </label>
                                <Select
                                    multi={false}
                                    placeholder="Pilih tahun penyaluran"
                                    values={
                                        selectedTahunPenyaluran
                                            ? [selectedTahunPenyaluran]
                                            : []
                                    }
                                    onChange={(selected) => {
                                        setSelectedTahunPenyaluran(
                                            selected[0] || null,
                                        );
                                        setFormState((prev) => ({
                                            ...prev,
                                            tahun_penyaluran:
                                                selected[0]?.value || "",
                                        }));
                                    }}
                                    options={tahun_penyaluran}
                                    labelField="label"
                                    valueField="value"
                                    searchable={true}
                                    style={{
                                        minWidth: "17vw",
                                        backgroundColor: "#FFFFFF",
                                        borderRadius: "8px",
                                        fontSize: "0.9rem",
                                    }}
                                    className="px-2 text-primary-tjsl"
                                />
                                {/* Add error display if needed */}
                                {errors.tahun_penyaluran && (
                                    <div
                                        className="fs-10"
                                        style={{
                                            color: "#dc3545",
                                            marginTop: ".25rem",
                                            fontSize: "80%",
                                        }}
                                    >
                                        "Tahun Penyaluran" dibutuhkan.
                                    </div>
                                )}
                            </>
                        ) : (
                            <>
                                <InputForm
                                    type="text"
                                    label="Tahun Penyaluran"
                                    value={formState.tahun_penyaluran}
                                    name="tahun"
                                    maxLength={4}
                                    addClassLabel="text-primary-tjsl fs-8"
                                    className="fs-9"
                                    readOnly={true}
                                />
                            </>
                        )}
                    </div>

                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nomor Proposal"
                            name="no_proposal"
                            value={formState.no_proposal}
                            readOnly={true}
                            errorMessage={null}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nama File Assessment"
                            value={formState.nama_file_assessment}
                            onChange={handleChange("nama_file_assessment")}
                            name="nama_file"
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            errorMessage={errors.nama_file_assessment}
                        />
                    </div>
                    <div className="col-6">
                        <InputForm
                            type="date"
                            label="Tanggal Assessment"
                            name="tanggal_assessment"
                            value={formState.tanggal_assessment}
                            onChange={handleChange("tanggal_assessment")}
                            errorMessage={null}
                            maxLength={10}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            required={true}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-12">
                        <InputForm
                            type="text"
                            label="Alamat Lembaga Penerima Bantuan"
                            name="alamat"
                            value={formState.alamat}
                            readOnly={true}
                            errorMessage={null}
                            maxLength={200}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nama Lembaga Penerima Bantuan"
                            name="nama_lembaga"
                            value={formState.nama_lembaga}
                            readOnly={true}
                            errorMessage={null}
                            maxLength={100}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                        />
                    </div>
                    <div className="col-6">
                        {memo_penyaluran ? (
                            <>
                                <InputForm
                                    type="text"
                                    label="Sektor TJSL"
                                    name="sektor_tjsl"
                                    value={
                                        selectedSektor
                                            ? selectedSektor.tema
                                            : ""
                                    }
                                    readOnly={true}
                                    errorMessage={null}
                                    maxLength={100}
                                    addClassLabel="text-primary-tjsl fs-8"
                                    className="fs-9"
                                />
                            </>
                        ) : (
                            <>
                                <label className="text-primary-tjsl fs-8">
                                    <span>Sektor TJSL</span>
                                    <span style={{ color: "red" }}> *</span>
                                </label>
                                <Select
                                    multi={false}
                                    placeholder="Pilih sektor TJSL"
                                    values={
                                        selectedSektor ? [selectedSektor] : []
                                    }
                                    onChange={(selected) => {
                                        setSelectedSektor(selected[0] || null);
                                        setFormState((prev) => ({
                                            ...prev,
                                            tema: selected[0]?.id || "",
                                        }));
                                        // NEW reset anggaran state when sector changes
                                        setHasSisaAnggaran(true);
                                        setAnggaranError(null);
                                        lastCheckedRef.current = {
                                            sektor: null,
                                            amount: null,
                                        };
                                    }}
                                    options={sektor_tjsl}
                                    labelField="tema"
                                    valueField="id"
                                    searchable={true}
                                    className="px-2 text-primary-tjsl"
                                    style={{
                                        minWidth: "17vw",
                                        backgroundColor: "#FFFFFF",
                                        borderRadius: "8px",
                                        fontSize: "0.9rem",
                                    }}
                                />
                            </>
                        )}
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Program Kegiatan"
                            name="program_kegiatan"
                            onChange={handleChange("program_kegiatan")}
                            value={formState.program_kegiatan}
                            errorMessage={errors.program_kegiatan}
                            maxLength={100}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            readOnly={true}
                        />
                    </div>
                    <div className="col-6">
                        <InputDecimalNumber
                            type="text"
                            label="Jumlah Bantuan Diajukan"
                            name="jumlah_bantuan_diajukan"
                            value={formState.jumlah_bantuan_diajukan}
                            readOnly={true}
                            errorMessage={null}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            withBadge={true}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        <InputValidationJumlah
                            type="text"
                            label="Jumlah Bantuan Disetujui"
                            name="jumlah_bantuan_disetujui"
                            onChange={(v) => {
                                setJumlahDisetujuiDirty(true);
                                handleChange("jumlah_bantuan_disetujui")(v);
                            }}
                            value={formState.jumlah_bantuan_disetujui}
                            errorMessage={
                                errors.jumlah_bantuan_disetujui || anggaranError
                            }
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            readOnly={memo_penyaluran}
                            required={true}
                            withBadge={true}
                            onBlur={handleBlurJumlahDisetujui}
                        />
                        {checkingAnggaran && (
                            <div className="fs-10 text-muted mt-1">
                                Memeriksa sisa anggaran...
                            </div>
                        )}
                    </div>
                    <div className="col-6">
                        {memo_penyaluran ? (
                            <>
                                <InputForm
                                    type="text"
                                    label="Termin Pencairan"
                                    name="termin_pencairan"
                                    onChange={handleChange("termin_pencairan")}
                                    value={formState.termin_pencairan}
                                    errorMessage={errors.termin_pencairan}
                                    maxLength={100}
                                    addClassLabel="text-primary-tjsl fs-8"
                                    className="fs-9"
                                    readOnly={true}
                                />
                            </>
                        ) : (
                            <>
                                <label className="text-primary-tjsl fs-8">
                                    <span>Termin Pencairan</span>
                                    <span style={{ color: "red" }}> *</span>
                                </label>
                                <Select
                                    multi={false}
                                    placeholder="Pilih Termin"
                                    options={terminOptions}
                                    values={terminOptions.filter(
                                        (opt) =>
                                            String(opt.value) ===
                                            String(formState.termin_pencairan),
                                    )}
                                    onChange={(selected) => {
                                        setFormState((prev) => ({
                                            ...prev,
                                            termin_pencairan:
                                                selected[0]?.value || "",
                                        }));
                                    }}
                                    labelField="label"
                                    valueField="value"
                                    className="px-2 text-primary-tjsl"
                                    style={{
                                        minWidth: "17vw",
                                        backgroundColor: "#FFFFFF",
                                        borderRadius: "8px",
                                        fontSize: "0.9rem",
                                    }}
                                    required={true}
                                />
                                {errors.termin_pencairan && (
                                    <div
                                        className="fs-10"
                                        style={{
                                            color: "#dc3545",
                                            marginTop: ".25rem",
                                            fontSize: "80%",
                                        }}
                                    >
                                        "Termin Pencairan" dibutuhkan.
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        <label className="text-primary-tjsl fs-8">
                            <span>SDGs</span>
                            <span style={{ color: "red" }}> *</span>
                        </label>
                        <SDGsSelect
                            options={sdgs_tjsl}
                            values={sdgs_tjsl.filter((s) =>
                                (formState.sdgs || []).includes(s.id),
                            )}
                            onChange={(selected) => {
                                const ids = selected.map((s) => s.id);
                                setFormState((prev) => ({
                                    ...prev,
                                    images: ids,
                                    sdgs: ids,
                                }));
                            }}
                            errorMessage={errors.sdgs}
                        />
                    </div>
                    <div className="col-6">
                        {memo_penyaluran ? (
                            <>
                                <InputForm
                                    type="text"
                                    label="Memo Penyaluran Ke-*"
                                    name="memo_penyaluran_ke"
                                    onChange={handleChange(
                                        "memo_penyaluran_ke",
                                    )}
                                    value={formState.memo_penyaluran_ke}
                                    errorMessage={errors.memo_penyaluran_ke}
                                    maxLength={100}
                                    addClassLabel="text-primary-tjsl fs-8"
                                    className="fs-9"
                                    readOnly={true}
                                />
                            </>
                        ) : (
                            <>
                                <label className="text-primary-tjsl fs-8">
                                    <span>Memo Penyaluran Ke-</span>
                                    <span style={{ color: "red" }}> *</span>
                                </label>
                                <Select
                                    multi={false}
                                    placeholder="Pilih Memo"
                                    options={filteredMemoPenyaluranOptions}
                                    values={filteredMemoPenyaluranOptions.filter(
                                        (opt) =>
                                            String(opt.value) ===
                                            String(
                                                formState.memo_penyaluran_ke,
                                            ),
                                    )}
                                    onChange={(selected) => {
                                        setFormState((prev) => ({
                                            ...prev,
                                            memo_penyaluran_ke:
                                                selected[0]?.value || "",
                                        }));
                                    }}
                                    labelField="label"
                                    valueField="value"
                                    className="px-2 text-primary-tjsl"
                                    style={{
                                        minWidth: "17vw",
                                        backgroundColor: "#FFFFFF",
                                        borderRadius: "8px",
                                        fontSize: "0.9rem",
                                    }}
                                    required={true}
                                />
                                {errors.memo_penyaluran_ke && (
                                    <div
                                        className="fs-10"
                                        style={{
                                            color: "#dc3545",
                                            marginTop: ".25rem",
                                            fontSize: "80%",
                                        }}
                                    >
                                        {errors.memo_penyaluran_ke}
                                    </div>
                                )}
                            </>
                        )}
                    </div>
                </div>
                <div className="row justify-content-center mt-3">
                    <div className="col-6">
                        <InputForm
                            type="text"
                            label="Nama PIC PT.SMI"
                            name="pic_pt_smi"
                            value={formState.pic_pt_smi}
                            readOnly={true}
                            errorMessage={null}
                            maxLength={100}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                        />
                    </div>
                    <div className="col-6">
                        <FileInputForms
                            label="Upload File Assessment"
                            placeholder={"Masukan File Assessment"}
                            value={details.dokument}
                            onChange={handleFileChange}
                            acceptTypes={"both"}
                            addClassLabel="text-primary-tjsl fs-8"
                            className="fs-9"
                            multiple={true}
                            maxSize={10}
                            required={true}
                            errorMessage={errors.dokument}
                        />
                    </div>
                </div>
                <div className="row justify-content-center mt-4">
                    <div className="col-12">
                        <div className="form-group">
                            <CancelButton />
                            <SubmitButton
                                data={{
                                    form: formState,
                                    status: "selesai",
                                    id: details.id,
                                }}
                                addClass="ml-2"
                                redirectUrl={RouteTJSL.Assessment}
                                requiredFields={[
                                    "tanggal_assessment",
                                    "jumlah_bantuan_disetujui",
                                    "tema",
                                    "termin_pencairan",
                                    "memo_penyaluran_ke",
                                    "dokument",
                                    "sdgs",
                                    "nama_file_assessment",
                                    "tahun_penyaluran", // <-- add tahun_penyaluran
                                ]}
                                url={EndPointRouteTJSL.AssessmentUpdate}
                                setFieldError={setFieldError}
                                disabled={
                                    !hasSisaAnggaran ||
                                    checkingAnggaran ||
                                    !hasAnggaran
                                }
                                beforeSubmit={() => {
                                    const disetujui = parseNumber(
                                        formState.jumlah_bantuan_disetujui || 0,
                                    );

                                    const diajukan = parseNumber(
                                        formState.jumlah_bantuan_diajukan || 0,
                                    );

                                    if (disetujui > diajukan) {
                                        setFieldError(
                                            "jumlah_bantuan_disetujui",
                                            "Jumlah bantuan yang disetujui tidak boleh melebihi dari bantuan yang diajukan",
                                        );
                                        return false;
                                    }

                                    if (anggaranError) {
                                        setFieldError(
                                            "jumlah_bantuan_disetujui",
                                            anggaranError,
                                        );
                                        return false;
                                    }

                                    if (!hasSisaAnggaran) {
                                        setFieldError(
                                            "jumlah_bantuan_disetujui",
                                            anggaranError ||
                                                "Sisa anggaran tidak mencukupi.",
                                        );
                                        return false;
                                    }

                                    // Check if user decided to trigger submit button directly
                                    if (hasSisaAnggaran) {
                                        const check = directButtonCheck();

                                        return check;
                                    }

                                    return true;
                                }}
                            />
                        </div>
                    </div>
                </div>
            </CardForm>
        </MainTJSL>
    );
};

export default Edit;
